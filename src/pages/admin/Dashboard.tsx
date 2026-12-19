import { useState, useEffect, useRef } from 'react'

/// <reference types="vite/client" />

import {
  User,
  GraduationCap,
  Code,
  Layers,
  Award,
  Mail,
  Trash2,
  Plus,
  Save,
  UserCheck,
  Shield,
  LogOut,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Upload,
  Download,
  FileText,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils.tsx'
import { Card, CardContent } from '@/components/ui/Card'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

interface PortfolioData {
  profile: {
    name: string
    title: string
    bio: string
    github: string
    linkedin: string
    email: string
  }
  education: {
    degree: string
    field: string
    institution: string
    startDate: string
    endDate: string
    gpa: string
    coursework: string[]
  }
  educationHistory?: Array<{
  degree: string
  field: string
  institution: string
  startDate: string
  endDate: string
  gpa: string
  coursework: string[]
}>
  skills: Array<{
    category: string
    skills: string[]
  }>
  projects: Array<{
    title: string
    description: string
    technologies: string[]
    features: string[]
  }>
  certifications: Array<{
    title: string
    issuer: string
    year: string
  }>
  areasOfInterest: string[]
  careerObjective: string
}

const initialData: PortfolioData = {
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
    educationHistory: [],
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

const AdminDashboard: React.FC = () => {
  const [data, setData] = useState<PortfolioData>(initialData)
  const [activeTab, setActiveTab] = useState<'profile' | 'education' | 'skills' | 'projects' | 'certifications' | 'interest' | 'career' | 'resume'>('profile')
  const [showAuth, setShowAuth] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  // Check if already authenticated on mount
  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const res = await fetch(`${API_BASE}/auth/me`, {
        credentials: 'include'
      })
      if (res.ok) {
        setAuthenticated(true)
        setShowAuth(false)
        await loadPortfolioData()
      } else {
        setShowAuth(true)
      }
    } catch {
      setShowAuth(true)
    }
  }

  const loadPortfolioData = async () => {
    try {
      const res = await fetch(`${API_BASE}/portfolio`, {
        credentials: 'include'
      })
      if (res.ok) {
        const portfolioData = await res.json()
        setData(portfolioData)
      }
    } catch (err) {
      console.error('Failed to load portfolio data:', err)
    }
  }

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password })
      })

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.error || 'Login failed')
      }

      setAuthenticated(true)
      setShowAuth(false)
      await loadPortfolioData()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE}/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      })
      setAuthenticated(false)
      setShowAuth(true)
      setData(initialData)
    } catch (err) {
      console.error('Logout failed:', err)
    }
  }

  const handleSave = async () => {
    setError(null)
    setSuccess(null)
    setLoading(true)

    try {
      const res = await fetch(`${API_BASE}/portfolio`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(data)
      })

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.error || 'Save failed')
      }

      setSuccess('Changes saved successfully!')
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save changes')
    } finally {
      setLoading(false)
    }
  }

  if (showAuth || !authenticated) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-dark-900 to-black p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <Card glass>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Admin Login</h2>
              <p className="text-gray-400 mb-6">Enter your credentials to access the admin dashboard</p>

              {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1 text-left">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1 text-left">Password</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:from-blue-500 hover:to-purple-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Signing in...
                    </span>
                  ) : (
                    'Sign In'
                  )}
                </button>
              </form>

              <p className="mt-4 text-xs text-gray-500">
                Server-side authentication required. Configure ADMIN_EMAIL and ADMIN_PASSWORD in backend .env
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </section>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-dark-900 to-black">
      {/* Admin Header */}
      <header className="sticky top-0 z-40 bg-dark-900/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <User className="w-8 h-8 text-primary-400" />
            <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm"
              >
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>{success}</span>
              </motion.div>
            )}
            <button
              onClick={handleSave}
              disabled={loading}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold hover:from-green-500 hover:to-emerald-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              <Save className="w-4 h-4" />
              <span>{loading ? 'Saving...' : 'Save Changes'}</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
            >
             <LogOut className="w-4 h-4" />
