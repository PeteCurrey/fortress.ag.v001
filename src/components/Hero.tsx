"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, ChevronRight, Activity, Loader2, AlertTriangle, CheckCircle, X } from "lucide-react";
import NeuralMesh from "./NeuralMesh";
import { cn } from "@/lib/utils";

export default function Hero() {
  const [domain, setDomain] = useState("");
  const [status, setStatus] = useState<"idle" | "scanning" | "completed" | "error">("idle");
  const [results, setResults] = useState<any>(null);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain || !domain.includes(".")) return;

    setStatus("scanning");
    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        body: JSON.stringify({ domain }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (res.ok) {
        setResults(data);
        setStatus("completed");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden px-6">
      <NeuralMesh />

      <div className="max-w-4xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 glass rounded-full mb-8"
        >
          <Activity className="w-4 h-4 text-amber" />
          <span className="text-[10px] font-mono font-bold tracking-widest text-carbon-300 uppercase">
            Live Threat Protection Active
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold tracking-tighter text-carbon-100 mb-6"
        >
          AUTONOMOUS DEFENCE <br />
          <span className="text-amber">FOR UK SMBs.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-carbon-400 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Continuous attack-surface scanning, breach simulation, and expert incident response. 
          The only security platform you'll ever need, delivered as a single subscription.
        </motion.p>

        <motion.form
          onSubmit={handleScan}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:row items-center justify-center gap-4 relative"
        >
          <div className="relative group w-full sm:w-auto">
            <input
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value.toLowerCase())}
              placeholder="yourdomain.com"
              disabled={status === "scanning"}
              className="w-full sm:w-80 bg-graphite/50 border tactical-border px-6 py-4 rounded-sm text-carbon-100 focus:outline-none focus:border-amber transition-all font-mono disabled:opacity-50"
            />
            <button 
              type="submit"
              disabled={status === "scanning" || !domain}
              className="sm:absolute sm:right-2 sm:top-2 w-full sm:w-auto bg-amber text-graphite font-bold px-6 py-2 rounded-sm hover:neon-glow-amber transition-all flex items-center justify-center gap-2 mt-4 sm:mt-0 disabled:opacity-50"
            >
              {status === "scanning" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  SCANNING...
                </>
              ) : (
                <>
                  FREE SCAN <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
          <p className="text-xs text-carbon-600 font-mono italic">
            * 2,400+ vulnerabilities checked instantly.
          </p>
        </motion.form>
      </div>

      {/* Results Overlay */}
      <AnimatePresence>
        {status === "completed" && results && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-graphite/90 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="max-w-2xl w-full bg-graphite border tactical-border p-8 md:p-12 relative overflow-hidden"
            >
              <button 
                onClick={() => setStatus("idle")}
                className="absolute top-6 right-6 text-carbon-600 hover:text-carbon-100 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex flex-col md:row items-center gap-8 mb-12">
                <div className="relative">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="60"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      className="text-carbon-800"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="60"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={377}
                      strokeDashoffset={377 - (377 * results.score) / 100}
                      className={cn(
                        "transition-all duration-1000 ease-out",
                        results.score > 80 ? "text-cyan" : results.score > 50 ? "text-amber" : "text-red"
                      )}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold font-mono">{results.score}</span>
                    <span className="text-[10px] font-mono text-carbon-500 uppercase tracking-widest">Score</span>
                  </div>
                </div>

                <div className="text-center md:text-left">
                  <h3 className="text-2xl font-bold mb-2">Audit for {results.domain}</h3>
                  <p className="text-carbon-400 text-sm">
                    Scan completed at {new Date(results.timestamp).toLocaleTimeString()}.
                  </p>
                </div>
              </div>

              <div className="space-y-6 mb-12">
                <h4 className="text-xs font-mono font-bold text-amber uppercase tracking-widest">Critical Findings</h4>
                <div className="space-y-3">
                  {results.vulnerabilities.map((v: any, i: number) => (
                    <div key={i} className="flex items-start gap-4 p-4 bg-white/[0.03] border border-white/5 rounded-sm">
                      <AlertTriangle className={cn(
                        "w-5 h-5 shrink-0 mt-0.5",
                        v.severity === "CRITICAL" ? "text-red" : "text-amber"
                      )} />
                      <div>
                        <p className="text-sm font-bold text-carbon-100">{v.title}</p>
                        <p className="text-xs text-carbon-500">{v.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:row items-center gap-4">
                <button className="w-full bg-amber text-graphite font-bold py-4 rounded-sm hover:neon-glow-amber transition-all">
                  GET FULL REPORT
                </button>
                <button className="w-full bg-carbon-100 text-graphite font-bold py-4 rounded-sm transition-all">
                  BOOK EXPERT CALL
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative tactical elements */}
      <div className="absolute bottom-20 left-10 hidden lg:block opacity-20">
        <div className="font-mono text-[8px] space-y-1">
          <p>SYSTEM_HASH: 0x82F9A12</p>
          <p>UK_NODE: LND_WEST_04</p>
          <p>UPTIME: 99.998%</p>
        </div>
      </div>

      <div className="absolute bottom-20 right-10 hidden lg:block opacity-20">
        <div className="font-mono text-[8px] space-y-1 text-right">
          <p>PROTOCOL: AES-256-GCM</p>
          <p>ENCRYPTION: QUANTUM_RESISTANT</p>
          <p>LATENCY: 12ms</p>
        </div>
      </div>
    </section>
  );
}
