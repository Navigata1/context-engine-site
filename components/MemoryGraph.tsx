"use client";

import { motion } from "framer-motion";

const nodes = [
  { id: "core", x: 200, y: 200, r: 28, label: "Core Memory", primary: true },
  { id: "ep1", x: 80, y: 100, r: 16, label: "Episodic" },
  { id: "ep2", x: 320, y: 80, r: 14, label: "Session A" },
  { id: "sem1", x: 350, y: 220, r: 18, label: "Semantic" },
  { id: "sem2", x: 340, y: 330, r: 13, label: "Concepts" },
  { id: "proc1", x: 80, y: 300, r: 17, label: "Procedural" },
  { id: "proc2", x: 150, y: 370, r: 12, label: "Skills" },
  { id: "ctx1", x: 200, y: 380, r: 11, label: "Context" },
  { id: "ctx2", x: 60, y: 200, r: 10, label: "History" },
];

const edges = [
  ["core", "ep1"],
  ["core", "ep2"],
  ["core", "sem1"],
  ["core", "proc1"],
  ["core", "ctx1"],
  ["ep1", "ctx2"],
  ["sem1", "sem2"],
  ["proc1", "proc2"],
  ["proc1", "ctx1"],
  ["ep2", "sem1"],
];

function getNode(id: string) {
  return nodes.find((n) => n.id === id)!;
}

const pulseDelays = [0, 0.4, 0.8, 1.2, 1.6, 0.2, 0.6, 1.0, 1.4];

export default function MemoryGraph() {
  return (
    <div className="relative w-full flex items-center justify-center">
      <div className="relative w-[420px] h-[420px]">
        {/* Outer glow ring */}
        <div
          className="absolute inset-4 rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, transparent 60%, rgba(6,182,212,0.2) 100%)",
          }}
        />

        <svg
          viewBox="0 0 420 420"
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="coreGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.4" />
            </radialGradient>
            <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.2" />
            </radialGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Edges */}
          {edges.map(([from, to], i) => {
            const a = getNode(from);
            const b = getNode(to);
            return (
              <motion.line
                key={`${from}-${to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="rgba(6,182,212,0.25)"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.2, delay: i * 0.1, ease: "easeOut" }}
              />
            );
          })}

          {/* Animated data pulses along edges */}
          {edges.slice(0, 5).map(([from, to], i) => {
            const a = getNode(from);
            const b = getNode(to);
            return (
              <motion.circle
                key={`pulse-${from}-${to}`}
                r="3"
                fill="#06b6d4"
                filter="url(#glow)"
                animate={{
                  cx: [a.x, b.x, a.x],
                  cy: [a.y, b.y, a.y],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2.5,
                  delay: i * 0.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            );
          })}

          {/* Nodes */}
          {nodes.map((node, i) => (
            <motion.g
              key={node.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08, type: "spring" }}
              style={{ transformOrigin: `${node.x}px ${node.y}px` }}
            >
              {/* Outer pulse ring */}
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.r + 8}
                fill="none"
                stroke="rgba(6,182,212,0.15)"
                strokeWidth="1"
                animate={{ r: [node.r + 4, node.r + 14, node.r + 4], opacity: [0.3, 0, 0.3] }}
                transition={{
                  duration: 3,
                  delay: pulseDelays[i] || 0,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />

              {/* Node circle */}
              <circle
                cx={node.x}
                cy={node.y}
                r={node.r}
                fill={node.primary ? "url(#coreGrad)" : "url(#nodeGrad)"}
                stroke={node.primary ? "rgba(6,182,212,0.8)" : "rgba(6,182,212,0.4)"}
                strokeWidth={node.primary ? "1.5" : "1"}
              />

              {/* Core node icon */}
              {node.primary && (
                <>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="8"
                    fill="rgba(6,182,212,0.9)"
                  />
                  <line
                    x1={node.x - 5}
                    y1={node.y}
                    x2={node.x + 5}
                    y2={node.y}
                    stroke="black"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1={node.x}
                    y1={node.y - 5}
                    x2={node.x}
                    y2={node.y + 5}
                    stroke="black"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </>
              )}

              {/* Label */}
              <text
                x={node.x}
                y={node.y + node.r + 14}
                textAnchor="middle"
                fill="rgba(186,230,253,0.7)"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="500"
              >
                {node.label}
              </text>
            </motion.g>
          ))}
        </svg>

        {/* Corner labels */}
        <div className="absolute top-2 left-2 text-[10px] font-mono text-cyan-600/60">
          MEMORY GRAPH
        </div>
        <div className="absolute top-2 right-2 flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-[10px] font-mono text-cyan-500/60">LIVE</span>
        </div>
        <div className="absolute bottom-2 right-2 text-[10px] font-mono text-cyan-600/40">
          v2.4.1-context
        </div>
      </div>
    </div>
  );
}
