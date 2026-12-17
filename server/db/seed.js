import pool from './pool.js'
import bcrypt from 'bcryptjs'

const initialPortfolioData = {
  profile: {
    name: 'Chandu Pochaboina',
    title: 'Aspiring Software Engineer | AI & ML Enthusiast',
    bio: 'I am a Computer Science and Engineering student passionate about programming, software development, Artificial Intelligence and Machine Learning. I enjoy building practical applications and learning new technologies.',
    github: 'https://github.com/PochaboinaChandu18',
    linkedin: 'https://www.linkedin.com/in/chandu-pochaboina-30107b415',
    email: 'pochaboinac@gmail.com'
  },
  education: {
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    institution: 'JNTUH University College of Engineering, Manthani',
    startDate: 'November 2024',
    endDate: 'May 2028',
    gpa: '7.08/10.0',
    coursework: [
      'Data Structures',
      'Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Introduction to Machine Learning',
      'Generative AI Concepts'
    ]
  },
  skills: [
    { category: 'Programming and Core Computer Science', skills: ['Python', 'C', 'Data Structures and Algorithms', 'Object-Oriented Programming'] },
    { category: 'AI and Generative AI', skills: ['OpenAI', 'Gemini', 'Large Language Models', 'Prompt Engineering'] },
    { category: 'Web and App Development', skills: ['HTML', 'CSS', 'Bubble', 'FlutterFlow'] },
    { category: 'Databases and Tools', skills: ['PostgreSQL', 'MySQL', 'Pandas', 'NumPy', 'Git and GitHub'] },
    { category: 'Automation', skills: ['UiPath'] }
  ],
  projects: [
    {
      title: 'Exam Seating Arrangement System',
      description: 'Developed a web-based examination seating arrangement system to simplify student seat allocation and examination management.',
      technologies: ['Python', 'Flask', 'HTML', 'MySQL'],
      features: [
        'Student and examination information management',
        'Administrative functionalities',
        'Organized seating information',
        'Reduced manual examination management efforts'
      ]
    },
    {
      title: 'Smart Buyer to Seller',
      description: 'Developed a digital platform designed to connect buyers and sellers through a centralized marketplace.',
      technologies: [],
      features: [
        'Product discovery',
        'Buyer-seller interactions',
        'User-friendly workflows',
        'Organized marketplace experience',
        'Simplified communication between buyers and sellers'
      ]
    },
    {
      title: 'AccessPath AI – Smart Accessibility Intelligence Platform',
      description: 'Developed an accessibility-focused pedestrian route exploration platform to support people navigating public spaces.',
      technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'Leaflet', 'OpenStreetMap'],
      features: [
        'Route exploration',
        'Obstacle reporting',
        'Community reports',
        'Accessibility analytics dashboard',
        'Backend APIs and health monitoring'
      ]
    }
  ],
  certifications: [
    { title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate', issuer: 'Oracle University', year: '2025' },
    { title: 'Prompt Engineering for Everyone', issuer: 'IBM Skills Network', year: '2025' },
    { title: 'Intro to Machine Learning', issuer: 'Kaggle', year: '2024' },
    { title: 'Introduction to Generative AI and AI Agents', issuer: 'Microsoft Learn', year: '2024' },
    { title: 'Introduction to Automation', issuer: 'UiPath', year: '2024' },
    { title: 'Free Python Certification Course Online', issuer: 'Intellipaat Academy', year: '2024' }
  ],
  areasOfInterest: [
    'Artificial Intelligence and Machine Learning',
    'Software Development',
    'Python Programming',
    'Web Application Development',
    'Data Structures and Algorithms',
    'Generative AI and Large Language Models'
  ],
  careerObjective: 'To begin my professional journey as a software developer or AI-focused engineering professional, apply my technical knowledge to practical challenges, learn from experienced teams and contribute to meaningful technology solutions.'
}

async function seed() {
  console.log('🌱 Seeding database...')

  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    // Seed admin user
    const adminEmail = process.env.ADMIN_EMAIL || 'pochaboinac@gmail.com'
    const adminPassword = process.env.ADMIN_PASSWORD

    if (!adminPassword) {
      throw new Error('ADMIN_PASSWORD environment variable is required for seeding')
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 12)

    const adminResult = await client.query(
      `INSERT INTO admin_users (email, password_hash, role)
       VALUES ($1, $2, 'admin')
       ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash, updated_at = CURRENT_TIMESTAMP
       RETURNING id`,
      [adminEmail, hashedPassword]
    )

    const adminId = adminResult.rows[0].id
    console.log('✅ Admin user seeded/updated:', adminEmail)

    // Seed portfolio data
    await client.query(
      `INSERT INTO portfolio_data (data, updated_by)
       VALUES ($1, $2)
       ON CONFLICT DO NOTHING`,
      [JSON.stringify(initialPortfolioData), adminId]
    )

    console.log('✅ Portfolio data seeded')

    await client.query('COMMIT')
    console.log('✅ Database seeding completed')
  } catch (err) {
    await client.query('ROLLBACK')
    console.error('❌ Seeding failed:', err.message)
    throw err
  } finally {
    client.release()
  }
}

async function clear() {
  console.log('🧹 Clearing database...')

  const client = await pool.connect()

  try {
    await client.query('BEGIN')
    await client.query('DELETE FROM portfolio_data')
    await client.query('DELETE FROM admin_users')
    await client.query('COMMIT')
    console.log('✅ Database cleared')
  } catch (err) {
    await client.query('ROLLBACK')
    console.error('❌ Clear failed:', err.message)
    throw err
  } finally {
    client.release()
  }
}

// Run seed if called directly
import { fileURLToPath } from 'url'
const isMain = process.argv[1] === fileURLToPath(import.meta.url)

if (isMain) {
  const command = process.argv[2]

  try {
    if (command === 'clear') {
      await clear()
    } else {
      await seed()
    }
  } catch (err) {
    process.exit(1)
  } finally {
    await pool.end()
  }
}

export { seed, clear }