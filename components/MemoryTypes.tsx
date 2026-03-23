"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const memoryTypes = [
  {
    id: "episodic",
    name: "Episodic Memory",
    tagline: "The story of what happened",
    color: "#06b6d4",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="12" stroke="#06b6d4" strokeWidth="1.5" fill="rgba(6,182,212,0.08)" />
        <path d="M16 8V16L21 20" stroke="#06b6d4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="16" r="2" fill="#06b6d4" />
      </svg>
    ),
    description:
      "Episodic memory captures the temporal narrative of an agent's experience — sequences of events, interactions, and outcomes, indexed by time and context. When an agent needs to recall 'what happened during session 47 with user X', episodic memory answers.",
    examples: [
      "Conversation histories",
      "Task execution logs",
      "Decision trails",
      "Interaction sequences",
    ],
    technical:
      "Stored as time-ordered event graphs with context embeddings. Supports temporal range queries, session boundary detection, and causal chain traversal.",
  },
  {
    id: "semantic",
    name: "Semantic Memory",
    tagline: "The web of what is known",
    color: "#67e8f9",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="10" r="4" stroke="#67e8f9" strokeWidth="1.5" fill="rgba(103,232,249,0.1)" />
        <circle cx="8" cy="24" r="3" stroke="#67e8f9" strokeWidth="1.2" fill="rgba(103,232,249,0.08)" />
        <circle cx="24" cy="24" r="3" stroke="#67e8f9" strokeWidth="1.2" fill="rgba(103,232,249,0.08)" />
        <line x1="13" y1="13" x2="10" y2="21" stroke="#67e8f9" strokeWidth="1" opacity="0.6" />
        <line x1="19" y1="13" x2="22" y2="21" stroke="#67e8f9" strokeWidth="1" opacity="0.6" />
        <line x1="11" y1="24" x2="21" y2="24" stroke="#67e8f9" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.4" />
      </svg>
    ),
    description:
      "Semantic memory is the agent's knowledge graph — facts, concepts, relationships, and world models that persist independent of when or how they were learned. It's the difference between an agent that remembers a conversation and one that understands your domain.",
    examples: [
      "Domain knowledge graphs",
      "Entity relationships",
      "Concept embeddings",
      "World model state",
    ],
    technical:
      "Vector-encoded concept nodes with typed relationship edges. Supports semantic similarity search, analogical reasoning, and concept drift detection over time.",
  },
  {
    id: "procedural",
    name: "Procedural Memory",
    tagline: "The muscle memory of action",
    color: "#bae6fd",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M8 8L16 4L24 8V16L16 28L8 16V8Z" stroke="#bae6fd" strokeWidth="1.2" fill="rgba(186,230,253,0.06)" />
        <path d="M12 14L15 17L20 11" stroke="#bae6fd" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    description:
      "Procedural memory encodes the 'how' — learned workflows, tool usage patterns, successful action sequences, and optimized decision policies. Agents with procedural memory don't just know what to do; they remember how to do it well.",
    examples: [
      "Learned workflows",
      "Tool usage patterns",
      "Optimized policies",
      "Skill acquisition logs",
    ],
    technical:
      "Stored as executable action graphs with success/failure annotations. Enables policy distillation, skill composition, and transfer learning across agent instances.",
  },
];

export default function MemoryTypes() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState("episodic");

  const activeType = memoryTypes.find((t) => t.id === active)!;

  return (
    <section id="memory-types" className="section-padding relative">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(6,182,212,0.08) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-cyan-500/20 text-xs font-mono text-cyan-500 mb-4">
            Memory Taxonomy
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Three Types of{" "}
            <span className="gradient-text">Agent Memory</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Inspired by cognitive science. Engineered for scale. Context Engine
            implements the complete memory taxonomy that autonomous agents need
            to truly learn and evolve.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-3 mb-10">
          {memoryTypes.map((type, i) => (
            <motion.button
              key={type.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              onClick={() => setActive(type.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                active === type.id
                  ? "bg-cyan-500/20 border border-cyan-500/50 text-cyan-300"
                  : "glass border border-slate-700/50 text-slate-400 hover:border-cyan-500/30 hover:text-cyan-400"
              }`}
            >
              {type.name}
            </motion.button>
          ))}
        </div>

        {/* Active type detail */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid lg:grid-cols-2 gap-8"
        >
          {/* Left: Info */}
          <div className="glass rounded-2xl p-8 border border-cyan-500/20">
            <div className="mb-6">{activeType.icon}</div>
            <div
              className="text-xs font-mono mb-2"
              style={{ color: activeType.color, opacity: 0.7 }}
            >
              {activeType.tagline}
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              {activeType.name}
            </h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              {activeType.description}
            </p>

            <div>
              <div className="text-xs font-mono text-slate-500 mb-3 uppercase tracking-wider">
                Stored Artifacts
              </div>
              <div className="space-y-2">
                {activeType.examples.map((ex) => (
                  <div key={ex} className="flex items-center gap-3">
                    <div
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: activeType.color }}
                    />
                    <span className="text-sm text-slate-300">{ex}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Technical */}
          <div className="space-y-4">
            <div className="glass rounded-2xl p-6 border border-cyan-500/15">
              <div className="text-xs font-mono text-slate-500 mb-3 uppercase tracking-wider">
                Technical Implementation
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                {activeType.technical}
              </p>
            </div>

            {/* Visual memory representation */}
            <div className="glass rounded-2xl p-6 border border-cyan-500/15">
              <div className="text-xs font-mono text-slate-500 mb-4 uppercase tracking-wider">
                Memory Store Visualization
              </div>
              <div className="space-y-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <div className="text-[10px] font-mono text-slate-600 w-6">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div
                      className="h-5 rounded-md flex-1"
                      style={{
                        background: `rgba(6,182,212,${0.06 + Math.random() * 0.12})`,
                        border: `1px solid rgba(6,182,212,${0.1 + Math.random() * 0.2})`,
                        width: `${40 + Math.random() * 60}%`,
                      }}
                    />
                    <div className="text-[10px] font-mono text-cyan-600/50">
                      {(Math.random() * 0.99).toFixed(2)}
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-3 text-[10px] font-mono text-slate-600">
                ↑ relevance score · memory vectors
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
