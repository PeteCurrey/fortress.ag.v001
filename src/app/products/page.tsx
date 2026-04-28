import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Eye, Zap, Lock, Target, Users, FileText } from "lucide-react";

export const metadata = {
  title: "FORTRESS | Products & Platform",
  description: "Explore the Fortress autonomous cybersecurity product suite for UK SMBs.",
};

const products = [
  {
    icon: Eye,
    name: "Surface Scanner",
    tagline: "See what hackers see.",
    description:
      "Continuously maps your digital attack surface — domains, IPs, open ports, misconfigurations — before adversaries find them first.",
    features: ["Daily automated scans", "Asset discovery", "Exposure scoring", "Change detection alerts"],
    badge: "CORE",
  },
  {
    icon: Target,
    name: "Breach Simulator",
    tagline: "Stress-test your defences.",
    description:
      "Safe, authorised penetration simulations against your live infrastructure to verify that controls actually hold under real-world attack conditions.",
    features: ["OWASP Top 10 coverage", "Phishing simulations", "Password audit", "Detailed remediation plans"],
    badge: "PRO",
  },
  {
    icon: Zap,
    name: "Incident Playbooks",
    tagline: "Respond in minutes, not hours.",
    description:
      "AI-generated, custom incident response playbooks based on your technology stack and risk profile, updated continuously as threats evolve.",
    features: ["Automated triage", "Step-by-step runbooks", "Escalation paths", "Regulatory reporting templates"],
    badge: "PRO",
  },
  {
    icon: Users,
    name: "Phishing Defence",
    tagline: "Turn your team into a firewall.",
    description:
      "Realistic, simulated phishing campaigns and interactive security awareness training that measurably reduces click rates across your organisation.",
    features: ["Scheduled simulations", "Personalised training modules", "Progress dashboards", "GDPR-compliant reporting"],
    badge: "CORE",
  },
  {
    icon: FileText,
    name: "Cyber Essentials Path",
    tagline: "Get certified. Get insured.",
    description:
      "Guided compliance automation that prepares your business for the UK Government's Cyber Essentials certification — a prerequisite for most public-sector contracts.",
    features: ["Gap analysis", "Evidence collection", "Auditor-ready reports", "Annual renewal reminders"],
    badge: "CORE",
  },
  {
    icon: Lock,
    name: "Secure Vault",
    tagline: "One secure place for everything critical.",
    description:
      "Encrypted, access-controlled storage for security policies, insurance certificates, incident logs, and compliance evidence.",
    features: ["AES-256 encryption", "Role-based access", "Audit trail", "External share links"],
    badge: "PRO",
  },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <header className="pt-40 pb-20 px-6 border-b border-white/5 bg-gradient-to-b from-graphite to-black/20">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-mono font-bold text-amber uppercase tracking-widest mb-4">Platform Overview</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 uppercase">
            ONE PLATFORM. <br />
            <span className="text-amber">TOTAL CONTROL.</span>
          </h1>
          <p className="text-xl text-carbon-400 max-w-2xl leading-relaxed">
            Six integrated products that cover every layer of your security posture. No tool sprawl. No vendor complexity.
          </p>
        </div>
      </header>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <div
                key={product.name}
                className="group p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-amber/20 transition-all flex flex-col"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 border border-white/10 group-hover:border-amber/30 transition-all">
                    <Icon className="w-6 h-6 text-amber" />
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-1 bg-carbon-800 text-carbon-400 rounded-sm">
                    {product.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-1 group-hover:text-amber transition-colors">{product.name}</h3>
                <p className="text-xs font-mono text-carbon-500 mb-4 uppercase tracking-widest">{product.tagline}</p>
                <p className="text-sm text-carbon-400 leading-relaxed mb-8 flex-1">{product.description}</p>
                <ul className="space-y-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-xs text-carbon-500">
                      <span className="w-1 h-1 rounded-full bg-amber shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tighter mb-6">ALL SIX PRODUCTS. ONE SUBSCRIPTION.</h2>
          <p className="text-carbon-400 mb-10">Starting from £149/mo for UK SMBs with up to 50 employees.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/pricing" className="px-8 py-4 bg-amber text-graphite font-bold rounded-sm hover:neon-glow-amber transition-all">
              SEE PRICING
            </a>
            <a href="/" className="px-8 py-4 border border-white/10 hover:bg-white/5 transition-all rounded-sm font-bold text-sm">
              FREE DOMAIN SCAN
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
