import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ThreatTicker from "@/components/ThreatTicker";
import Footer from "@/components/Footer";
import { Shield, Lock, Eye, Zap, Globe, AlertTriangle } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ThreatTicker />

      {/* Feature Section */}
      <section className="py-32 px-6 bg-graphite relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-sm font-mono text-amber uppercase tracking-widest mb-4">Defence Architecture</h2>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tighter mb-8">
              TACTICAL PROTECTION. <br />
              <span className="text-carbon-500">WITHOUT THE COMPLEXITY.</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Eye className="w-6 h-6 text-amber" />}
              title="Surface Scanning"
              description="Continuous discovery of your digital attack surface. We find what hackers see before they can exploit it."
            />
            <FeatureCard 
              icon={<Zap className="w-6 h-6 text-amber" />}
              title="Breach Simulation"
              description="Safe, automated attacks against your systems to verify your defences actually work under pressure."
            />
            <FeatureCard 
              icon={<Lock className="w-6 h-6 text-amber" />}
              title="Secure Vault"
              description="Encrypted storage for your security policies, insurance documents, and incident response playbooks."
            />
          </div>
        </div>
      </section>

      {/* Trust Stats / Ticker Alternative */}
      <section className="py-24 border-y border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <Stat value="2.4M" label="ATTACKS BLOCKED" />
          <div className="flex flex-col items-center">
            <span className="text-4xl md:text-5xl font-bold font-mono text-cyan">A+</span>
            <span className="text-xs font-mono text-carbon-500 mt-2 uppercase tracking-widest">SECURITY RATING</span>
          </div>
          <Stat value="480+" label="SMBs PROTECTED" />
          <Stat value="12ms" label="AVG RESPONSE" />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto glass p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Shield className="w-64 h-64 text-amber rotate-12" />
          </div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-6">
              READY TO FORTIFY <br />
              <span className="text-amber">YOUR BUSINESS?</span>
            </h2>
            <p className="text-carbon-400 mb-10 max-w-lg mx-auto">
              Join 480+ UK businesses who have automated their cybersecurity. 
              Starting from £149/mo.
            </p>
            <div className="flex flex-col sm:row items-center justify-center gap-4">
              <button className="px-8 py-4 bg-amber text-graphite font-bold rounded-sm hover:neon-glow-amber transition-all">
                GET STARTED NOW
              </button>
              <button className="px-8 py-4 border border-white/10 hover:bg-white/5 transition-all rounded-sm text-sm font-bold">
                VIEW PRICING
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all group">
      <div className="mb-6 group-hover:scale-110 transition-transform duration-500">{icon}</div>
      <h4 className="text-xl font-bold mb-4">{title}</h4>
      <p className="text-carbon-500 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function Stat({ value, label }: { value: string, label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-4xl md:text-5xl font-bold font-mono text-carbon-100">{value}</span>
      <span className="text-xs font-mono text-carbon-500 mt-2 uppercase tracking-widest">{label}</span>
    </div>
  );
}
