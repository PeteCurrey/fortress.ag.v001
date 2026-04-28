"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShieldAlert, CheckCircle, Loader2, Globe, ShieldCheck } from "lucide-react";

export default function SurfaceScan() {
  const [domain, setDomain] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [result, setResult] = useState<null | "safe" | "vulnerable">(null);

  const steps = [
    "Resolving DNS records...",
    "Scanning open ports (80, 443, 21)...",
    "Checking SSL certificate validity...",
    "Scanning headers for security misconfigurations...",
    "Checking known breach databases...",
  ];

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain) return;
    
    setIsScanning(true);
    setResult(null);
    setScanStep(0);

    // Simulate scan steps
    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      if (currentStep < steps.length) {
        setScanStep(currentStep);
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsScanning(false);
          // Deterministic mock result based on domain name for "demo" feel
          setResult(domain.includes("safe") ? "safe" : "vulnerable");
        }, 500);
      }
    }, 800);
  };

  return (
    <section id="scan" className="py-24 px-6 bg-black relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-amber)_0%,_transparent_1px)] bg-[size:40px_40px] opacity-[0.03]" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-sm font-mono text-cyan uppercase tracking-widest mb-4">Surface Intelligence</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tighter">
            WHAT DOES A <span className="text-amber">HACKER SEE?</span>
          </h3>
          <p className="text-carbon-500 mt-4 max-w-lg mx-auto text-sm">
            Enter your business domain for an instant external surface scan. 
            No software installation required.
          </p>
        </div>

        <div className="glass p-2 md:p-4 rounded-sm border-amber/20 relative">
          <form onSubmit={handleScan} className="flex flex-col md:row items-center gap-2">
            <div className="relative flex-grow w-full">
              <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-carbon-600 w-5 h-5" />
              <input 
                type="text" 
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="yourbusiness.co.uk"
                className="w-full bg-graphite/50 border border-white/10 py-4 pl-12 pr-4 text-amber font-mono placeholder:text-carbon-700 focus:outline-none focus:border-amber/50 transition-colors"
                disabled={isScanning}
              />
            </div>
            <button 
              type="submit"
              disabled={isScanning || !domain}
              className="w-full md:w-auto px-8 py-4 bg-amber text-graphite font-bold rounded-sm flex items-center justify-center gap-2 hover:neon-glow-amber transition-all disabled:opacity-50 disabled:hover:shadow-none"
            >
              {isScanning ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
              {isScanning ? "SCANNING..." : "START SCAN"}
            </button>
          </form>

          {/* Scanning Animation */}
          <AnimatePresence>
            {isScanning && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 overflow-hidden"
              >
                <div className="space-y-3 font-mono text-xs">
                  {steps.map((step, i) => (
                    <div key={i} className={`flex items-center gap-3 ${i <= scanStep ? "text-cyan" : "text-carbon-800"}`}>
                      {i < scanStep ? <CheckCircle className="w-3 h-3" /> : i === scanStep ? <Loader2 className="w-3 h-3 animate-spin" /> : <div className="w-3 h-3 border border-current rounded-full" />}
                      {step}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Result */}
          <AnimatePresence>
            {result && !isScanning && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 p-6 bg-white/5 border border-white/10 rounded-sm"
              >
                <div className="flex flex-col md:row items-center gap-6">
                  {result === "vulnerable" ? (
                    <div className="p-4 bg-red/10 rounded-full">
                      <ShieldAlert className="w-12 h-12 text-red" />
                    </div>
                  ) : (
                    <div className="p-4 bg-cyan/10 rounded-full">
                      <ShieldCheck className="w-12 h-12 text-cyan" />
                    </div>
                  )}

                  <div className="flex-grow text-center md:text-left">
                    <h4 className="text-xl font-bold mb-2">
                      {result === "vulnerable" ? "CRITICAL VULNERABILITIES DETECTED" : "BASIC SECURITY VERIFIED"}
                    </h4>
                    <p className="text-carbon-500 text-sm mb-4">
                      {result === "vulnerable" 
                        ? `Our scan found 3 high-risk entry points on ${domain}. Your data may be at risk.`
                        : `No immediate critical exposures found for ${domain}. However, deep scanning is recommended for full compliance.`}
                    </p>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                      <button className="px-6 py-2 bg-white text-graphite text-xs font-bold rounded-sm hover:bg-carbon-200 transition-all">
                        DOWNLOAD FULL REPORT
                      </button>
                      <button className="text-xs text-amber font-mono underline hover:text-white transition-colors">
                        SCHEDULE DEEP SCAN
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
