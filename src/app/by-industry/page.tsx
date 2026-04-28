import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { industries } from "@/lib/data";
import Link from "next/link";
import { ArrowRight, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "FORTRESS | Cybersecurity by Industry",
  description: "Tailored autonomous cybersecurity solutions for every UK industry sector.",
};

export default function IndustriesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <header className="pt-40 pb-20 px-6 border-b border-white/5 bg-gradient-to-b from-graphite to-black/20">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-mono font-bold text-amber uppercase tracking-widest mb-4">Industry Intelligence</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 uppercase">
            SECTOR-SPECIFIC <br />
            <span className="text-amber">DEFENCE.</span>
          </h1>
          <p className="text-xl text-carbon-400 max-w-2xl leading-relaxed">
            Every industry has a unique attack surface. Fortress adapts to your sector's specific risk profile, regulatory requirements, and threat landscape.
          </p>
        </div>
      </header>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry) => (
            <Link
              key={industry.slug}
              href={`/by-industry/${industry.slug}`}
              className="group p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-amber/30 transition-all"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-amber transition-colors">{industry.name}</h3>
                  <span className={cn(
                    "text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-1 rounded-sm",
                    industry.risk === "CRITICAL" ? "bg-red/10 text-red border border-red/20" :
                    industry.risk === "HIGH" ? "bg-amber/10 text-amber border border-amber/20" :
                    "bg-cyan/10 text-cyan border border-cyan/20"
                  )}>
                    {industry.risk} RISK
                  </span>
                </div>
                <AlertTriangle className={cn(
                  "w-5 h-5 shrink-0 opacity-50 group-hover:opacity-100 transition-opacity",
                  industry.risk === "CRITICAL" ? "text-red" : industry.risk === "HIGH" ? "text-amber" : "text-cyan"
                )} />
              </div>
              <p className="text-sm text-carbon-500 leading-relaxed mb-6">
                Tailored protection for {industry.name} firms operating in the UK market.
              </p>
              <div className="flex items-center gap-2 text-xs font-bold text-carbon-500 group-hover:text-amber transition-colors">
                VIEW PLAYBOOK <ArrowRight className="w-3 h-3" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
