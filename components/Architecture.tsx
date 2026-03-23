"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const layers = [
  {
    name: "Agent Interface Layer",
    sublabel: "SDK · REST API · GraphQL · gRPC",
    color: "#bae6fd",
    opacity: 0.9,
    description: "Thin, framework-agnostic client libraries",
  },
  {
    name: "Context Resolution Engine",
    sublabel: "Query Planning · Relevance Scoring · Context Assembly",
    color: "#67e8f9",
    opacity: 0.8,
    description: "Intelligent retrieval and context packaging",
  },
  {
    name: "Memory Router",
    sublabel: "Hot Cache · Episodic Store · Semantic Archive",
    color: "#22d3ee",
    opacity: 0.7,
    description: "Adaptive tiered memory management",
  },
  {
    name: "Vector Processing Layer",
    sublabel: "Embedding Pipeline · ANN Index · Similarity Search",
    color: "#06b6d4",
    opacity: 0.65,
    description: "Semantic encoding and retrieval substrate",
  },
  {
    name: "Persistence & Replication",
    sublabel: "CRDT Sync · Multi-Region · Write-Ahead Log",
    color: "#0891b2",
    opacity: 0.6,
    description: "Durable, distributed storage foundation",
  },
];

const flows = [
  { label: "Memory Write", icon: "↓", color: "text-cyan-400" },
  { label: "Context Query", icon: "↑", color: "text-ice-blue" },
  { label: "Sync Event", icon: "↔", color: "text-cyan-300" },
];

export default function Architecture() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="architecture" className="section-padding relative overflow-hidden">
      {/* BG grid accent */}
      <div className="absolute inset-0 neural-grid opacity-30" />

      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-cyan-500/20 text-xs font-mono text-cyan-500 mb-4">
            System Architecture
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Built for{" "}
            <span className="gradient-text">Production Scale</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            A layered, composable architecture designed to handle millions of
            memory operations per second without compromising on consistency or
            retrieval precision.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Architecture Stack */}
          <div className="space-y-2">
            {layers.map((layer, i) => (
              <motion.div
                key={layer.name}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-xl overflow-hidden cursor-default"
                style={{
                  background: `rgba(${layer.color === "#bae6fd" ? "186,230,253" : layer.color === "#67e8f9" ? "103,232,249" : layer.color === "#22d3ee" ? "34,211,238" : layer.color === "#06b6d4" ? "6,182,212" : "8,145,178"}, 0.05)`,
                  border: `1px solid rgba(6,182,212,${0.1 + i * 0.03})`,
                }}
              >
                {/* Left accent bar */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-0.5"
                  style={{ background: layer.color, opacity: layer.opacity }}
                />

                <div className="px-5 py-4 pl-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-white font-semibold text-sm mb-0.5">
                        {layer.name}
                      </div>
                      <div
                        className="text-[11px] font-mono"
                        style={{ color: layer.color, opacity: 0.7 }}
                      >
                        {layer.sublabel}
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-500 text-right hidden sm:block max-w-[140px]">
                      {layer.description}
                    </div>
                  </div>
                </div>

                {/* Animated shimmer on hover */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(90deg, transparent, rgba(6,182,212,0.05), transparent)`,
                  }}
                />
              </motion.div>
            ))}
          </div>

          {/* Right: Flow Diagram */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Agent diagram */}
            <div className="glass rounded-2xl p-6 border border-cyan-500/20">
              <div className="text-xs font-mono text-cyan-500 mb-4 tracking-wider uppercase">
                Memory Flow Diagram
              </div>

              {/* Agents row */}
              <div className="flex justify-around mb-4">
                {["Agent A", "Agent B", "Agent C"].map((agent, i) => (
                  <div key={agent} className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-xl glass border border-cyan-500/30 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full bg-cyan-500/30 border border-cyan-500/50 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-cyan-400" />
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">
                      {agent}
                    </span>
                  </div>
                ))}
              </div>

              {/* Connector lines */}
              <div className="relative h-8 flex items-center">
                <div className="absolute left-[16.67%] right-[16.67%] h-px bg-gradient-to-r from-cyan-500/30 via-cyan-400/60 to-cyan-500/30" />
                <div className="absolute left-[16.67%] w-px h-full bg-cyan-500/40" />
                <div className="absolute left-1/2 -translate-x-px w-px h-full bg-cyan-500/40" />
                <div className="absolute right-[16.67%] w-px h-full bg-cyan-500/40" />
                <motion.div
                  className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-400"
                  animate={{
                    scale: [1, 1.4, 1],
                    opacity: [0.6, 1, 0.6],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>

              {/* Context Engine block */}
              <div className="relative rounded-xl overflow-hidden border border-cyan-500/40 bg-cyan-500/5 p-4 text-center">
                <div className="absolute inset-0 opacity-20"
                  style={{
                    background: "radial-gradient(circle at 50% 50%, rgba(6,182,212,0.4), transparent 70%)",
                  }}
                />
                <div className="relative">
                  <div className="text-cyan-300 font-bold text-sm mb-1">
                    Context Engine
                  </div>
                  <div className="text-[10px] font-mono text-cyan-500/70">
                    Unified Memory Layer
                  </div>
                </div>
              </div>

              {/* Connector down */}
              <div className="flex justify-center my-2">
                <div className="w-px h-6 bg-cyan-500/30" />
              </div>

              {/* Storage row */}
              <div className="grid grid-cols-3 gap-2">
                {["Episodic", "Semantic", "Procedural"].map((type) => (
                  <div
                    key={type}
                    className="rounded-lg glass border border-cyan-500/20 p-2 text-center"
                  >
                    <div className="text-[10px] font-mono text-cyan-400/70">
                      {type}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Flow types */}
            <div className="grid grid-cols-3 gap-3">
              {flows.map((flow) => (
                <div
                  key={flow.label}
                  className="glass rounded-xl p-3 border border-cyan-500/15 text-center"
                >
                  <div className={`text-lg font-bold mb-1 ${flow.color}`}>
                    {flow.icon}
                  </div>
                  <div className="text-[10px] font-mono text-slate-500">
                    {flow.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Performance bar */}
            <div className="glass rounded-xl p-4 border border-cyan-500/20">
              <div className="text-xs font-mono text-slate-400 mb-3">
                System Performance
              </div>
              {[
                { label: "Write Latency", value: "<5ms", pct: 98 },
                { label: "Query Precision", value: "99.2%", pct: 99 },
                { label: "Replication Lag", value: "<10ms", pct: 95 },
              ].map((metric) => (
                <div key={metric.label} className="mb-2 last:mb-0">
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-400">{metric.label}</span>
                    <span className="text-cyan-400 font-mono">
                      {metric.value}
                    </span>
                  </div>
                  <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-600 to-cyan-400"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${metric.pct}%` } : {}}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
