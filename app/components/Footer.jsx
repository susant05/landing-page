"use client";

import React from "react";

export default function Footer() {
  return (
    <footer className="py-10 mt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="rounded-2xl border border-white/8 bg-white/3 p-6 inline-block">
          <p className="text-sm text-white/80">© {new Date().getFullYear()} UltraPremium UI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
