"use client";

import { motion } from "framer-motion";
import { Brain, Zap, Lock, Database, Cpu, Globe } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "NEURAL PROCESSING",
    description: "Advanced neural networks that learn and adapt to your workflow patterns in real-time",
    color: "neon-cyan",
  },
  {
    icon: Zap,
    title: "INSTANT EXECUTION",
    description: "Zero-latency processing with our distributed quantum-ready infrastructure",
    color: "neon-yellow",
  },
  {
    icon: Lock,
    title: "QUANTUM ENCRYPTION",
    description: "Future-proof security using next-generation cryptographic protocols",
    color: "neon-pink",
  },
  {
    icon: Database,
    title: "INFINITE SCALE",
    description: "Automatically scale from prototype to production without any configuration",
    color: "neon-green",
  },
  {
    icon: Cpu,
    title: "EDGE COMPUTING",
    description: "Deploy your AI models closer to users for unprecedented performance",
    color: "neon-cyan",
  },
  {
    icon: Globe,
    title: "GLOBAL MESH",
    description: "Distributed worldwide network ensures 99.99% uptime across all regions",
    color: "neon-pink",
  },
];

export default function Features() {
  return (
    <section id="features" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="font-display text-sm tracking-[0.3em] uppercase text-neon-cyan mb-4 block">
            CORE CAPABILITIES
          </span>
          <h2 className="text-3xl md:text-7xl font-display font-black mb-6">
            ADVANCED
            <br />
            <span className="gradient-text">TECHNOLOGY</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-body">
            Built on cutting-edge infrastructure designed for the next decade of innovation
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="group relative glass p-8 rounded-none overflow-hidden"
            >
              {/* Hover Gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br from-${feature.color}/0 to-${feature.color}/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Icon */}
              <div className="relative z-10 mb-6">
                <div className={`w-16 h-16 bg-${feature.color}/10 flex items-center justify-center relative`}>
                  <feature.icon className={`w-8 h-8 text-${feature.color}`} />
                  <div
                    className={`absolute inset-0 bg-${feature.color}/20 blur-xl group-hover:blur-2xl transition-all duration-500`}
                  />
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="font-display text-xl font-bold tracking-wider mb-3 group-hover:text-neon-cyan transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed font-body">{feature.description}</p>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-white/10 group-hover:border-neon-cyan/50 transition-colors" />
              <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-white/10 group-hover:border-neon-cyan/50 transition-colors" />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <button className="btn-primary rounded-none">EXPLORE ALL FEATURES</button>
        </motion.div>
      </div>
    </section>
  );
}
