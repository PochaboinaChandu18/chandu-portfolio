import { Card, CardContent } from '@/components/ui/Card'
import { GraduationCap, Code, Brain, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import { usePortfolioData } from '@/lib/portfolioData.tsx'

const AboutSection = () => {
  const { data } = usePortfolioData()

  return (
    <section id="about" className="relative py-24 bg-gradient-to-b from-dark-900 to-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium mb-4"
          >
            Get to Know Me
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white"
          >
            About Me
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <Card glass>
            <CardContent className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I am a Computer Science and Engineering student pursuing my B.Tech at <strong className="text-white">{data.education.institution}</strong>.
              </p>

              <p className="text-lg text-gray-300 leading-relaxed">
                I have a strong interest in <strong className="text-primary-400">programming</strong>, <strong className="text-purple-400">software development</strong>, <strong className="text-blue-400">Artificial Intelligence</strong> and <strong className="text-teal-400">Machine Learning</strong>. I enjoy developing practical applications, exploring new technologies and applying my technical knowledge to real-world problems.
              </p>

              <p className="text-lg text-gray-300 leading-relaxed">
                I am continuously improving my <strong className="text-white">programming</strong>, <strong className="text-white">problem-solving</strong> and <strong className="text-white">development skills</strong> through academic projects, certifications and hands-on learning.
              </p>
            </CardContent>
          </Card>

          {/* Skills Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {[
              { icon: GraduationCap, label: 'Education', color: 'text-purple-400' },
              { icon: Code, label: 'Coding', color: 'text-blue-400' },
              { icon: Brain, label: 'AI/ML', color: 'text-green-400' },
              { icon: Zap, label: 'Fast Learner', color: 'text-yellow-400' },
            ].map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center text-center hover:bg-white/10 hover:border-white/20 transition-all"
              >
                <skill.icon className={`w-8 h-8 ${skill.color} mb-2`} />
                <span className="text-sm text-gray-300">{skill.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection