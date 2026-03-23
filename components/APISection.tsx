"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const codeExamples: Record<string, string> = {
  python: `import context_engine as ce

# Initialize with your agent identity
client = ce.Client(
    agent_id="my-agent-v2",
    api_key=os.environ["CE_API_KEY"]
)

# Write a memory
client.memory.write({
    "type": "episodic",
    "content": "User prefers concise responses",
    "metadata": { "session": "s_8x9z", "weight": 0.92 }
})

# Retrieve relevant context
ctx = client.memory.query(
    query="user communication preferences",
    top_k=5,
    memory_types=["episodic", "semantic"]
)

# Use context in your agent loop
for memory in ctx.results:
    print(memory.content, memory.relevance_score)`,

  typescript: `import { ContextEngine } from '@idc/context-engine';

// Initialize client
const ce = new ContextEngine({
  agentId: 'my-agent-v2',
  apiKey: process.env.CE_API_KEY!,
});

// Write episodic memory
await ce.memory.write({
  type: 'episodic',
  content: 'User prefers concise responses',
  metadata: { session: 's_8x9z', weight: 0.92 },
});

// Query with semantic search
const ctx = await ce.memory.query({
  query: 'user communication preferences',
  topK: 5,
  memoryTypes: ['episodic', 'semantic'],
});

// Use in agent loop
for (const memory of ctx.results) {
  console.log(memory.content, memory.relevanceScore);
}`,

  curl: `# Write a memory
curl -X POST https://api.context-engine.io/v1/memory \\
  -H "Authorization: Bearer $CE_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "agent_id": "my-agent-v2",
    "type": "episodic",
    "content": "User prefers concise responses",
    "metadata": {
      "session": "s_8x9z",
      "weight": 0.92
    }
  }'

# Query memory
curl -X POST https://api.context-engine.io/v1/memory/query \\
  -H "Authorization: Bearer $CE_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "agent_id": "my-agent-v2",
    "query": "user communication preferences",
    "top_k": 5
  }'`,
};

const sdkFeatures = [
  { label: "Type-safe SDKs", desc: "Python, TypeScript, Go, Rust" },
  { label: "REST + gRPC", desc: "Choose your transport" },
  { label: "Streaming", desc: "Real-time memory events" },
  { label: "Batch Ops", desc: "Bulk read/write pipelines" },
];

export default function APISection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [lang, setLang] = useState("typescript");

  return (
    <section id="api" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-cyan-500/20 text-xs font-mono text-cyan-500 mb-4">
            Developer Experience
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Simple API.{" "}
            <span className="gradient-text">Infinite Memory.</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Three lines to give your agent memory. A full SDK for when you need
            fine-grained control. Designed for engineers building next-generation
            autonomous systems.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: Code block */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Lang tabs */}
            <div className="flex gap-1 mb-0 glass rounded-t-2xl border border-b-0 border-cyan-500/20 p-1.5">
              {["typescript", "python", "curl"].map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all ${
                    lang === l
                      ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {l}
                </button>
              ))}
              <div className="ml-auto flex items-center gap-1.5 px-2">
                <div className="w-2 h-2 rounded-full bg-red-500/50" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                <div className="w-2 h-2 rounded-full bg-green-500/50" />
              </div>
            </div>

            {/* Code */}
            <div className="glass rounded-b-2xl border border-cyan-500/20 overflow-hidden">
              <motion.pre
                key={lang}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="p-6 text-xs font-mono text-slate-300 leading-relaxed overflow-x-auto"
                style={{ background: "rgba(0,0,0,0.3)" }}
              >
                <code>{codeExamples[lang]}</code>
              </motion.pre>
            </div>
          </motion.div>

          {/* Right: SDK features + endpoints */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            {/* SDK grid */}
            <div className="grid grid-cols-2 gap-3">
              {sdkFeatures.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.07 }}
                  className="glass rounded-xl p-4 border border-cyan-500/15"
                >
                  <div className="text-sm font-semibold text-white mb-0.5">
                    {f.label}
                  </div>
                  <div className="text-xs text-slate-500">{f.desc}</div>
                </motion.div>
              ))}
            </div>

            {/* API endpoints */}
            <div className="glass rounded-2xl border border-cyan-500/20 overflow-hidden">
              <div className="px-4 py-3 border-b border-cyan-500/10">
                <span className="text-xs font-mono text-slate-400">
                  Core Endpoints
                </span>
              </div>
              <div className="divide-y divide-cyan-500/10">
                {[
                  { method: "POST", path: "/v1/memory", desc: "Write a memory" },
                  { method: "GET", path: "/v1/memory/:id", desc: "Fetch by ID" },
                  { method: "POST", path: "/v1/memory/query", desc: "Semantic search" },
                  { method: "DELETE", path: "/v1/memory/:id", desc: "Forget a memory" },
                  { method: "GET", path: "/v1/agents/:id/context", desc: "Full context pack" },
                  { method: "POST", path: "/v1/memory/batch", desc: "Bulk operations" },
                ].map((ep) => (
                  <div
                    key={ep.path}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-cyan-500/5 transition-colors"
                  >
                    <span
                      className={`text-[10px] font-mono font-bold w-12 ${
                        ep.method === "GET"
                          ? "text-cyan-400"
                          : ep.method === "POST"
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {ep.method}
                    </span>
                    <span className="text-xs font-mono text-slate-300 flex-1">
                      {ep.path}
                    </span>
                    <span className="text-xs text-slate-600 hidden sm:block">
                      {ep.desc}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Version badge */}
            <div className="flex items-center gap-3 px-4 py-3 glass rounded-xl border border-cyan-500/15">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-mono text-slate-400">
                API Version:{" "}
                <span className="text-cyan-400">v1.0.0-beta</span>
              </span>
              <span className="ml-auto text-xs font-mono text-slate-600">
                99.99% uptime
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
