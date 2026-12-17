import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const { Pool } = pg

// Validate required environment variables
const requiredEnvVars = ['DATABASE_URL']
const missing = requiredEnvVars.filter(v => !process.env[v])

if (missing.length > 0) {
  console.error('❌ Missing required environment variables:', missing.join(', '))
  console.error('   Set DATABASE_URL in your .env file')
  process.exit(1)
}

// Create connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
})

// Test connection on startup
pool.on('connect', () => {
  console.log('📦 Database connection established')
})

pool.on('error', (err) => {
  console.error('❌ Unexpected database error:', err)
  process.exit(-1)
})

// Helper to run queries
export async function query(text, params) {
  const start = Date.now()
  const res = await pool.query(text, params)
  const duration = Date.now() - start
  if (process.env.NODE_ENV !== 'production') {
    console.log('📊 Query executed', { duration, rows: res.rowCount })
  }
  return res
}

// Helper to get a client for transactions
export async function getClient() {
  const client = await pool.connect()
  return client
}

// Graceful shutdown
export async function closePool() {
  await pool.end()
  console.log('📦 Database pool closed')
}

export default pool