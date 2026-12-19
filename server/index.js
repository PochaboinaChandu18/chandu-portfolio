import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import session from 'express-session'
import rateLimit from 'express-rate-limit'
import dotenv from 'dotenv'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { z } from 'zod'
import pgSession from 'connect-pg-simple'
import multer from 'multer'
import pool, { query, closePool } from './db/pool.js'
import { saveResume, getResume, deleteResume, getResumeMetadata } from './db/resume.js'
import { saveProfilePhoto, getProfilePhoto } from './db/profilePhoto.js'
import { migrate } from './db/migrate.js'
dotenv.config()

// Validate required environment variables
const requiredEnvVars = [
  'DATABASE_URL',
  'SESSION_SECRET',
  'JWT_SECRET',
  'ADMIN_EMAIL',
  'ADMIN_PASSWORD',
  'FRONTEND_URL',
]

const missing = requiredEnvVars.filter(v => !process.env[v])

if (missing.length > 0) {
  console.error('❌ Missing required environment variables:', missing.join(', '))
  console.error('   Check your .env file and ensure all required variables are set')
  process.exit(1)
}

const app = express()
app.set('trust proxy', 1)
const PORT = process.env.PORT || 3001
const NODE_ENV = process.env.NODE_ENV || 'development'
const IS_PRODUCTION = NODE_ENV === 'production'

// PostgreSQL session store
const PgSession = pgSession(session)
const sessionStore = new PgSession({
  pool,
  tableName: 'session',
  createTableIfMissing: false, // We create it via migration
})

// Security middleware
app.use(helmet({
  contentSecurityPolicy: IS_PRODUCTION ? undefined : false,
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  hsts: IS_PRODUCTION ? { maxAge: 31536000, includeSubDomains: true, preload: true } : false,
}))

// CORS configuration - allow production and local development
app.use(cors({
  origin: [
    process.env.FRONTEND_URL,
    'http://localhost:3000',
    'http://localhost:3001',
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}))

app.use(express.json())
// Multer configuration for resume PDF uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true)
    } else {
      cb(new Error('Only PDF files are allowed'), false)
    }
  },
})
// Multer configuration for profile photo uploads
const profilePhotoUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('Only JPG, PNG, and WebP images are allowed'), false)
    }
  },
})

// Session configuration with PostgreSQL store
app.use(session({
  store: sessionStore,
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  name: 'portfolio.sid',
  cookie: {
    secure: IS_PRODUCTION, // true in production (requires HTTPS)
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    sameSite: IS_PRODUCTION ? 'none' : 'lax', // 'none' for cross-site cookies in production
   
  },
}))

// Rate limiting
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts per window
  message: { error: 'Too many login attempts, please try again later' },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => req.ip, // Rate limit by IP
})

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => req.ip,
})

app.use('/api/', apiLimiter)

// Validation schemas
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

const portfolioDataSchema = z.object({
  profile: z.object({
    name: z.string().min(1),
    title: z.string().min(1),
    bio: z.string().min(1),
    github: z.string().url(),
    linkedin: z.string().url(),
    email: z.string().email(),
  }),
  education: z.object({
    degree: z.string().min(1),
    field: z.string().min(1),
    institution: z.string().min(1),
    startDate: z.string(),
    endDate: z.string(),
    gpa: z.string(),
    coursework: z.array(z.string()),
  }),
  educationHistory: z.array(z.object({
  degree: z.string().min(1),
  field: z.string().min(1),
  institution: z.string().min(1),
  startDate: z.string(),
  endDate: z.string(),
  gpa: z.string(),
  coursework: z.array(z.string()),
})).optional().default([]),
  skills: z.array(z.object({
    category: z.string(),
    skills: z.array(z.string()),
  })),
  projects: z.array(z.object({
    title: z.string(),
    description: z.string(),
    technologies: z.array(z.string()),
    features: z.array(z.string()),
  })),
  certifications: z.array(z.object({
    title: z.string(),
    issuer: z.string(),
    year: z.string(),
  })),
  areasOfInterest: z.array(z.string()),
  careerObjective: z.string(),
})

