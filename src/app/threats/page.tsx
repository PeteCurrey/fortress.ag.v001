import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { threats } from "@/lib/data";
import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "FORTRESS | Threat Intelligence Library",
  description: "In-depth threat intelligence and mitigation strategies for UK SMBs.",
};

export default function ThreatsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <header className="pt-40 pb-20 px-6 border-b border-white/5 bg-gradient-to-b from-black/40 to-graphite">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-mono font-bold text-red uppercase tracking-widest mb-4">Live Threat Intelligence</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 uppercase">
            KNOW YOUR <br />
            <span className="text-red">ADVERSARY.</span>
          </h1>
          <p className="text-xl text-carbon-400 max-w-2xl leading-relaxed">
            Our intelligence library maps every major attack vector targeting UK SMBs. Understanding the threat is the first step to eliminating it.
          </p>
        </div>
      </header>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {threats.map((threat) => (
            <Link
              key={threat.slug}
              href={`/threats/${threat.slug}`}
              className="group flex items-center gap-6 p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-red/20 transition-all"
            >
              <div className="shrink-0 w-16 h-16 border border-white/10 group-hover:border-red/30 flex items-center justify-center transition-all">
                <ShieldAlert className={cn(
                  "w-7 h-7",
                  threat.impact === "CRITICAL" ? "text-red" : "text-amber"
                )} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-bold group-hover:text-carbon-100 transition-colors">{threat.name}</h3>
                  <span className={cn(
                    "text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm shrink-0",
                    threat.impact === "CRITICAL" ? "bg-red/10 text-red border border-red/20" : "bg-amber/10 text-amber border border-amber/20"
                  )}>
                    {threat.impact}
                  </span>
                </div>
                <p className="text-xs font-mono text-carbon-600 mb-4">MITRE ATT&CK® ID: {threat.code}</p>
                <div className="flex items-center gap-2 text-xs font-bold text-carbon-500 group-hover:text-red transition-colors">
                  VIEW ANALYSIS <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
