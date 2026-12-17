import React from 'react'
import { AlertCircle, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

interface ComingSoonProps {
  message?: string
}

const ComingSoon: React.FC<ComingSoonProps> = ({ message = 'This feature is coming soon!' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative">
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0"
        >
          <Sparkles className="w-16 h-16 text-primary-400 opacity-20" />
        </motion.div>
        <AlertCircle className="w-16 h-16 text-yellow-400 relative z-10" />
      </div>
      <h3 className="mt-6 text-xl font-semibold text-white">Coming Soon</h3>
      <p className="mt-2 text-gray-400">{message}</p>
    </div>
  )
}

export default ComingSoon
