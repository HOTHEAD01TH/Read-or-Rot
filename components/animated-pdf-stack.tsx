"use client"

import { motion } from "framer-motion"
import { FileText } from "lucide-react"

export default function AnimatedPdfStack() {
  return (
    <div className="absolute top-32 right-220 z-20">
      {[0, 1, 2].map((index) => (
        <motion.div
          key={index}
          className="absolute bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4 w-24 h-32"
          style={{
            zIndex: 3 - index,
          }}
          animate={{
            x: index * 8,
            y: index * -8,
            rotate: index * 5,
          }}
          transition={{
            duration: 2,
            delay: index * 0.2,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        >
          <FileText className="w-6 h-6 text-purple-400" />
          <div className="mt-2 space-y-1">
            <div className="h-1 bg-white/30 rounded" />
            <div className="h-1 bg-white/20 rounded w-3/4" />
            <div className="h-1 bg-white/20 rounded w-1/2" />
          </div>
        </motion.div>
      ))}
    </div>
  )
}
