"use client";

import { motion } from "framer-motion";
import { Sparkles, Zap, Shield } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" id="home">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Glowing Orbs */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-neon-cyan/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -100, 0],
          y: [0, 100, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-neon-pink/20 rounded-full blur-3xl"
      />

      <div className="container-custom section-padding relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 glass px-6 py-3 rounded-full my-10 neon-border"
          >
            <Sparkles className="w-5 h-5 text-neon-yellow" />
            <span className="font-display text-sm tracking-wider uppercase">AI-POWERED PLATFORM</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl  font-display font-black leading-none mt-8 mb-10"
          >
            THE FUTURE
            <br />
            <span className="gradient-text glow-text">IS NOW</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-body"
          >
            Revolutionary AI platform that transforms complex workflows into
            <span className="text-neon-cyan"> seamless experiences</span>. Welcome to the next generation of
            intelligence.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            <button className="btn-primary rounded-none w-full sm:w-auto group relative overflow-hidden">
              <span className="relative z-10">START FREE TRIAL</span>
              <Zap className="w-5 h-5 inline-block ml-2 relative z-10" />
            </button>
            <button className="btn-secondary rounded-none w-full sm:w-auto">WATCH DEMO</button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-wrap justify-center gap-8 text-sm font-display tracking-wider"
          >
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-neon-green" />
              <span className="text-gray-400">SOC 2 CERTIFIED</span>
            </div>
            <div className="text-gray-600">•</div>
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-neon-yellow" />
              <span className="text-gray-400">99.99% UPTIME</span>
            </div>
            <div className="text-gray-600">•</div>
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-neon-pink" />
              <span className="text-gray-400">50K+ USERS</span>
            </div>
          </motion.div>

          {/* Floating Cards - Visual Element */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-20 relative h-96"
          >
            <div className="absolute inset-0 flex items-center justify-center perspective-1000">
              {/* Card 1 */}
              <motion.div
                animate={{
                  rotateY: [0, 10, 0],
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute glass neon-border p-8 rounded-none w-72 transform-3d"
                style={{ transform: "translateX(-200px) rotateY(-15deg)" }}
              >
                <div className="w-12 h-12 bg-neon-cyan/20 rounded-full flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-neon-cyan" />
                </div>
                <h3 className="font-display text-xl mb-2">LIGHTNING FAST</h3>
                <p className="text-gray-500 text-sm">Process millions of requests per second</p>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                animate={{
                  rotateY: [0, -10, 0],
                  y: [0, 20, 0],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute glass neon-border p-8 rounded-none w-72 transform-3d"
                style={{ transform: "translateX(200px) rotateY(15deg)" }}
              >
                <div className="w-12 h-12 bg-neon-pink/20 rounded-full flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-neon-pink" />
                </div>
                <h3 className="font-display text-xl mb-2">ULTRA SECURE</h3>
                <p className="text-gray-500 text-sm">Military-grade encryption standard</p>
              </motion.div>

              {/* Center Card */}
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative glass neon-border p-8 rounded-none w-80 z-10"
              >
                <div className="w-12 h-12 bg-neon-yellow/20 rounded-full flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-neon-yellow" />
                </div>
                <h3 className="font-display text-xl mb-2">AI POWERED</h3>
                <p className="text-gray-500 text-sm">Advanced machine learning algorithms</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scan Line Effect */}
      {/* <motion.div
        animate={{
          y: ["-100%", "100%"],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-20"
      /> */}
    </section>
  );
}
