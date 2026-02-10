"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <section className="section-padding relative overflow-hidden" id="demo">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-0 right-0 w-96 h-96 bg-neon-cyan/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-neon-pink/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass neon-border p-8 md:p-20 rounded-none text-center max-w-5xl mx-auto relative overflow-hidden"
        >
          {/* Scan Lines */}
          <div className="absolute inset-0 opacity-10">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="h-px bg-white/20" style={{ marginTop: `${i * 5}%` }} />
            ))}
          </div>

          <div className="relative z-10">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 glass px-5 py-3 rounded-full mb-8"
            >
              <Sparkles className="w-5 h-5 text-neon-yellow animate-pulse" />
              <span className="font-display text-sm tracking-wider uppercase">LIMITED TIME OFFER</span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-3xl md:text-7xl font-display font-black mb-6 leading-tight"
            >
              READY TO GO
              <br />
              <span className="gradient-text glow-text"> QUANTUM?</span>
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto font-body"
            >
              Join thousands of innovators building the future.
              <span className="text-neon-cyan"> Start your free trial</span> today.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8"
            >
              <button className="btn-primary h-12 flex flex-1 items-center justify-center rounded-none w-full sm:w-auto group">
                FREE TRIAL
                <ArrowRight className="w-5 h-5 ml-2  group-hover:translate-x-2 transition-transform" />
              </button>
              <button className="btn-secondary rounded-none flex flex-1 h-12 w-full items-center justify-center sm:w-auto">
                BOOK A DEMO
              </button>
            </motion.div>

            {/* Trust Elements */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap justify-center gap-6 text-sm font-display tracking-wider text-gray-500"
            >
              <div>✓ NO CREDIT CARD</div>
              <div>✓ 14-DAY TRIAL</div>
              <div>✓ CANCEL ANYTIME</div>
            </motion.div>
          </div>

          {/* Decorative Corners */}
          <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-neon-cyan/30" />
          <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-neon-pink/30" />
          <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-neon-yellow/30" />
          <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-neon-green/30" />
        </motion.div>
      </div>
    </section>
  );
}
