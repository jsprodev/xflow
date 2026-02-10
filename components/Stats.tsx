"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, Zap, Globe } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "50K+",
    label: "ACTIVE USERS",
    color: "neon-cyan",
  },
  {
    icon: Zap,
    value: "1B+",
    label: "API REQUESTS",
    color: "neon-yellow",
  },
  {
    icon: TrendingUp,
    value: "99%",
    label: "UPTIME SLA",
    color: "neon-pink",
  },
  {
    icon: Globe,
    value: "80+",
    label: "COUNTRIES",
    color: "neon-green",
  },
];

const testimonials = [
  {
    quote: "XFLOW AI transformed our entire workflow. The speed and accuracy are unmatched.",
    author: "Sara Den",
    role: "CTO @ AI Go",
    avatar: "SD",
  },
  {
    quote: "Best AI platform we've used. The integration was seamless and support is phenomenal.",
    author: "Mark John",
    role: "CEO @ MJS",
    avatar: "MJ",
  },
  {
    quote: "From prototype to production in days, not months. This is for sure the future of development.",
    author: "Jane Li",
    role: "CEO @ Delta",
    avatar: "JL",
  },
];

export default function Stats() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-10" />

      <div className="container-custom relative z-10">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-24">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="glass p-8 rounded-none text-center group relative overflow-hidden"
            >
              {/* Icon */}
              <div className="relative mb-4 flex items-center justify-center flex-wrap">
                <stat.icon className={`w-12 h-12 mx-auto text-${stat.color}`} />
                <div className={`absolute inset-0 bg-${stat.color}/20 blur-xl group-hover:blur-2xl transition-all`} />
              </div>

              {/* Value */}
              <div className={`text-2xl md:text-4xl font-display font-black mb-2 text-${stat.color} glow-text`}>
                {stat.value}
              </div>

              {/* Label */}
              <div className="text-xs flex w-full flex-wrap font-display tracking-[0.2em]  text-gray-500">
                <div className="min-w-0 flex-1">{stat.label}</div>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 left-0 w-2 h-2 bg-white/20" />
              <div className="absolute bottom-0 right-0 w-2 h-2 bg-white/20" />
            </motion.div>
          ))}
        </div>

        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-display text-sm tracking-[0.3em] uppercase text-neon-cyan mb-4 block">
            TESTIMONIALS
          </span>
          <h2 className="text-3xl md:text-6xl font-display font-black mb-6">
            LOVED BY
            <br />
            <span className="gradient-text">INNOVATORS</span>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-none relative group"
            >
              {/* Quote */}
              <div className="mb-6">
                <svg className="w-10 h-10 text-neon-cyan/30 mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-gray-300 font-body leading-relaxed">{testimonial.quote}</p>
              </div>

              {/* Author */}
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neon-cyan to-neon-pink flex items-center justify-center font-display font-black text-dark-900 mr-4">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-display font-bold text-sm">{testimonial.author}</div>
                  <div className="text-xs text-gray-500 font-body">{testimonial.role}</div>
                </div>
              </div>

              {/* Decorative Border */}
              <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-neon-cyan/20 group-hover:border-neon-cyan/50 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