// Authentication middleware
function requireAuth(req, res, next) {
  const token = req.session?.token

  if (!token) {
    return res.status(401).json({ error: 'Authentication required' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next()
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired session' })
  }
}

// Database helper functions
async function getAdminUser(email) {
  const result = await query(
    'SELECT id, email, password_hash, role FROM admin_users WHERE email = $1',
    [email]
  )
  return result.rows[0] || null
}

async function getPortfolioData() {
  const result = await query('SELECT data FROM portfolio_data ORDER BY updated_at DESC LIMIT 1')
  return result.rows[0]?.data || null
}

async function updatePortfolioData(data, adminId) {
  await query(
    `INSERT INTO portfolio_data (data, updated_by)
     VALUES ($1, $2)`,
    [JSON.stringify(data), adminId]
  )
}

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Login
app.post('/api/auth/login', authLimiter, async (req, res) => {
  try {
    const { email, password } = loginSchema.parse(req.body)

    const adminUser = await getAdminUser(email)

    if (!adminUser) {
      // Use constant-time comparison to prevent timing attacks
      await bcrypt.compare(password, '$2b$12$invalid')
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const validPassword = await bcrypt.compare(password, adminUser.password_hash)
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    
const token = jwt.sign(
  { userId: adminUser.id, email: adminUser.email, role: adminUser.role },
  process.env.JWT_SECRET,
  { expiresIn: '24h' }
)

// Regenerate session to prevent fixation
req.session.regenerate((err) => {
  if (err) {
    console.error('Session regeneration error:', err)
    return res.status(500).json({ error: 'Failed to create session' })
  }

  req.session.token = token
  req.session.user = {
    id: adminUser.id,
    email: adminUser.email,
    role: adminUser.role
  }

  req.session.save((saveErr) => {
    if (saveErr) {
      console.error('Session save error:', saveErr)
      return res.status(500).json({ error: 'Failed to save session' })
    }

    res.json({
      success: true,
      message: 'Login successful',
      user: {
        id: adminUser.id,
        email: adminUser.email,
        role: adminUser.role
      }
    })
  })
})

  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: err.errors })
    }
    console.error('Login error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Logout
app.post('/api/auth/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Could not log out' })
    }
    res.clearCookie('portfolio.sid')
    res.json({ success: true, message: 'Logged out successfully' })
  })
})

// Check auth status
app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({
    authenticated: true,
    user: req.user
  })
})

// Get portfolio data (public)
app.get('/api/portfolio', async (req, res) => {
  try {
    const data = await getPortfolioData()
    if (!data) {
      return res.status(404).json({ error: 'Portfolio data not found' })
    }
    res.json(data)
  } catch (err) {
    console.error('Get portfolio error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Update portfolio data (admin only)
app.put('/api/portfolio', requireAuth, async (req, res) => {
  try {
    const validatedData = portfolioDataSchema.parse(req.body)
    await updatePortfolioData(validatedData, req.user.userId)
    res.json({ success: true, message: 'Portfolio updated successfully' })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid data', details: err.errors })
    }
    console.error('Update portfolio error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})
// Profile photo upload (admin only)
app.post('/api/profile-photo', requireAuth, profilePhotoUpload.single('photo'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No photo uploaded' })
    }

    const { originalname: fileName, mimetype: mimeType, buffer } = req.file
    const saved = await saveProfilePhoto(req.user.userId, buffer, fileName, mimeType)

    res.json({
      success: true,
      message: 'Profile photo uploaded successfully',
      photo: {
        id: saved.id,
        fileName: saved.file_name,
        fileSize: saved.file_size,
      },
    })
  } catch (err) {
    console.error('Profile photo upload error:', err)
    if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'Photo size exceeds 5MB limit' })
    }
    res.status(500).json({ error: 'Failed to upload profile photo' })
  }
})

// Profile photo display (public)
app.get('/api/profile-photo', async (req, res) => {
  try {
    const photo = await getProfilePhoto()

    if (!photo) {
      return res.status(404).json({ error: 'No profile photo uploaded yet' })
    }

    res.setHeader('Content-Type', photo.mime_type)
    res.setHeader('Cache-Control', 'no-store')
    res.send(photo.file_data)
  } catch (err) {
    console.error('Profile photo fetch error:', err)
    res.status(500).json({ error: 'Failed to fetch profile photo' })
  }
})










// Resume upload (admin only)
app.post('/api/resume', requireAuth, upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' })
    }

   const { originalname: fileName, mimetype: mimeType, buffer } = req.file
    const saved = await saveResume(req.user.userId, buffer, fileName, mimeType)

    res.json({
      success: true,
      message: 'Resume uploaded successfully',
      resume: {
        id: saved.id,
        fileName: saved.file_name,
        fileSize: saved.file_size,
        uploadedAt: saved.created_at,
      },
    })
  } catch (err) {
    console.error('Resume upload error:', err)
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ error: 'File size exceeds 10MB limit' })
      }
    }
    res.status(500).json({ error: 'Failed to upload resume' })
  }
})

