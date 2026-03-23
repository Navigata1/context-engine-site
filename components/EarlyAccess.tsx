"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function EarlyAccess() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [useCase, setUseCase] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="early-access" className="section-padding relative overflow-hidden">
      {/* BG effects */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(6,182,212,0.12) 0%, transparent 60%)",
        }}
      />
      <div className="absolute inset-0 neural-grid opacity-20" />

      <div className="max-w-4xl mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-cyan-500/30 text-xs font-mono text-cyan-400 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Early Access — API Waitlist Open
          </div>
          <h2 className="text-4xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Give Your Agents
            <br />
            <span className="gradient-text text-glow">Memory.</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Context Engine is entering closed beta. We&apos;re onboarding a select
            group of infrastructure engineers and autonomous system builders
            first. Request API access below.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-3xl border border-cyan-500/30 p-8 lg:p-12 glow-cyan"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <div className="w-16 h-16 rounded-full bg-cyan-500/20 border border-cyan-500/50 flex items-center justify-center mx-auto mb-4">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path
                    d="M6 14L11 19L22 9"
                    stroke="#06b6d4"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                You&apos;re on the list.
              </h3>
              <p className="text-slate-400">
                We&apos;ll reach out with your API credentials when your spot opens.
                Building the future of agent memory — together.
              </p>
              <div className="mt-6 text-xs font-mono text-cyan-500/60">
                // context_engine.memory.write(&#123; type: &quot;episodic&quot;, content: &quot;access_requested&quot; &#125;)
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1.5 ml-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-slate-700/60 text-white placeholder-slate-600 text-sm font-mono focus:border-cyan-500/60 focus:bg-white/8 transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-slate-400 block mb-1.5 ml-1">
                    Organization
                  </label>
                  <input
                    type="text"
                    placeholder="Your company or project"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-slate-700/60 text-white placeholder-slate-600 text-sm font-mono focus:border-cyan-500/60 focus:bg-white/8 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1.5 ml-1">
                  What are you building?
                </label>
                <textarea
                  value={useCase}
                  onChange={(e) => setUseCase(e.target.value)}
                  placeholder="Describe your agent architecture and why persistent memory matters for your system..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-slate-700/60 text-white placeholder-slate-600 text-sm font-mono focus:border-cyan-500/60 focus:bg-white/8 transition-all resize-none"
                />
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  disabled={loading || !email}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-cyan-500 text-black font-bold text-sm hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 glow-cyan"
                >
                  {loading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full"
                      />
                      Processing...
                    </>
                  ) : (
                    <>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="3" fill="currentColor" />
                        <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1" opacity="0.4" />
                      </svg>
                      Request API Access
                    </>
                  )}
                </button>
                <p className="text-xs text-slate-600 hidden sm:block">
                  No pricing, no commitments.
                  <br />
                  Technical access only.
                </p>
              </div>
            </form>
          )}
        </motion.div>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-wrap justify-center gap-8 text-sm text-slate-600"
        >
          {[
            "SOC 2 Type II",
            "End-to-End Encrypted",
            "GDPR Compliant",
            "99.99% SLA",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-cyan-500/50" />
              {item}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
