import { Github, Linkedin, Mail } from 'lucide-react'
import { cn } from '@/lib/utils.tsx'
import { usePortfolioData } from '@/lib/portfolioData.tsx'

const FooterLink = ({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) => (
  <a
    href={href}
    target={href.startsWith('http') ? '_blank' : undefined}
    rel={href.startsWith('http') ? 'noreferrer' : undefined}
    className={cn(
      'text-gray-400 hover:text-primary-400 transition-colors',
      href.startsWith('http') ? 'inline-flex items-center gap-1' : 'inline-block'
    )}
  >
    {children} {!href.startsWith('http') && <span className="w-1 h-1 rounded-full bg-primary-400"></span>}
  </a>
)

const Footer = () => {
  const { data } = usePortfolioData()

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-dark-900/50">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-800/50 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <span className="font-bold text-white">{data.profile.name}</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Aspiring Software Engineer passionate about AI, ML, and building practical applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <FooterLink href="#about">About Me</FooterLink>
              </li>
              <li>
                <FooterLink href="#education">Education</FooterLink>
              </li>
              <li>
                <FooterLink href="#skills">Technical Skills</FooterLink>
              </li>
              <li>
                <FooterLink href="#projects">Projects</FooterLink>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Resources</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <FooterLink href={data.profile.github}>GitHub</FooterLink>
              </li>
              <li>
                <FooterLink href={data.profile.linkedin}>LinkedIn</FooterLink>
              </li>
              <li>
                <FooterLink href={`mailto:${data.profile.email}`}>Contact</FooterLink>
              </li>
              <li>
                <FooterLink href="#resume">Resume</FooterLink>
              </li>
            </ul>
          </div>

          {/* Newsletter / Social */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Connect</h4>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={data.profile.github}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={data.profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${data.profile.email}`}
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <p className="mt-4 text-sm text-gray-400">
              Available for internships and placements
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} {data.profile.name}. All rights reserved.
            </p>
            <p className="text-sm text-gray-500">
              Built with React, TypeScript, and Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer