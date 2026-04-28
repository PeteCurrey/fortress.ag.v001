"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const threats = [
  { id: "T-892", type: "PHISHING", location: "London, UK", status: "BLOCKED", risk: "HIGH" },
  { id: "T-441", type: "RANSOMWARE", location: "Manchester, UK", status: "MITIGATED", risk: "CRITICAL" },
  { id: "T-112", type: "SQL-INJECTION", location: "Birmingham, UK", status: "LOGGED", risk: "MEDIUM" },
  { id: "T-673", type: "BRUTE-FORCE", location: "Glasgow, UK", status: "BLOCKED", risk: "HIGH" },
  { id: "T-229", type: "ZERO-DAY", location: "Bristol, UK", status: "ANALYZING", risk: "CRITICAL" },
  { id: "T-554", type: "XSS-ATTACK", location: "Leeds, UK", status: "FILTERED", risk: "LOW" },
];

export default function ThreatTicker() {
  const tickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!tickerRef.current) return;

    const tickerWidth = tickerRef.current.scrollWidth;
    
    gsap.to(tickerRef.current, {
      x: `-${tickerWidth / 2}`,
      duration: 30,
      ease: "none",
      repeat: -1,
    });
  }, []);

  return (
    <div className="w-full bg-graphite border-y border-white/5 overflow-hidden py-3">
      <div 
        ref={tickerRef}
        className="flex whitespace-nowrap gap-12 items-center"
        style={{ width: "fit-content" }}
      >
        {[...threats, ...threats].map((threat, index) => (
          <div key={`${threat.id}-${index}`} className="flex items-center gap-4 font-mono text-[10px]">
            <span className="text-amber">[{threat.id}]</span>
            <span className="text-carbon-400 font-bold">{threat.type}</span>
            <span className="text-carbon-600">LOC: {threat.location}</span>
            <span className={threat.status === "BLOCKED" ? "text-red" : "text-cyan"}>
              STATUS: {threat.status}
            </span>
            <span className="flex items-center gap-1">
              <span className="text-carbon-600">RISK:</span>
              <span className={threat.risk === "CRITICAL" ? "text-red animate-pulse" : "text-amber"}>
                {threat.risk}
              </span>
            </span>
            <span className="text-white/10 mx-4">|</span>
          </div>
        ))}
      </div>
    </div>
  );
}
