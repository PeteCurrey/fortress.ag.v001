"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function ThreatTicker() {
  const [threats, setThreats] = useState<any[]>([]);
  const tickerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);

  const fetchThreats = async () => {
    try {
      const res = await fetch("/api/threats");
      const data = await res.json();
      setThreats(data);
    } catch (err) {
      console.error("Failed to fetch threats", err);
    }
  };

  useEffect(() => {
    fetchThreats();
    const interval = setInterval(fetchThreats, 30000); // Refresh data every 30s
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!tickerRef.current || threats.length === 0) return;

    // Kill existing animation if any
    if (animationRef.current) {
      animationRef.current.kill();
    }

    const tickerWidth = tickerRef.current.scrollWidth;
    
    animationRef.current = gsap.to(tickerRef.current, {
      x: `-${tickerWidth / 2}`,
      duration: 40,
      ease: "none",
      repeat: -1,
    });

    return () => {
      if (animationRef.current) animationRef.current.kill();
    };
  }, [threats]);

  if (threats.length === 0) return <div className="h-[41px] bg-graphite border-y border-white/5" />;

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
