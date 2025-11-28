"use client";

import React from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative pt-28 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Glass container */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-white/6 border border-white/10 backdrop-blur-2xl p-10 md:p-16 shadow-2xl"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
              Elevate Your <span className="text-cyan-300">Digital Presence</span>
            </h1>
            <p className="mt-6 text-lg text-white/85 max-w-2xl mx-auto">
              A next-gen platform crafted for speed, precision, and premium user experience. Unlock the full potential of your brand with world-class UI excellence.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-6 py-3 rounded-xl bg-white/12 text-white font-semibold hover:bg-white/20 transition">
                Get Started
              </button>
              <button className="px-6 py-3 rounded-xl bg-white/5 text-white/95 border border-white/8 hover:bg-white/10 transition">
                Learn More
              </button>
            </div>

            <div className="mt-8 flex items-center justify-center gap-4 text-sm text-white/70">
              <span className="px-3 py-1 rounded-full bg-white/4 border border-white/6">Trusted by 1,000+ teams</span>
              <span>•</span>
              <span className="px-3 py-1 rounded-full bg-white/4 border border-white/6">99.99% uptime</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* subtle background orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-28 top-10 h-80 w-80 rounded-full bg-cyan-500/8 blur-3xl" />
        <div className="absolute -right-28 bottom-10 h-80 w-80 rounded-full bg-violet-500/6 blur-3xl" />
      </div>
    </section>
  );
}
