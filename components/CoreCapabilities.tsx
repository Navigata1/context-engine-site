"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const capabilities = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="3" width="22" height="22" rx="4" stroke="#06b6d4" strokeWidth="1.5" opacity="0.4" />
        <rect x="7" y="7" width="14" height="14" rx="2" fill="rgba(6,182,212,0.15)" stroke="#06b6d4" strokeWidth="1" />
        <line x1="14" y1="3" x2="14" y2="25" stroke="#06b6d4" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.4" />
        <circle cx="14" cy="14" r="3" fill="#06b6d4" />
      </svg>
    ),
    title: "Cross-Session Persistence",
    subtitle: "Agents that wake up knowing",
    description:
      "Every conversation, decision, and learned behavior is encoded, compressed, and persisted across agent sessions. Your agents don't start from zero — they start from where they left off, with full context integrity.",
    tags: ["Session State", "Context Encoding", "State Recovery"],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="7" cy="14" r="4" stroke="#06b6d4" strokeWidth="1.5" />
        <circle cx="21" cy="14" r="4" stroke="#67e8f9" strokeWidth="1.5" />
        <circle cx="14" cy="7" r="4" stroke="#bae6fd" strokeWidth="1.5" />
        <line x1="11" y1="14" x2="17" y2="14" stroke="#06b6d4" strokeWidth="1" />
        <line x1="10" y1="10" x2="17" y2="14" stroke="#06b6d4" strokeWidth="0.8" opacity="0.6" />
        <line x1="10" y1="10" x2="7" y2="14" stroke="#06b6d4" strokeWidth="0.8" opacity="0.6" />
      </svg>
    ),
    title: "Cross-Platform Continuity",
    subtitle: "One identity, every environment",
    description:
      "Deploy the same agent across cloud, edge, mobile, or embedded systems. Context Engine maintains a unified memory layer that travels with your agents — platform-agnostic, environment-aware, always coherent.",
    tags: ["Universal Memory", "Platform Bridge", "Edge Support"],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 20L14 6L24 20" stroke="#06b6d4" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
        <path d="M8 20L14 10L20 20" fill="rgba(6,182,212,0.15)" stroke="#67e8f9" strokeWidth="0.8" strokeLinejoin="round" />
        <circle cx="14" cy="20" r="2" fill="#06b6d4" />
      </svg>
    ),
    title: "Adaptive Memory Weighting",
    subtitle: "Memory that prioritizes what matters",
    description:
      "Not all memories are equal. Context Engine applies intelligent weighting algorithms — recency, relevance, and frequency signals — to surface the right context at the right moment, without overwhelming the agent's active window.",
    tags: ["Relevance Scoring", "Decay Functions", "Priority Queues"],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="18" width="22" height="7" rx="2" fill="rgba(6,182,212,0.1)" stroke="#06b6d4" strokeWidth="1" opacity="0.5" />
        <rect x="3" y="10" width="22" height="6" rx="2" fill="rgba(6,182,212,0.15)" stroke="#06b6d4" strokeWidth="1" opacity="0.7" />
        <rect x="3" y="3" width="22" height="5" rx="2" fill="rgba(6,182,212,0.25)" stroke="#06b6d4" strokeWidth="1.2" />
        <line x1="7" y1="5.5" x2="18" y2="5.5" stroke="#06b6d4" strokeWidth="1" strokeLinecap="round" />
        <line x1="7" y1="13" x2="15" y2="13" stroke="#06b6d4" strokeWidth="0.8" strokeLinecap="round" opacity="0.7" />
        <line x1="7" y1="21.5" x2="12" y2="21.5" stroke="#06b6d4" strokeWidth="0.8" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
    title: "Tiered Memory Architecture",
    subtitle: "Hot, warm, and cold memory lanes",
    description:
      "Active working memory, intermediate episodic storage, and deep semantic archives — all managed automatically. Context Engine intelligently promotes and demotes memories based on access patterns and agent behavior signals.",
    tags: ["Hot Cache", "Episodic Store", "Semantic Archive"],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4L4 9V19L14 24L24 19V9L14 4Z" stroke="#06b6d4" strokeWidth="1.2" fill="rgba(6,182,212,0.08)" />
        <path d="M14 4L14 14L24 9" stroke="#67e8f9" strokeWidth="0.8" opacity="0.5" />
        <circle cx="14" cy="14" r="3.5" fill="rgba(6,182,212,0.3)" stroke="#06b6d4" strokeWidth="1" />
      </svg>
    ),
    title: "Vector-Native Storage",
    subtitle: "Semantic retrieval at scale",
    description:
      "Under the hood, every memory is encoded as high-dimensional vectors. Retrieval happens through semantic similarity — agents recall not just exact facts, but conceptually related context, enabling truly intelligent recall.",
    tags: ["Embedding Storage", "ANN Search", "Semantic Retrieval"],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="#06b6d4" strokeWidth="1" fill="none" opacity="0.3" />
        <circle cx="14" cy="14" r="6" stroke="#06b6d4" strokeWidth="1.2" fill="rgba(6,182,212,0.1)" />
        <path d="M14 8V14L18 17" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="6" r="3" fill="rgba(6,182,212,0.2)" stroke="#67e8f9" strokeWidth="1" />
        <line x1="22" y1="8" x2="19" y2="11" stroke="#67e8f9" strokeWidth="0.8" opacity="0.5" />
      </svg>
    ),
    title: "Real-Time Sync & Replication",
    subtitle: "Memory at the speed of thought",
    description:
      "Memory writes propagate in sub-5ms across your agent fleet. Multi-region replication ensures that whether your agents are running in us-east or ap-southeast, they share a coherent, consistent view of the world.",
    tags: ["Sub-5ms Writes", "Multi-Region", "CRDT Sync"],
  },
];

export default function CoreCapabilities() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="capabilities" className="section-padding relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-2/3 bg-gradient-to-b from-transparent via-cyan-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-cyan-500/20 text-xs font-mono text-cyan-500 mb-4">
            Core Capabilities
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            The Memory Layer
            <br />
            <span className="gradient-text">Your Agents Deserve</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Category-defining infrastructure designed for the next generation of
            autonomous systems. Not bolt-on — built from the ground up for agent
            workloads.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group glass rounded-2xl p-6 hover:border-cyan-500/40 hover:bg-white/[0.06] transition-all duration-300"
            >
              <div className="mb-4 p-3 inline-flex rounded-xl bg-cyan-500/10 border border-cyan-500/20 group-hover:border-cyan-500/40 transition-colors">
                {cap.icon}
              </div>
              <div className="text-xs font-mono text-cyan-500 mb-1">
                {cap.subtitle}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{cap.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                {cap.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {cap.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-mono text-cyan-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