<span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 p-6">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <nav className="space-y-1">
            {[
              { tab: 'profile', label: 'Profile', icon: User },
              { tab: 'education', label: 'Education', icon: GraduationCap },
              { tab: 'skills', label: 'Skills', icon: Code },
              { tab: 'projects', label: 'Projects', icon: Layers },
              { tab: 'certifications', label: 'Certifications', icon: Award },
              { tab: 'interest', label: 'Areas of Interest', icon: UserCheck },
              { tab: 'career', label: 'Career Objective', icon: Mail },
              { tab: 'resume', label: 'Resume', icon: FileText },
            ].map((item) => (
              <button
                key={item.tab}
                onClick={() => setActiveTab(item.tab as any)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                  activeTab === item.tab
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                )}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <aside className="lg:col-span-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'profile' && <ProfileForm data={data.profile} setData={(newData: any) => setData({ ...data, profile: newData })} />}
             {activeTab === 'education' && (
  <EducationForm
    data={data.education}
    setData={(newData: any) => setData({ ...data, education: newData })}
    history={data.educationHistory ?? []}
    setHistory={(newHistory: any) => setData({ ...data, educationHistory: newHistory })}
  />
)}
              {activeTab === 'skills' && <SkillsForm data={data.skills} setData={(newData: any) => setData({ ...data, skills: newData })} />}
              {activeTab === 'projects' && <ProjectsForm data={data.projects} setData={(newData: any) => setData({ ...data, projects: newData })} />}
              {activeTab === 'certifications' && <CertificationsForm data={data.certifications} setData={(newData: any) => setData({ ...data, certifications: newData })} />}
             {activeTab === 'interest' && (
  <AreasOfInterestForm
    data={data.areasOfInterest}
    setData={(newData: string[]) =>
      setData({ ...data, areasOfInterest: newData })
    }
  />
)}
              {activeTab === 'career' && <CareerObjectiveForm data={data.careerObjective} setData={(newData: string) => setData({ ...data, careerObjective: newData })} />}
              {activeTab === 'resume' && <ResumeForm />}
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>
    </div>
  )
}

// Form Components