// Resume download (public)
app.get('/api/resume', async (req, res) => {
  try {
    // Get admin user ID (there's only one admin)
    const adminResult = await pool.query('SELECT id FROM admin_users LIMIT 1')
    if (adminResult.rows.length === 0) {
      return res.status(404).json({ error: 'No admin user found' })
    }

    const adminId = adminResult.rows[0].id
    const resume = await getResume(adminId)

    if (!resume) {
      return res.status(404).json({ error: 'No resume uploaded yet' })
    }

    res.setHeader('Content-Type', resume.mime_type)
    res.setHeader('Content-Disposition', `attachment; filename="${resume.file_name}"`)
    res.setHeader('Content-Length', resume.file_size)
    res.send(resume.file_data)
  } catch (err) {
    console.error('Resume download error:', err)
    res.status(500).json({ error: 'Failed to download resume' })
  }
})

// Resume metadata (public)
app.get('/api/resume/meta', async (req, res) => {
  try {
    const adminResult = await pool.query('SELECT id FROM admin_users LIMIT 1')
    if (adminResult.rows.length === 0) {
      return res.status(404).json({ error: 'No admin user found' })
    }

    const adminId = adminResult.rows[0].id
    const meta = await getResumeMetadata(adminId)

    if (!meta) {
      return res.status(404).json({ error: 'No resume uploaded yet' })
    }

    res.json({
      fileName: meta.file_name,
      fileSize: meta.file_size,
      uploadedAt: meta.created_at,
    })
  } catch (err) {
    console.error('Resume metadata error:', err)
    res.status(500).json({ error: 'Failed to get resume metadata' })
  }
})

// Resume delete (admin only)
app.delete('/api/resume', requireAuth, async (req, res) => {
  try {
    await deleteResume(req.user.userId)
    res.json({ success: true, message: 'Resume deleted successfully' })
  } catch (err) {
    console.error('Resume delete error:', err)
    res.status(500).json({ error: 'Failed to delete resume' })
  }
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err)
  // Don't leak error details in production
  if (IS_PRODUCTION) {
    res.status(500).json({ error: 'Internal server error' })
  } else {
    res.status(500).json({ error: err.message })
  }
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// Graceful shutdown
async function shutdown() {
  console.log('🛑 Shutting down gracefully...')
  await closePool()
  process.exit(0)
}

process.on('SIGTERM', shutdown)
process.on('SIGINT', shutdown)

// Start server
async function start() {
    await migrate()
  console.log('Database migrations completed')
  // Test database connection
  try {
    await query('SELECT 1')
    console.log('✅ Database connected')
  } catch (err) {
    console.error('❌ Database connection failed:', err.message)
    process.exit(1)
  }

  // Verify admin user exists
  const admin = await getAdminUser(process.env.ADMIN_EMAIL)
  if (!admin) {
    console.error('❌ Admin user not found. Run "npm run db:seed" to create admin user.')
    process.exit(1)
  }
  console.log('✅ Admin user verified')

  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`)
    console.log(`📡 API available at http://localhost:${PORT}/api`)
    console.log(`🌍 Environment: ${NODE_ENV}`)
  })
}

start().catch(console.error)