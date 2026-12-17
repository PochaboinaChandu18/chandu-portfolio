import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

/// <reference types="vite/client" />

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

const PortfolioContext = createContext<{
  data: PortfolioData
  loading: boolean
  error: string | null
} | null>(null)

const API_BASE = import.meta.env.VITE_API_URL || '/api'

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioData>(initialData)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${API_BASE}/portfolio`)
        if (res.ok) {
          const portfolioData = await res.json()
          setData(portfolioData)
        } else {
          console.warn('Failed to fetch portfolio data from API, using defaults')
        }
      } catch (err) {
        console.warn('API not available, using default data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <PortfolioContext.Provider value={{ data, loading, error: null }}>
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolioData() {
  const context = useContext(PortfolioContext)
  if (!context) {
    throw new Error('usePortfolioData must be used within a PortfolioProvider')
  }
  return context
}