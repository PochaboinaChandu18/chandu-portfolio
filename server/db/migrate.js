import pool from './pool.js'
import { resumeMigration } from './resume.js'
import { profilePhotoMigration } from './profilePhoto.js'
const migrations = [
  // Admin users table
  `CREATE TABLE IF NOT EXISTS admin_users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'admin',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
  )`,

  // Portfolio data table (stored as JSONB for flexibility)
  `CREATE TABLE IF NOT EXISTS portfolio_data (
    id SERIAL PRIMARY KEY,
    data JSONB NOT NULL,
    updated_by INTEGER REFERENCES admin_users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
  )`,

 // Resume files table
resumeMigration,

// Profile photo table
profilePhotoMigration,
  // Sessions table for connect-pg-simple
  `CREATE TABLE IF NOT EXISTS "session" (
    sid VARCHAR NOT NULL PRIMARY KEY,
    sess JSON NOT NULL,
    expire TIMESTAMP(6) NOT NULL
  )`,

  `CREATE INDEX IF NOT EXISTS "IDX_session_expire" ON "session" (expire)`,
]

async function migrate() {
  console.log('🔄 Running database migrations...')

  for (const migration of migrations) {
    try {
      await pool.query(migration)
      console.log('✅ Migration applied')
    } catch (err) {
      console.error('❌ Migration failed:', err.message)
      throw err
    }
  }

  console.log('✅ All migrations completed')
}

async function rollback() {
  console.log('🔄 Rolling back migrations...')

  const rollbackQueries = [
    'DROP INDEX IF EXISTS "IDX_session_expire"',
    'DROP TABLE IF EXISTS "session"',
    'DROP TABLE IF EXISTS portfolio_data',
    'DROP TABLE IF EXISTS admin_users',
  ]

  for (const query of rollbackQueries) {
    try {
      await pool.query(query)
      console.log('✅ Rollback step completed')
    } catch (err) {
      console.error('❌ Rollback failed:', err.message)
      throw err
    }
  }

  console.log('✅ Rollback completed')
}

// Run migration if called directly
import { fileURLToPath } from 'url'
const isMain = process.argv[1] === fileURLToPath(import.meta.url)

if (isMain) {
  const command = process.argv[2]

  try {
    if (command === 'rollback') {
      await rollback()
    } else {
      await migrate()
    }
  } catch (err) {
    process.exit(1)
  } finally {
    await pool.end()
  }
}

export { migrate, rollback }