import pool from './pool.js'

export async function saveProfilePhoto(adminId, fileBuffer, fileName, mimeType) {
  const result = await pool.query(
    `INSERT INTO profile_photos
      (admin_id, file_name, mime_type, file_data, file_size)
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

export async function getProfilePhoto() {
  const result = await pool.query(
    `SELECT mime_type, file_data
     FROM profile_photos
     ORDER BY updated_at DESC
     LIMIT 1`
  )

  return result.rows[0] || null
}

export const profilePhotoMigration = `
CREATE TABLE IF NOT EXISTS profile_photos (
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
`