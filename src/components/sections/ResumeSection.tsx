import { useState, useEffect } from 'react'
import { Download, FileText, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/Card'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

const ResumeSection = () => {
  const [resumeMeta, setResumeMeta] = useState<{ fileName: string; fileSize: number; uploadedAt: string } | null>(null)
  const [downloading, setDownloading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  useEffect(() => {
    loadResumeMeta()
  }, [])

  const loadResumeMeta = async () => {
    try {
      const res = await fetch(`${API_BASE}/resume/meta`)
      if (res.ok) {
        const meta = await res.json()
        setResumeMeta(meta)
      }
    } catch (err) {
      console.error('Failed to load resume metadata:', err)
    }
  }

  const handleDownload = async () => {
    if (!resumeMeta) return

    setDownloading(true)
    setError(null)
    try {
      const res = await fetch(`${API_BASE}/resume`)
      if (!res.ok) {
        const result = await res.json()
        throw new Error(result.error || 'Download failed')
      }
      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = resumeMeta.fileName
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
      setSuccess('Resume downloaded successfully!')
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to download resume')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <section id="resume" className="relative py-24 bg-gradient-to-b from-dark-900 to-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium mb-4"
          >
            Document
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white"
          >
            Resume
          </motion.h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Download my professional resume or view resume details.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <Card glass>
            <CardContent className="p-8 md:p-10 space-y-8">
              {/* Resume Info Card */}
              {resumeMeta ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/20 border border-red-500/30 flex items-center justify-center">
                        <FileText className="w-8 h-8 text-red-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">{resumeMeta.fileName}</h3>
                        <p className="text-sm text-gray-400">
                          Size: {(resumeMeta.fileSize / 1024 / 1024).toFixed(2)} MB •
                          {' '}
                          Uploaded: {new Date(resumeMeta.uploadedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={handleDownload}
                      disabled={downloading}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-purple-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {downloading ? (
                        <span className="flex items-center gap-2">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Downloading...
                        </span>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          <span>Download Resume</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <p className="text-sm text-gray-400">
                      Resume is stored securely in the database. Only authorized administrators can upload or replace it via the admin dashboard.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/20 border border-red-500/30 flex items-center justify-center">
                        <FileText className="w-8 h-8 text-red-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">No Resume Available</h3>
                        <p className="text-sm text-gray-400">Upload a resume via the admin dashboard to make it available here.</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <p className="text-sm text-gray-400">
                      No resume has been uploaded yet. Administrators can upload a resume PDF through the admin dashboard.
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20"
                >
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                  <p className="text-red-400">{error}</p>
                </motion.div>
              )}

              {success && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/20"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <p className="text-green-400">{success}</p>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

export default ResumeSection