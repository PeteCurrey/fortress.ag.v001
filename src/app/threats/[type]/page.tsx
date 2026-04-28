import { threats } from "@/lib/data";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AlertTriangle, ShieldCheck, Activity, Terminal } from "lucide-react";

export function generateStaticParams() {
  return threats.map((threat) => ({
    type: threat.slug,
  }));
}

export default async function ThreatPage(props: { params: Promise<{ type: string }> }) {
    const params = await props.params;
  const threat = threats.find((t) => t.slug === params.type);

  if (!threat) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <header className="pt-40 pb-20 px-6 border-b border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto flex flex-col md:row items-start justify-between gap-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="px-2 py-1 bg-red/10 text-red text-[10px] font-mono border border-red/20 rounded-sm">
                THREAT_INTEL_{threat.code}
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 uppercase">
              Understanding <br />
              <span className="text-red">{threat.name}</span>
            </h1>
            <p className="text-xl text-carbon-400 leading-relaxed">
              Technical analysis and mitigation strategies for {threat.name} attacks targeting UK SMB infrastructure.
            </p>
          </div>
          <div className="glass p-8 rounded-sm w-full md:w-80">
            <div className="space-y-6">
              <div>
                <p className="text-[10px] font-mono text-carbon-500 uppercase tracking-widest mb-2">MITRE ATT&CK® ID</p>
                <p className="text-xl font-mono font-bold text-amber">{threat.code}</p>
              </div>
              <div>
                <p className="text-[10px] font-mono text-carbon-500 uppercase tracking-widest mb-2">Potential Impact</p>
                <p className={threat.impact === "CRITICAL" ? "text-red text-xl font-bold" : "text-amber text-xl font-bold"}>
                  {threat.impact}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-16">
            <div>
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
                <Terminal className="text-cyan w-6 h-6" />
                Attack Vector Analysis
              </h2>
              <div className="prose prose-invert max-w-none text-carbon-400 space-y-6">
                <p>
                  {threat.name} represents a significant risk to businesses with exposed digital interfaces. 
                  In a typical scenario, attackers leverage automated scripts to identify vulnerabilities 
                  in unpatched software or misconfigured network settings.
                </p>
                <div className="bg-black/40 border border-white/5 p-6 font-mono text-xs rounded-sm">
                  <p className="text-carbon-600 mb-2">// LOG_STDOUT: DETECTED_{threat.slug.toUpperCase()}_SIGNATURE</p>
                  <p className="text-red">WRN: Incoming payload matches known exploit pattern</p>
                  <p className="text-cyan">INF: Redirecting to sandbox for analysis...</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
                <ShieldCheck className="text-amber w-6 h-6" />
                Fortress Mitigation
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="p-6 border border-white/5 bg-white/[0.02]">
                  <h4 className="font-bold mb-3">Real-time Blocking</h4>
                  <p className="text-sm text-carbon-500">Our edge nodes identify and drop {threat.name} traffic before it reaches your server.</p>
                </div>
                <div className="p-6 border border-white/5 bg-white/[0.02]">
                  <h4 className="font-bold mb-3">Patch Management</h4>
                  <p className="text-sm text-carbon-500">Automated alerts and virtual patching for zero-day vulnerabilities associated with {threat.name}.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="p-8 glass border-t-2 border-amber rounded-sm">
              <Activity className="w-8 h-8 text-amber mb-6" />
              <h3 className="text-xl font-bold mb-4 text-carbon-100">Are you exposed?</h3>
              <p className="text-sm text-carbon-400 mb-8">
                Run a non-intrusive scan to see if your systems are vulnerable to {threat.name}.
              </p>
              <button className="w-full bg-amber text-graphite font-bold py-4 rounded-sm text-sm hover:neon-glow-amber transition-all">
                START SCAN NOW
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
