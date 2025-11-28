"use client";

import React from "react";
import { motion } from "framer-motion";

const plans = [
  { name: "Starter", price: "₹0", perks: ["Up to 3 projects", "Community support"] },
  { name: "Professional", price: "₹999", perks: ["Unlimited projects", "Priority support", "Team seats"] },
  { name: "Enterprise", price: "Custom", perks: ["SAML SSO", "Dedicated support", "Account manager"] },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-white">Simple, Transparent Pricing</h2>
        <p className="mt-3 text-white/80 max-w-2xl mx-auto">Choose the plan that fits your needs. No hidden charges.</p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              viewport={{ once: true }}
              className={`p-8 rounded-2xl border border-white/8 bg-white/4 text-left ${p.name === "Professional" ? "ring-2 ring-cyan-400/30 shadow-lg" : ""}`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">{p.name}</h3>
                <p className="text-2xl font-bold text-white">{p.price}</p>
              </div>
              <p className="mt-4 text-white/80">{p.perks.join(" • ")}</p>
              <button className="mt-6 w-full rounded-lg bg-cyan-400/20 px-4 py-2 text-white font-medium hover:bg-cyan-400/30 transition">
                {p.name === "Enterprise" ? "Contact Sales" : "Choose Plan"}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