const ProfileForm = ({ data, setData }: { data: any; setData: any }) => {
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [photoLoading, setPhotoLoading] = useState(false)
  const [photoMessage, setPhotoMessage] = useState('')
  const photoInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    let objectUrl: string | null = null

    fetch(`${API_BASE}/profile-photo`)
      .then((res) => {
        if (!res.ok) throw new Error('No photo')
        return res.blob()
      })
      .then((blob) => {
        objectUrl = URL.createObjectURL(blob)
        setPhotoPreview(objectUrl)
      })
      .catch(() => {
        setPhotoPreview(null)
      })

    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [])

  const handlePhotoUpload = async () => {
    if (!photoFile) {
      setPhotoMessage('Please select a photo first.')
      return
    }

    if (photoFile.size > 5 * 1024 * 1024) {
      setPhotoMessage('Photo must be smaller than 5 MB.')
      return
    }

    setPhotoLoading(true)
    setPhotoMessage('')

    try {
      const formData = new FormData()
      formData.append('photo', photoFile)

      const res = await fetch(`${API_BASE}/profile-photo`, {
        method: 'POST',
        credentials: 'include',
        body: formData,
      })

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.error || 'Upload failed')
      }

      setPhotoMessage('Profile photo uploaded successfully!')
      setPhotoFile(null)

      if (photoInputRef.current) {
        photoInputRef.current.value = ''
      }
    } catch (error) {
      setPhotoMessage(
        error instanceof Error ? error.message : 'Upload failed'
      )
    } finally {
      setPhotoLoading(false)
    }
  }

  return (
    <Card glass>
      <CardContent className="p-8 space-y-6">

        <div className="space-y-4 p-5 rounded-xl bg-dark-800 border border-white/10">
          <h4 className="text-lg font-semibold text-white">
            Profile Photo
          </h4>

          {photoPreview && (
            <img
              src={photoPreview}
              alt="Profile preview"
              className="w-32 h-32 rounded-full object-cover border-2 border-primary-500"
            />
          )}

          <input
            ref={photoInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => {
              const file = e.target.files?.[0]

              if (file) {
                setPhotoFile(file)
                setPhotoPreview(URL.createObjectURL(file))
                setPhotoMessage('')
              }
            }}
            className="text-gray-300"
          />

          <button
            type="button"
            onClick={handlePhotoUpload}
            disabled={photoLoading || !photoFile}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold disabled:opacity-50"
          >
            {photoLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4" />
                Upload Photo
              </>
            )}
          </button>

          {photoMessage && (
            <p className="text-sm text-gray-300">
              {photoMessage}
            </p>
          )}

          <p className="text-xs text-gray-400">
            Supported formats: JPG, PNG, WebP. Maximum size: 5 MB.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Name
            </label>
            <input
              type="text"
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white focus:outline-none focus:border-primary-500/50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Title
            </label>
            <input
              type="text"
              value={data.title}
              onChange={(e) => setData({ ...data, title: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white focus:outline-none focus:border-primary-500/50"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Bio
            </label>
            <textarea
              value={data.bio}
              onChange={(e) => setData({ ...data, bio: e.target.value })}
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white focus:outline-none focus:border-primary-500/50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Email
            </label>
            <input
              type="email"
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white focus:outline-none focus:border-primary-500/50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              GitHub
            </label>
            <input
              type="url"
              value={data.github}
              onChange={(e) => setData({ ...data, github: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white focus:outline-none focus:border-primary-500/50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              LinkedIn
            </label>
            <input
              type="url"
              value={data.linkedin}
              onChange={(e) => setData({ ...data, linkedin: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white focus:outline-none focus:border-primary-500/50"
            />
          </div>
        </div>

      </CardContent>
    </Card>
  )
}


const EducationForm = ({
  data,
  setData,
  history,
  setHistory,
}: {
  data: any
  setData: any
  history: any[]
  setHistory: any
}) => {
  const emptyEducation = {
    degree: '',
    field: '',
    institution: '',
    startDate: '',
    endDate: '',
    gpa: '',
    coursework: [],
  }

  const updateHistory = (index: number, field: string, value: any) => {
    const updated = history.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    )
    setHistory(updated)
  }

  return (
    <Card glass>
      <CardContent className="p-8 space-y-6">
        <h3 className="text-xl font-bold text-white">Education</h3>

        <div className="bg-dark-800/30 rounded-xl p-5 space-y-4">
          <h4 className="text-lg font-semibold text-primary-400">
            Primary Education
          </h4>

          {(['degree', 'field', 'institution', 'gpa', 'startDate', 'endDate'] as const).map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                {field === 'gpa' ? 'CGPA' : field === 'startDate' ? 'Start Date' : field === 'endDate' ? 'End Date' : field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              <input
                type="text"
                value={data[field]}
                onChange={(e) => setData({ ...data, [field]: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white focus:outline-none focus:border-primary-500/50"
              />
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Relevant Coursework
            </label>
            <input
              type="text"
              value={data.coursework.join(', ')}
              onChange={(e) => setData({
                ...data,
                coursework: e.target.value.split(',').map((item: string) => item.trim()).filter(Boolean),
              })}
              className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white"
              placeholder="Comma separated list"
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <h4 className="text-lg font-semibold text-white">
            Additional Education
          </h4>

          <button
            type="button"
            onClick={() => setHistory([...history, { ...emptyEducation }])}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm"
          >
            <Plus className="w-4 h-4" />
            Add Education
          </button>
        </div>

        {history.map((item, index) => (
          <div key={index} className="bg-dark-800/30 rounded-xl p-5 space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="font-semibold text-primary-400">
                Education {index + 2}
              </h4>

              <button
                type="button"
                onClick={() => setHistory(history.filter((_, i) => i !== index))}
                className="flex items-center gap-2 text-red-400 hover:text-red-300"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>

            {(['degree', 'field', 'institution', 'gpa', 'startDate', 'endDate'] as const).map((field) => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  {field === 'gpa' ? 'CGPA' : field === 'startDate' ? 'Start Date' : field === 'endDate' ? 'End Date' : field.charAt(0).toUpperCase() + field.slice(1)}
                </label>
                <input
                  type="text"
                  value={item[field]}
                  onChange={(e) => updateHistory(index, field, e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white focus:outline-none focus:border-primary-500/50"
                />
              </div>
            ))}

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Relevant Coursework
              </label>
              <input
                type="text"
                value={item.coursework.join(', ')}
                onChange={(e) => updateHistory(
                  index,
                  'coursework',
                  e.target.value.split(',').map((course: string) => course.trim()).filter(Boolean)
                )}
                className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white"
                placeholder="Comma separated list"
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

interface SkillCategory {
  category: string
  skills: string[]
}

const SkillsForm = ({ data, setData }: { data: SkillCategory[]; setData: any }) => (
  <Card glass>
    <CardContent className="p-8 space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-white">Technical Skills</h3>
        <button
          type="button"
          onClick={() => {
            const category = window.prompt('Enter category name:')
            if (category?.trim()) {
              setData([...data, { category: category.trim(), skills: [] }])
            }
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </button>
      </div>

      {data.map((category, index) => (
        <div key={index} className="bg-dark-800/30 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <input
              type="text"
              value={category.category}
              onChange={(e) => {
                const newData = data.map((item, i) =>
                  i === index ? { ...item, category: e.target.value } : item
                )
                setData(newData)
              }}
              className="text-lg font-semibold text-white bg-transparent outline-none"
              placeholder="Category name"
            />

            <button
              type="button"
              onClick={() => setData(data.filter((_, i) => i !== index))}
              className="p-2 rounded-lg text-gray-400 hover:text-red-400"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {category.skills.map((skill, skillIndex) => (
              <span key={skillIndex} className="px-3 py-1 rounded-lg bg-primary-500/20 text-primary-400 text-sm">
                {skill}
                <button
                  type="button"
                  onClick={() => {
                    const newData = data.map((item, i) =>
                      i === index
                        ? { ...item, skills: item.skills.filter((_, j) => j !== skillIndex) }
                        : item
                    )
                    setData(newData)
                  }}
                  className="ml-2 text-red-400"
                >
                  ×
                </button>
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              const skill = window.prompt(`Add a skill to ${category.category}:`)
              if (skill?.trim()) {
                const newData = data.map((item, i) =>
                  i === index ? { ...item, skills: [...item.skills, skill.trim()] } : item
                )
                setData(newData)
              }
            }}
            className="text-sm text-blue-400 hover:text-blue-300"
          >
            + Add Skill
          </button>
        </div>
      ))}
    </CardContent>
  </Card>
)

interface Project {
  title: string
  description: string
  technologies: string[]
  features: string[]
}


interface Project {
  title: string
  description: string
  technologies: string[]
  features: string[]
}

const ProjectsForm = ({ data, setData }: { data: Project[]; setData: any }) => (
  <Card glass>
    <CardContent className="p-8 space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-white">Projects</h3>

        <button
          type="button"
          onClick={() => {
            const title = window.prompt('Enter project name:')
            if (!title?.trim()) return

            const description = window.prompt('Enter project description:')
            if (!description?.trim()) return

            const technologies = window.prompt('Enter technologies (comma separated):')
            const features = window.prompt('Enter features (comma separated):')

            setData([
              ...data,
              {
                title: title.trim(),
                description: description.trim(),
                technologies: technologies
                  ? technologies.split(',').map(item => item.trim()).filter(Boolean)
                  : [],
                features: features
                  ? features.split(',').map(item => item.trim()).filter(Boolean)
                  : []
              }
            ])
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          <span>Add Project</span>
        </button>
      </div>

      {data.map((project, index) => (
        <div key={index} className="bg-dark-800/30 rounded-xl p-6">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-lg font-medium text-white">{project.title}</h4>

            <button
              type="button"
              onClick={() => setData(data.filter((_, i) => i !== index))}
              className="p-2 rounded-lg text-gray-400 hover:text-red-400"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <p className="text-gray-400 text-sm mb-3">{project.description}</p>

          <div className="flex flex-wrap gap-2 mb-3">
            {project.technologies.map((tech, techIndex) => (
              <span
                key={techIndex}
                className="px-3 py-1 rounded-lg bg-purple-500/20 text-purple-400 text-xs"
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="text-gray-400 text-sm">
            Features: {project.features.join(', ')}
          </p>
        </div>
      ))}
    </CardContent>
  </Card>
)


interface Certification {
  title: string
  issuer: string
  year: string
}


interface Certification {
  title: string
  issuer: string
  year: string
}

const CertificationsForm = ({ data, setData }: { data: Certification[]; setData: any }) => (
  <Card glass>
    <CardContent className="p-8 space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-white">Certifications</h3>

        <button
          type="button"
          onClick={() => {
            const title = window.prompt('Enter certification name:')
            if (!title?.trim()) return

            const issuer = window.prompt('Enter issuing organization:')
            if (!issuer?.trim()) return

            const year = window.prompt('Enter certification year:')
            if (!year?.trim()) return

            setData([
              ...data,
              {
                title: title.trim(),
                issuer: issuer.trim(),
                year: year.trim()
              }
            ])
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          <span>Add Certification</span>
        </button>
      </div>

      {data.map((cert, index) => (
        <div key={index} className="bg-dark-800/30 rounded-xl p-4 flex items-center justify-between">
          <div>
            <h4 className="text-white font-medium">{cert.title}</h4>
            <p className="text-gray-400 text-sm">
              {cert.issuer} • {cert.year}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setData(data.filter((_, i) => i !== index))}
            className="p-2 rounded-lg text-gray-400 hover:text-red-400"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ))}
    </CardContent>
  </Card>
)



const AreasOfInterestForm = ({ data, setData }: { data: string[]; setData: (newData: string[]) => void }) => (
  <Card glass>
    <CardContent className="p-8 space-y-6">
      <h3 className="text-xl font-bold text-white mb-4">Areas of Interest</h3>

      <div className="space-y-4">
        {data.map((area, index) => (
          <div key={index} className="flex gap-3">
            <input
              type="text"
              value={area}
              onChange={(e) => {
                const updated = [...data]
                updated[index] = e.target.value
                setData(updated)
              }}
              placeholder="Enter area of interest"
              className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white"
            />
            <button
              type="button"
              onClick={() => setData(data.filter((_, i) => i !== index))}
              className="px-4 py-2 rounded-xl bg-red-500/10 text-red-400"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setData([...data, ''])}
        className="px-5 py-3 rounded-xl bg-primary-500 text-white"
      >
        + Add Interest
      </button>
    </CardContent>
  </Card>
)


const CareerObjectiveForm = ({ data, setData }: { data: string; setData: any }) => (
  <Card glass>
    <CardContent className="p-8 space-y-6">
      <h3 className="text-xl font-bold text-white mb-4">Career Objective</h3>
      <textarea
        value={data}
        onChange={(e) => setData(e.target.value)}
        rows={5}
        className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white focus:outline-none focus:border-primary-500/50 resize-none"
      />
    </CardContent>
  </Card>
)

const ResumeForm = () => {
  const [uploading, setUploading] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [resumeMeta, setResumeMeta] = useState<{ fileName: string; fileSize: number; uploadedAt: string } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    loadResumeMeta()
  }, [])

  const loadResumeMeta = async () => {
    try {
      const res = await fetch(`${API_BASE}/resume/meta`, {
        credentials: 'include'
      })
      if (res.ok) {
        const meta = await res.json()
        setResumeMeta(meta)
      }
    } catch (err) {
      console.error('Failed to load resume metadata:', err)
    }
  }

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.type !== 'application/pdf') {
      setError('Only PDF files are allowed')
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB')
      return
    }

    setError(null)
    setUploading(true)

    try {
      const formData = new FormData()
      formData.append('resume', file)

      const res = await fetch(`${API_BASE}/resume`, {
        method: 'POST',
        credentials: 'include',
        body: formData,
      })

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.error || 'Upload failed')
      }

      setSuccess('Resume uploaded successfully!')
      setResumeMeta(result.resume)
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload resume')
    } finally {
      setUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleDownload = async () => {
    if (!resumeMeta) return

    setDownloading(true)
    try {
      const res = await fetch(`${API_BASE}/resume`, {
        credentials: 'include'
      })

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

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete the current resume?')) return

    setError(null)
    setUploading(true)

    try {
      const res = await fetch(`${API_BASE}/resume`, {
        method: 'DELETE',
        credentials: 'include',
      })

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.error || 'Delete failed')
      }

      setSuccess('Resume deleted successfully!')
      setResumeMeta(null)
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete resume')
    } finally {
      setUploading(false)
    }
  }

  return (
    <Card glass>
      <CardContent className="p-8 space-y-6">
        <h3 className="text-xl font-bold text-white mb-4">Resume Management</h3>

        {resumeMeta ? (
          <div className="space-y-6">
            {/* Current Resume Info */}
            <div className="bg-dark-800/50 rounded-xl p-6 border border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-8 h-8 text-red-400" />
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-white">{resumeMeta.fileName}</h4>
                  <p className="text-sm text-gray-400 mt-1">
                    Size: {(resumeMeta.fileSize / 1024 / 1024).toFixed(2)} MB
                  </p>
                  <p className="text-sm text-gray-400">
                    Uploaded: {new Date(resumeMeta.uploadedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleDownload}
                disabled={downloading || uploading}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:from-blue-500 hover:to-purple-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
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
              <button
                onClick={handleDelete}
                disabled={uploading}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600/20 border border-red-500/30 text-red-400 font-semibold hover:bg-red-600/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete Resume</span>
              </button>
            </div>

            {/* Replace Resume */}
            <div className="pt-4 border-t border-white/10">
              <h4 className="text-sm font-medium text-gray-300 mb-3">Replace Resume</h4>
              <div className="border-2 border-dashed border-white/10 rounded-xl p-6 md:p-8 text-center hover:border-primary-500/30 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  onChange={handleUpload}
                  className="hidden"
                />
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto">
                    <Upload className="w-8 h-8 text-gray-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Click to upload or drag and drop</p>
                    <p className="text-sm text-gray-400 mt-1">PDF file (max 10MB)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-gray-400 text-center">
              No resume uploaded yet. Upload your resume PDF below.
            </p>

            <div className="border-2 border-dashed border-white/10 rounded-xl p-8 md:p-10 text-center hover:border-primary-500/30 transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
                onChange={handleUpload}
                className="hidden"
              />
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto">
                  <Upload className="w-8 h-8 text-gray-400" />
                </div>
                <div>
                  <p className="text-white font-medium">Click to upload or drag and drop</p>
                  <p className="text-sm text-gray-400 mt-1">PDF file (max 10MB)</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            <span>{success}</span>
          </motion.div>
        )}

        <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl">
          <AlertCircle className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-gray-400">
            For security reasons, the resume upload functionality requires authentication.
            Only authorized administrators can update the resume PDF. All changes are immediately reflected on the public site.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

export default AdminDashboard