"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Play, Eye } from "lucide-react"

const examples = [
  {
    title: "Quantum Physics Paper → TikTok Gold",
    description:
      "Turned a 50-page quantum mechanics research paper into a viral brainrot video with subway surfers gameplay.",
    thumbnail: "/quantum-brainrot-thumbnail.png",
    views: "2.3M",
    category: "Science",
  },
  {
    title: "Shakespeare → Gen Z Translation",
    description: "Made Romeo and Juliet actually watchable with modern slang and minecraft parkour background.",
    thumbnail: "/shakespeare-brainrot-thumbnail.png",
    views: "1.8M",
    category: "Literature",
  },
  {
    title: "Tax Code → Actually Interesting",
    description: "Yes, we made tax law entertaining. Features Among Us gameplay and dramatic sound effects.",
    thumbnail: "/tax-code-brainrot-thumbnail.png",
    views: "956K",
    category: "Legal",
  },
]

export default function Examples() {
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
            See the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Magic</span>
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Real PDFs transformed into viral brainrot content. These actually got millions of views.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {examples.map((example, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-all group"
            >
              <div className="relative">
                <img
                  src={example.thumbnail || "/placeholder.svg"}
                  alt={example.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
                    <Play className="mr-2 h-5 w-5" />
                    Watch Now
                  </Button>
                </div>
                <div className="absolute top-4 left-4 bg-purple-600 text-white px-2 py-1 rounded text-sm">
                  {example.category}
                </div>
                <div className="absolute bottom-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm flex items-center">
                  <Eye className="w-4 h-4 mr-1" />
                  {example.views}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-3">{example.title}</h3>
                <p className="text-gray-400">{example.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
