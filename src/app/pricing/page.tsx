import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Check, Shield, Zap, Activity, Globe, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export default function PricingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <header className="pt-40 pb-20 px-6 text-center bg-gradient-to-b from-graphite to-black/20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 uppercase">
            TRANSPARENT <br />
            <span className="text-amber">TACTICAL DEFENCE.</span>
          </h1>
          <p className="text-xl text-carbon-400 max-w-2xl mx-auto leading-relaxed">
            One subscription. Complete protection. No hidden fees or complex licensing.
          </p>
        </div>
      </header>

      <section className="py-20 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Pro Plan - The Main Offering */}
          <div className="md:col-start-2 p-8 md:p-12 glass border-2 border-amber relative">
            <div className="absolute top-0 right-0 px-4 py-1 bg-amber text-graphite text-[10px] font-bold font-mono uppercase tracking-widest">
              Standard for UK SMBs
            </div>
            
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-2">FORTRESS PRO</h3>
              <p className="text-carbon-500 text-sm mb-6">Full autonomous protection</p>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold">£149</span>
                <span className="text-carbon-600 font-mono text-sm">/mo +VAT</span>
              </div>
            </div>

            <ul className="space-y-4 mb-12">
              <PricingFeature text="Continuous Surface Scanning" />
              <PricingFeature text="Automated Breach Simulation" />
              <PricingFeature text="Phishing Simulation & Training" />
              <PricingFeature text="Cyber Essentials Path" />
              <PricingFeature text="Incident Response Playbooks" />
              <PricingFeature text="24/7 Threat Triage" />
              <PricingFeature text="Unlimited Assets (up to 50 employees)" />
            </ul>

            <button className="w-full bg-amber text-graphite font-bold py-4 rounded-sm hover:neon-glow-amber transition-all text-center">
              INITIALIZE PROTECTION
            </button>
          </div>

          {/* Enterprise - Custom */}
          <div className="p-8 md:p-12 border border-white/5 bg-white/[0.02] flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">ENTERPRISE</h3>
              <p className="text-carbon-500 text-sm mb-6">Custom scale & compliance</p>
              <p className="text-3xl font-bold mb-8">CUSTOM</p>
              <ul className="space-y-4">
                <PricingFeature text="Multi-cloud Visibility" />
                <PricingFeature text="SOC-2 / ISO 27001 Ready" />
                <PricingFeature text="Dedicated Security Engineer" />
                <PricingFeature text="SIEM/SOAR Integrations" />
              </ul>
            </div>
            <button className="w-full border border-white/10 hover:bg-white/5 transition-all py-4 rounded-sm mt-12 text-sm font-bold">
              CONTACT SALES
            </button>
          </div>
          
          {/* Free Tier / Scan */}
          <div className="p-8 md:p-12 border border-white/5 bg-white/[0.02] flex flex-col justify-between order-first md:order-none">
            <div>
              <h3 className="text-xl font-bold mb-2">FREE SCAN</h3>
              <p className="text-carbon-500 text-sm mb-6">Baseline vulnerability audit</p>
              <p className="text-3xl font-bold mb-8">£0</p>
              <ul className="space-y-4">
                <PricingFeature text="One-time Surface Scan" />
                <PricingFeature text="Public Vulnerability Report" />
                <PricingFeature text="Basic Risk Score" />
              </ul>
            </div>
            <button className="w-full border border-white/10 hover:bg-white/5 transition-all py-4 rounded-sm mt-12 text-sm font-bold">
              START SCAN
            </button>
          </div>
        </div>
      </section>

      {/* Comparison Table / Details */}
      <section className="py-20 px-6 bg-black/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-12 text-center">Why simple pricing?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex gap-4">
              <Shield className="w-8 h-8 text-cyan shrink-0" />
              <div>
                <h4 className="font-bold mb-2 text-carbon-100">No Per-User Fees</h4>
                <p className="text-sm text-carbon-500 leading-relaxed">
                  We don't punish growth. Our SMB plan covers your entire infrastructure and up to 50 employees for a flat fee.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Activity className="w-8 h-8 text-amber shrink-0" />
              <div>
                <h4 className="font-bold mb-2 text-carbon-100">Continuous Value</h4>
                <p className="text-sm text-carbon-500 leading-relaxed">
                  Cybersecurity isn't a one-time audit. It's an ongoing process. Your subscription ensures you're protected 24/7.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function PricingFeature({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-3 text-sm text-carbon-400">
      <Check className="w-4 h-4 text-cyan" />
      {text}
    </li>
  );
}
