"use client";

import { Github, Twitter, Linkedin, Youtube } from "lucide-react";
import { motion } from "framer-motion";

const footerLinks = {
  Product: ["Features", "Pricing", "API Docs", "Integrations", "Changelog"],
  Company: ["About", "Blog", "Careers", "Press", "Contact"],
  Resources: ["Documentation", "Help Center", "Community", "Tutorials", "Status"],
  Legal: ["Privacy", "Terms", "Security", "Compliance"],
};

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10">
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-5" />

      <div className="container-custom px-6 py-12 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="relative w-10 h-10">
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan to-neon-pink rounded-lg" />
                  <div className="absolute inset-0.5 bg-dark-900 rounded-lg flex items-center justify-center">
                    <span className="font-display font-black text-neon-cyan text-xl">X</span>
                  </div>
                </div>
                <span className="font-display font-black text-neon-cyan text-2xl tracking-widest">
                  X<span className="text-neon-pink">FLOW</span>
                </span>
              </div>
              <p className="text-gray-500 text-sm font-body mb-6 max-w-xs">
                Building the future of AI-powered automation. One quantum leap at a time.
              </p>

              {/* Social Links */}
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className="w-10 h-10 glass rounded-none flex items-center justify-center text-gray-400 hover:text-neon-cyan transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <h3 className="font-display font-bold text-sm tracking-wider uppercase mb-4 text-neon-cyan">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white text-sm font-body transition-colors inline-block hover:translate-x-1 duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-none mb-16 neon-border max-w-5xl mx-auto"
          >
            <div className="flex flex-wrap justify-center items-center max-w-2xl gap-4 mx-auto">
              <h3 className="font-display font-bold text-2xl mb-2">
                STAY IN THE <span className="gradient-text">LOOP</span>
              </h3>
              <p className="text-gray-400 text-sm mb-4 font-body">
                Get the latest updates on AI technology and product releases.
              </p>
              <div className="flex flex-col  md:flex-row w-full gap-4">
                <input
                  type="text"
                  placeholder="Enter your email"
                  className="flex-1 bg-dark-800 border h-12 border-white/10 px-4 py-3 rounded-none font-body text-sm focus:outline-none focus:border-neon-cyan transition-colors"
                />
                <button className="btn-primary flex flex-1 justify-center items-center h-12 rounded-none whitespace-nowrap">
                  SUBSCRIBE
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <div className="text-gray-500 text-sm font-body">
            © {new Date().getFullYear()} XFLOW. All rights reserved.
          </div>

          <div className="flex gap-6 text-sm font-body">
            <a href="#" className="text-gray-500 hover:text-neon-cyan transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-neon-cyan transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-500 hover:text-neon-cyan transition-colors">
              Cookie Settings
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Bottom Line */}
      <div className="h-1 bg-gradient-to-r from-neon-cyan via-neon-pink to-neon-yellow" />
    </footer>
  );
}
