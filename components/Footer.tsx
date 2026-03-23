"use client";

import { motion } from "framer-motion";

const links = {
  Product: [
    { label: "Capabilities", href: "#capabilities" },
    { label: "Architecture", href: "#architecture" },
    { label: "Memory Types", href: "#memory-types" },
    { label: "API & SDK", href: "#api" },
  ],
  AgentCore: [
    { label: "Suite Overview", href: "https://islanddev.crew/agentcore" },
    { label: "Context Engine", href: "#" },
    { label: "Agent Router", href: "https://islanddev.crew/agentcore" },
    { label: "Signal Bus", href: "https://islanddev.crew/agentcore" },
  ],
  Company: [
    { label: "Island Dev Crew", href: "https://islanddev.crew" },
    { label: "About IDC", href: "https://islanddev.crew/about" },
    { label: "Research", href: "https://islanddev.crew/research" },
    { label: "Contact", href: "https://islanddev.crew/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-cyan-500/10 pt-16 pb-8">
      <div className="absolute inset-0 neural-grid opacity-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <circle cx="9" cy="9" r="3" fill="#06b6d4" opacity="0.9" />
                  <circle cx="9" cy="9" r="7" stroke="#06b6d4" strokeWidth="0.8" opacity="0.4" />
                  <line x1="9" y1="2" x2="9" y2="16" stroke="#06b6d4" strokeWidth="0.5" opacity="0.3" />
                  <line x1="2" y1="9" x2="16" y2="9" stroke="#06b6d4" strokeWidth="0.5" opacity="0.3" />
                </svg>
              </div>
              <div>
                <div className="text-white font-semibold text-sm">Context Engine</div>
                <div className="text-cyan-500/60 text-[10px] font-mono">AgentCore Suite</div>
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-4">
              The persistent memory backbone for next-generation autonomous agents. Built by Island Development Crew LLC.
            </p>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-xs font-mono text-cyan-600">Beta · v1.0.0</span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <div className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-4">
                {group}
              </div>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-slate-400 hover:text-cyan-400 transition-colors duration-150"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-600 font-mono">
            © 2025 Island Development Crew LLC. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            {["Privacy", "Terms", "Security"].map((item) => (
              <a
                key={item}
                href="https://islanddev.crew"
                className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          <div className="text-xs font-mono text-slate-700">
            AgentCore Infrastructure · IDC
          </div>
        </div>
      </div>
    </footer>
  );
}
