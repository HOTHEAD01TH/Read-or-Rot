"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Check, Zap, Crown, Rocket } from "lucide-react"

const plans = [
  {
    name: "Casual Rotter",
    price: "Free",
    description: "Perfect for trying out the brainrot magic",
    icon: Zap,
    features: [
      "5 PDFs per month",
      "Basic brainrot templates",
      "720p video quality",
      "Watermarked videos",
      "Community support",
    ],
    cta: "Start Rotting",
    popular: false,
  },
  {
    name: "Brainrot Pro",
    price: "$19",
    period: "/month",
    description: "For serious content creators and students",
    icon: Crown,
    features: [
      "Unlimited PDFs",
      "Premium brainrot templates",
      "1080p video quality",
      "No watermarks",
      "Priority processing",
      "Custom backgrounds",
      "Priority support",
    ],
    cta: "Go Pro",
    popular: true,
  },
  {
    name: "Viral Machine",
    price: "$49",
    period: "/month",
    description: "For teams and viral content factories",
    icon: Rocket,
    features: [
      "Everything in Pro",
      "4K video quality",
      "Team collaboration",
      "API access",
      "Custom branding",
      "Advanced analytics",
      "Dedicated support",
      "Early access to features",
    ],
    cta: "Go Viral",
    popular: false,
  },
]

export default function Pricing() {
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
            Choose Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              Rot Level
            </span>
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            From casual PDF rotting to viral content creation. Pick the plan that matches your brainrot ambitions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-white/5 backdrop-blur-sm border rounded-xl p-8 hover:bg-white/10 transition-all ${
                plan.popular ? "border-purple-500 scale-105" : "border-white/10"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <plan.icon className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  {plan.period && <span className="text-gray-400 ml-1">{plan.period}</span>}
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 text-purple-500 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  plan.popular ? "bg-purple-600 hover:bg-purple-700" : "bg-white/10 hover:bg-white/20 text-white"
                }`}
                size="lg"
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
