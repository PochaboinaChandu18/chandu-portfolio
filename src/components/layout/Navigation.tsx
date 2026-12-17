import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Github, Linkedin, Target, GraduationCap, Code, Briefcase, Mail, Zap } from 'lucide-react'
import { cn } from '@/lib/utils.tsx'
import { usePortfolioData } from '@/lib/portfolioData.tsx'

const NavItem = ({
  to,
  children,
  icon,
}: {
  to: string
  children: React.ReactNode
  icon?: React.ReactNode
}) => {
  return (
    <Link
      to={to}
      className="relative flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/5"
    >
      {icon}
      <span>{children}</span>
    </Link>
  )
}

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { data } = usePortfolioData()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-dark-900/80 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
              <Code className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-white">
              {data.profile.name.split(' ')[0]}<span className="text-primary-400">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <NavItem to="#about" icon={<Target className="w-4 h-4" />}>About</NavItem>
            <NavItem to="#education" icon={<GraduationCap className="w-4 h-4" />}>Education</NavItem>
            <NavItem to="#skills" icon={<Code className="w-4 h-4" />}>Skills</NavItem>
            <NavItem to="#projects" icon={<Briefcase className="w-4 h-4" />}>Projects</NavItem>
            <NavItem to="#certifications" icon={<Zap className="w-4 h-4" />}>Certifications</NavItem>
            <NavItem to="#contact" icon={<Mail className="w-4 h-4" />}>Contact</NavItem>
          </div>

          {/* Right Side - External Links */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href={data.profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/5"
            >
              <Github className="w-4 h-4" />
              <span className="text-sm font-medium">GitHub</span>
            </a>
            <a
              href={data.profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span className="text-sm font-medium">LinkedIn</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-dark-900/95 backdrop-blur-xl">
          <div className="px-4 py-4 space-y-2">
            <NavItem to="#about" icon={<Target className="w-4 h-4" />}>About</NavItem>
            <NavItem to="#education" icon={<GraduationCap className="w-4 h-4" />}>Education</NavItem>
            <NavItem to="#skills" icon={<Code className="w-4 h-4" />}>Skills</NavItem>
            <NavItem to="#projects" icon={<Briefcase className="w-4 h-4" />}>Projects</NavItem>
            <NavItem to="#certifications" icon={<Zap className="w-4 h-4" />}>Certifications</NavItem>
            <NavItem to="#contact" icon={<Mail className="w-4 h-4" />}>Contact</NavItem>
            <div className="pt-4 space-y-2">
              <a
                href={data.profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors px-4 py-3 rounded-lg hover:bg-white/5"
              >
                <Github className="w-5 h-5" />
                <span>GitHub</span>
              </a>
              <a
                href={data.profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors px-4 py-3 rounded-lg hover:bg-white/5"
              >
                <Linkedin className="w-5 h-5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navigation