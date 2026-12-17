import { Card, CardContent } from '@/components/ui/Card'
import { Brain, Code, Terminal, Globe, Database, Network } from 'lucide-react'
import { motion } from 'framer-motion'
import { usePortfolioData } from '@/lib/portfolioData.tsx'

const iconMap: Record<string, typeof Brain> = {
  'Artificial Intelligence and Machine Learning': Brain,
  'Software Development': Code,
  'Python Programming': Terminal,
  'Web Application Development': Globe,
  'Data Structures and Algorithms': Database,
  'Generative AI and Large Language Models': Network,
}

const colorMap: Record<string, { color: string; bgColor: string }> = {
  'Artificial Intelligence and Machine Learning': { color: 'text-purple-400', bgColor: 'bg-purple-500/10' },
  'Software Development': { color: 'text-blue-400', bgColor: 'bg-blue-500/10' },
  'Python Programming': { color: 'text-green-400', bgColor: 'bg-green-500/10' },
  'Web Application Development': { color: 'text-teal-400', bgColor: 'bg-teal-500/10' },
  'Data Structures and Algorithms': { color: 'text-yellow-400', bgColor: 'bg-yellow-500/10' },
  'Generative AI and Large Language Models': { color: 'text-pink-400', bgColor: 'bg-pink-500/10' },
}

const AreasOfInterestSection = () => {
  const { data } = usePortfolioData()

  return (
    <section className="relative py-24 bg-gradient-to-b from-black to-dark-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-500/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium mb-4"
          >
            What I Love
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white"
          >
            Areas of Interest
          </motion.h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            My academic and professional interests that drive my learning journey.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {data.areasOfInterest.map((area, index) => {
            const Icon = iconMap[area] || Brain
            const colors = colorMap[area] || { color: 'text-blue-400', bgColor: 'bg-blue-500/10' }

            return (
              <motion.div
                key={area}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <Card
                  glass
                  className="group-hover:border-primary-500/30 hover:border-primary-500/20 transition-all duration-300"
                >
                  <CardContent className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl ${colors.bgColor} flex items-center justify-center flex-shrink-0 ${colors.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <p className="text-white font-medium text-sm leading-relaxed">
                      {area}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default AreasOfInterestSection