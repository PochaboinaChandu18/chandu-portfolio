import React from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, Github, ArrowRight, Badge, Layers, Database } from 'lucide-react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/Card'
import { usePortfolioData } from '@/lib/portfolioData.tsx'

const iconMap: Record<string, typeof Layers> = {
  'Exam Seating Arrangement System': Layers,
  'Smart Buyer to Seller': ExternalLink,
  'AccessPath AI – Smart Accessibility Intelligence Platform': Database,
}

const colorMap: Record<string, string> = {
  'Exam Seating Arrangement System': 'text-blue-400',
  'Smart Buyer to Seller': 'text-purple-400',
  'AccessPath AI – Smart Accessibility Intelligence Platform': 'text-green-400',
}

const ProjectCard = React.memo(({ project, index }: { project: any; index: number }) => {
  const Icon = iconMap[project.title] || Layers
  const color = colorMap[project.title] || 'text-blue-400'

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="group h-full"
    >
      <Card glass glow>
        <CardContent className="h-full flex flex-col p-6 md:p-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-dark-700 to-dark-800 border border-white/10 flex items-center justify-center flex-shrink-0">
              <Icon className={`w-6 h-6 ${color}`} />
            </div>
            <div className="flex gap-2">
              {project.github && (
                <Link
                  to={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                >
                  <Github className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-gray-400 mb-6 flex-1">
            {project.description}
          </p>

          {/* Features */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
              <Badge className="w-4 h-4" />
              Key Features
            </h4>
            <ul className="space-y-2">
              {project.features.map((feature: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-400 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          {project.technologies.length > 0 && (
            <div className="mb-6 pt-4 border-t border-white/10">
              <h4 className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech: string) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-dark-700/50 border border-white/5 text-xs text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Link */}
          <Link
            to="#contact"
            className="mt-auto inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium transition-colors group-hover:gap-3"
          >
            <span>View Project</span>
            <ArrowRight className={`w-4 h-4 transition-all ${project.technologies.length > 0 ? 'opacity-100 group-hover:translate-x-1' : 'opacity-40'}`} />
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  )
})

const ProjectsSection = () => {
  const { data } = usePortfolioData()

  return (
    <section id="projects" className="relative py-24 bg-gradient-to-b from-black to-dark-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-purple-500/5 via-transparent to-transparent" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium mb-4"
          >
            My Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white"
          >
            Projects
          </motion.h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            A collection of projects showcasing my technical skills and passion for building practical applications.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {data.projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ProjectsSection