import pool from './pool.js'

/**
 * Resume management utilities for PostgreSQL
 * Stores resume as bytea in database (suitable for small files < 10MB)
 * For larger files, consider cloud storage (S3, Supabase Storage, etc.)
 */

export async function saveResume(adminId, fileBuffer, fileName, mimeType) {
  const result = await pool.query(
    `INSERT INTO resume_files (admin_id, file_name, mime_type, file_data, file_size)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (admin_id) DO UPDATE SET
       file_name = EXCLUDED.file_name,
       mime_type = EXCLUDED.mime_type,
       file_data = EXCLUDED.file_data,
       file_size = EXCLUDED.file_size,
       updated_at = CURRENT_TIMESTAMP
     RETURNING id, file_name, file_size, created_at`,
    [adminId, fileName, mimeType, fileBuffer, fileBuffer.length]
  )
  return result.rows[0]
}

export async function getResume(adminId) {
  const result = await pool.query(
    `SELECT id, file_name, mime_type, file_data, file_size, created_at
     FROM resume_files
     WHERE admin_id = $1
     ORDER BY created_at DESC
     LIMIT 1`,
    [adminId]
  )
  return result.rows[0] || null
}

export async function deleteResume(adminId) {
  const result = await pool.query(
    `DELETE FROM resume_files WHERE admin_id = $1 RETURNING id`,
    [adminId]
  )
  return result.rows[0] || null
}

export async function getResumeMetadata(adminId) {
  const result = await pool.query(
    `SELECT id, file_name, mime_type, file_size, created_at
     FROM resume_files
     WHERE admin_id = $1
     ORDER BY created_at DESC
     LIMIT 1`,
    [adminId]
  )
  return result.rows[0] || null
}

/**
 * Migration for resume files table
 * Run this after initial migrations
 */
export const resumeMigration = `
CREATE TABLE IF NOT EXISTS resume_files (
  id SERIAL PRIMARY KEY,
  admin_id INTEGER NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
  file_name VARCHAR(255) NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  file_data BYTEA NOT NULL,
  file_size BIGINT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(admin_id)
);

CREATE INDEX IF NOT EXISTS idx_resume_files_admin_id ON resume_files(admin_id);
`