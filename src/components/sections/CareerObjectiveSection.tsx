import { Card, CardContent } from '@/components/ui/Card'
import { ArrowRight, Target, Clock, Code } from 'lucide-react'
import { motion } from 'framer-motion'
import { usePortfolioData } from '@/lib/portfolioData.tsx'

const CareerObjectiveSection = () => {
  const { data } = usePortfolioData()

  return (
    <section className="relative py-24 bg-gradient-to-b from-dark-900 to-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium mb-4"
          >
            Future Goals
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white"
          >
            Career Objective
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Decorative Elements */}
          <div className="absolute -top-4 -left-4 w-20 h-20 border-t-2 border-l-2 border-primary-500/30 rounded-tl-2xl" />
          <div className="absolute -bottom-4 -right-4 w-20 h-20 border-b-2 border-r-2 border-primary-500/30 rounded-br-2xl" />

          <Card glass>
            <CardContent className="p-10 md:p-12">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 border border-primary-500/30 flex items-center justify-center flex-shrink-0">
                  <Target className="w-8 h-8 text-primary-400" />
                </div>
                <div>
                  <p className="text-xl md:text-2xl text-white leading-relaxed">
                    {data.careerObjective}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Points */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {[
              { icon: ArrowRight, label: 'Software Developer' },
              { icon: Code, label: 'AI Engineer' },
              { icon: Clock, label: 'Continuous Learning' },
              { icon: Target, label: 'Meaningful Impact' },
            ].map((point, index) => (
              <div
                key={index}
                className="flex items-center gap-2 text-gray-400 text-sm"
              >
                <point.icon className="w-4 h-4 text-primary-400" />
                <span>{point.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default CareerObjectiveSection