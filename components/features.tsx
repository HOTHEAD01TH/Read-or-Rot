"use client"

import { motion } from "framer-motion"
import { Brain, Video, Zap, Sparkles, FileText, Share2 } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI-Powered Brainrot",
    description:
      "Our advanced AI understands your PDF content and transforms it into addictive, meme-worthy videos that stick in your brain.",
  },
  {
    icon: Video,
    title: "Instant Video Generation",
    description: "Upload a PDF and get a fully produced brainrot video in minutes. No editing skills required.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Process documents of any size in seconds. From research papers to textbooks, we handle it all.",
  },
  {
    icon: Sparkles,
    title: "Viral-Ready Content",
    description: "Every video is optimized for maximum engagement with trending formats, sounds, and visual effects.",
  },
  {
    icon: FileText,
    title: "Any PDF Format",
    description: "Works with research papers, textbooks, reports, manuals - if it's a PDF, we can rot it.",
  },
  {
    icon: Share2,
    title: "Easy Sharing",
    description: "Download your brainrot videos or share them directly to social media platforms.",
  },
]

export default function Features() {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Why Choose{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              Read or Rot
            </span>
            ?
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Transform boring documents into engaging content that actually makes learning fun and memorable.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all"
            >
              <feature.icon className="w-12 h-12 text-purple-500 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
