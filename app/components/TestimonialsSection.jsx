"use client";

import React from "react";
import { motion } from "framer-motion";

const quotes = [
  { name: "Rahul S.", role: "UI Designer", text: "A complete game-changer. My workflow is twice as fast now!" },
  { name: "Meera K.", role: "Frontend Developer", text: "Premium UI quality. This is how modern websites should be built." },
  { name: "Arjun V.", role: "Product Engineer", text: "The Vercel v0 integration makes development insanely fast. Love it!" },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-white">Loved by Professionals</h2>
        <p className="mt-3 text-white/80 max-w-2xl mx-auto">Hear what industry experts say about our premium platform.</p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {quotes.map((q, i) => (
            <motion.div
              key={q.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl border border-white/8 bg-white/4 text-left"
            >
              <p className="text-white/90 italic">“{q.text}”</p>
              <h4 className="mt-4 font-semibold text-white">{q.name}</h4>
              <p className="text-sm text-white/70">{q.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
