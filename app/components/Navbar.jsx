"use client";

import React from "react";
import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-4 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="backdrop-blur-md bg-white/30 border border-white/10 rounded-2xl px-4 py-3 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-white/40 to-white/10 flex items-center justify-center text-xl font-bold text-white/90 backdrop-blur-sm">
              U
            </div>
            <div className="text-sm font-semibold text-white/95">UltraPremium</div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <a className="text-sm text-white/90 hover:underline" href="#features">Features</a>
            <a className="text-sm text-white/90 hover:underline" href="#pricing">Pricing</a>
            <a className="text-sm text-white/90 hover:underline" href="#testimonials">Testimonials</a>
            <button className="ml-2 rounded-lg bg-white/8 px-4 py-2 text-sm font-medium text-white/95 hover:bg-white/12">Sign In</button>
          </div>

          <div className="md:hidden">
            <button className="p-2 rounded-lg bg-white/8 text-white/95">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
