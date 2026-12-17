export interface Project {
  id: string
  title: string
  description: string
  features: string[]
  technologies: string[]
  github?: string
  demo?: string
}

export interface Certification {
  id: string
  title: string
  issuer: string
  year: string
  certificateUrl?: string
}

export interface SkillCategory {
  id: string
  title: string
  icon: string
  color: string
  bgColor: string
  skills: string[]
}

export type Skill = SkillCategory['skills'][number]

export interface Education {
  degree: string
  field: string
  institution: string
  startDate: string
  endDate: string
  currentStatus?: 'current' | 'past'
  gpa?: string
  coursework: string[]
}

export interface ContactInfo {
  email: string
  github: string
  linkedin: string
  phone?: string
  address?: string
}

export interface Profile {
  name: string
  title: string
  bio: string
  avatar?: string
  github: string
  linkedin: string
  accessCode?: string
}

export interface AdminUser {
  id: string
  email: string
  accessCode: string
}

export interface AppState {
  profile: Profile
  education: Education
  skills: Skill[]
  projects: Project[]
  certifications: Certification[]
  areasOfInterest?: string[]
  careerObjective?: string
  contact: ContactInfo
  resume?: string
  version: string
  lastUpdated: string
}
