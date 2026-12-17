import React from 'react'
import { Code, Brain, Server, Database, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/Card'
import { usePortfolioData } from '@/lib/portfolioData.tsx'

const iconMap: Record<string, typeof Code> = {
  'Programming and Core Computer Science': Code,
  'AI and Generative AI': Brain,
  'Web and App Development': Server,
  'Databases and Tools': Database,
  'Automation': Sparkles,
}

const colorMap: Record<string, { color: string; bgColor: string }> = {
  'Programming and Core Computer Science': { color: 'text-blue-400', bgColor: 'bg-blue-500/10' },
  'AI and Generative AI': { color: 'text-purple-400', bgColor: 'bg-purple-500/10' },
  'Web and App Development': { color: 'text-green-400', bgColor: 'bg-green-500/10' },
  'Databases and Tools': { color: 'text-yellow-400', bgColor: 'bg-yellow-500/10' },
  'Automation': { color: 'text-pink-400', bgColor: 'bg-pink-500/10' },
}

const SkillCategory = React.memo(({ category, index }: { category: any; index: number }) => {
  const Icon = iconMap[category.category] || Code
  const colors = colorMap[category.category] || { color: 'text-blue-400', bgColor: 'bg-blue-500/10' }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Card glass>
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 rounded-xl ${colors.bgColor} flex items-center justify-center ${colors.color}`}>
              <Icon className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-white">{category.category}</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {category.skills.map((skill: string) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-lg bg-dark-700/50 border border-white/5 text-sm text-gray-300 group-hover:border-white/10 group-hover:bg-dark-700 transition-all"
              >
                {skill}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
})

const SkillsSection = () => {
  const { data } = usePortfolioData()

  return (
    <section id="skills" className="relative py-24 bg-gradient-to-b from-dark-900 to-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium mb-4"
          >
            What I Know
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white"
          >
            Technical Skills
          </motion.h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            A comprehensive set of skills spanning programming, AI/ML, web development, databases, and automation tools.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {data.skills.map((category, index) => (
            <SkillCategory key={category.category} category={category} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default SkillsSection