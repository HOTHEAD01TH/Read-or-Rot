"use client"

import { motion } from "framer-motion"
import { Upload, Brain, Video, Download } from "lucide-react"

const steps = [
  {
    icon: Upload,
    title: "Upload Your PDF",
    description: "Drag and drop any PDF document - research papers, textbooks, reports, anything!",
  },
  {
    icon: Brain,
    title: "AI Processes Content",
    description: "Our AI reads, understands, and extracts the key information from your document.",
  },
  {
    icon: Video,
    title: "Brainrot Magic Happens",
    description: "Watch as your boring content transforms into engaging, meme-worthy brainrot videos.",
  },
  {
    icon: Download,
    title: "Download & Share",
    description: "Get your viral-ready videos and share them everywhere. Learning has never been this addictive!",
  },
]

export default function HowItWorks() {
  return (
    <section className="py-20 px-6 bg-white/[0.02]">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            How It{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Works</span>
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            From PDF to brainrot in 4 simple steps. It's so easy, even your attention span can handle it.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center relative"
            >
              <div className="bg-purple-600/20 border border-purple-500/30 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <step.icon className="w-10 h-10 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-gray-400">{step.description}</p>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full">
                  <div className="w-full h-0.5 bg-gradient-to-r from-purple-500 to-transparent"></div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
