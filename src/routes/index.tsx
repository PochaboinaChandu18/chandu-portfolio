import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import EducationSection from '@/components/sections/EducationSection'
import SkillsSection from '@/components/sections/SkillsSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import CertificationsSection from '@/components/sections/CertificationsSection'
import ContactSection from '@/components/sections/ContactSection'
import ResumeSection from '@/components/sections/ResumeSection'
import AreasOfInterestSection from '@/components/sections/AreasOfInterestSection'
import CareerObjectiveSection from '@/components/sections/CareerObjectiveSection'
import AdminDashboard from '@/pages/admin/Dashboard'

const Layout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificationsSection />
        <AreasOfInterestSection />
        <CareerObjectiveSection />
        <ContactSection />
        <ResumeSection />
      </main>
      <Footer />
    </div>
  )
}

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes