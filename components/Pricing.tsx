"use client";

import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";

const plans = [
  {
    name: "STARTER",
    price: "49",
    description: "Perfect for individuals and small teams",
    features: ["10 AI Models", "100K Requests/mo", "Basic Analytics", "Community Support", "API Access"],
    popular: false,
  },
  {
    name: "PRO",
    price: "149",
    description: "For growing businesses and teams",
    features: [
      "Unlimited AI Models",
      "1M Requests/mo",
      "Advanced Analytics",
      "Priority Support",
      "Full API Access",
      "Custom Training",
      "Team Collaboration",
    ],
    popular: true,
  },
  {
    name: "ENTERPRISE",
    price: "Custom",
    description: "For large-scale operations",
    features: [
      "Unlimited Everything",
      "Dedicated Infrastructure",
      "White-Label Solution",
      "24/7 Phone Support",
      "Custom Integration",
      "SLA Guarantee",
      "On-Premise Option",
    ],
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(0, 255, 245, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255, 16, 240, 0.1) 0%, transparent 50%)",
            backgroundSize: "200% 200%",
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="font-display text-sm tracking-[0.3em] uppercase text-neon-pink mb-4 block">
            PRICING PLANS
          </span>
          <h2 className="text-4xl md:text-7xl font-display font-black mb-6">
            CHOOSE YOUR
            <br />
            <span className="gradient-text">POWER LEVEL</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-body">
            Scale as you grow. No hidden fees. Cancel anytime.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -10 }}
              className={`relative group ${plan.popular ? "md:-mt-4 md:mb-4" : ""}`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                  <div className="glass neon-border px-6 py-2 rounded-full">
                    <span className="font-display text-xs tracking-wider text-neon-yellow flex items-center">
                      <Zap className="w-4 h-4 mr-2" />
                      MOST POPULAR
                    </span>
                  </div>
                </div>
              )}

              <div
                className={`glass h-full p-8 rounded-none relative overflow-hidden ${
                  plan.popular ? "neon-border" : ""
                }`}
              >
                {/* Background Glow */}
                {plan.popular && <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-neon-pink/5" />}

                <div className="relative z-10">
                  {/* Plan Name */}
                  <div className="mb-8">
                    <h3 className="font-display text-2xl font-black tracking-wider mb-2">{plan.name}</h3>
                    <p className="text-gray-500 text-sm font-body">{plan.description}</p>
                  </div>

                  {/* Price */}
                  <div className="mb-8">
                    {plan.price !== "Custom" ? (
                      <div className="flex items-baseline">
                        <span className="text-3xl font-display font-black gradient-text">${plan.price}</span>
                        <span className="text-gray-500 ml-2 font-body">/month</span>
                      </div>
                    ) : (
                      <div className="text-3xl font-display font-black gradient-text">{plan.price}</div>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check
                          className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 ${
                            plan.popular ? "text-neon-cyan" : "text-neon-green"
                          }`}
                        />
                        <span className="text-gray-300 text-sm font-body">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button
                    className={`w-full py-4 p-0 font-display font-bold text-sm tracking-wider uppercase transition-all ${
                      plan.popular ? "btn-primary rounded-none" : "btn-secondary rounded-none"
                    }`}
                  >
                    {plan.price === "Custom" ? "CONTACT SALES" : "GET STARTED"}
                  </button>
                </div>

                {/* Corner Accents */}
                <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-white/10" />
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-white/10" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-gray-500 font-body text-sm">
            All plans include 14-day free trial • No credit card required • Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
}
