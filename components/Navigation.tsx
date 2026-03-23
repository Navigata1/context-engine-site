"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 40));
    return unsub;
  }, [scrollY]);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass border-b border-cyan-500/10 py-3"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Left: Back to IDC */}
        <a
          href="https://islanddev.crew"
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors duration-200 group"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="group-hover:-translate-x-1 transition-transform duration-200"
          >
            <path
              d="M10 3L5 8L10 13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-mono text-xs tracking-wider uppercase">
            Island Dev Crew
          </span>
        </a>

        {/* Center: Logo */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="3" fill="#06b6d4" opacity="0.9" />
                <circle
                  cx="9"
                  cy="9"
                  r="7"
                  stroke="#06b6d4"
                  strokeWidth="0.8"
                  opacity="0.4"
                />
                <line
                  x1="9"
                  y1="2"
                  x2="9"
                  y2="16"
                  stroke="#06b6d4"
                  strokeWidth="0.5"
                  opacity="0.3"
                />
                <line
                  x1="2"
                  y1="9"
                  x2="16"
                  y2="9"
                  stroke="#06b6d4"
                  strokeWidth="0.5"
                  opacity="0.3"
                />
              </svg>
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          </div>
          <div>
            <div className="text-white font-semibold text-sm leading-none">
              Context Engine
            </div>
            <div className="text-cyan-500/70 text-[10px] font-mono tracking-wider mt-0.5">
              AgentCore Suite
            </div>
          </div>
        </div>

        {/* Right: CTA */}
        <a
          href="#early-access"
          className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium hover:bg-cyan-500/20 hover:border-cyan-500/60 transition-all duration-200"
        >
          Request API Access
        </a>
      </div>
    </motion.nav>
  );
}
