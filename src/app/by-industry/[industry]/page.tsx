import { industries } from "@/lib/data";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, AlertCircle, CheckCircle } from "lucide-react";

export function generateStaticParams() {
  return industries.map((industry) => ({
    industry: industry.slug,
  }));
}

export default async function IndustryPage(props: { params: Promise<{ industry: string }> }) {
    const params = await props.params;
  const industry = industries.find((i) => i.slug === params.industry);

  if (!industry) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <header className="pt-40 pb-20 px-6 border-b border-white/5 bg-gradient-to-b from-graphite to-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <span className="px-2 py-1 bg-amber/10 text-amber text-[10px] font-mono border border-amber/20 rounded-sm">
              INDUSTRY FOCUS
            </span>
            <span className="text-carbon-600 font-mono text-[10px]">
              VERSION: 2.0.4
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 uppercase">
            Cybersecurity for <br />
            <span className="text-amber">{industry.name}</span>
          </h1>
          <p className="text-xl text-carbon-400 max-w-2xl leading-relaxed">
            Tailored autonomous defence systems designed for the unique risk profile of the {industry.name} sector in the UK.
          </p>
        </div>
      </header>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-12">
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <AlertCircle className="text-red w-6 h-6" />
                Current Risk Assessment
              </h2>
              <div className="p-8 glass rounded-sm">
                <div className="flex items-center justify-between mb-8 pb-8 border-b border-white/10">
                  <div>
                    <p className="text-xs font-mono text-carbon-500 uppercase tracking-widest mb-1">Threat Level</p>
                    <p className={industry.risk === "CRITICAL" ? "text-red text-2xl font-bold" : "text-amber text-2xl font-bold"}>
                      {industry.risk}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-mono text-carbon-500 uppercase tracking-widest mb-1">Target Frequency</p>
                    <p className="text-carbon-100 text-2xl font-bold font-mono">HIGH</p>
                  </div>
                </div>
                <p className="text-carbon-400 leading-relaxed">
                  The {industry.name} sector has seen a 140% increase in targeted attacks over the last 12 months. 
                  Regulators are increasingly mandating robust cybersecurity frameworks for all UK-based firms in this space.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <SolutionCard 
                title="Continuous Compliance"
                description="Automated evidence gathering for Cyber Essentials and sector-specific regulations."
              />
              <SolutionCard 
                title="Data Privacy Shield"
                description="Enhanced protection for sensitive client data and intellectual property."
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-8 border tactical-border bg-amber/5 rounded-sm">
              <h3 className="font-bold mb-4">Request Sector Report</h3>
              <p className="text-sm text-carbon-400 mb-6">
                Get our latest 2026 intelligence report on {industry.name} cybersecurity trends.
              </p>
              <input 
                type="email" 
                placeholder="Work email" 
                className="w-full bg-graphite border border-white/10 px-4 py-3 rounded-sm mb-4 text-sm focus:outline-none focus:border-amber"
              />
              <button className="w-full bg-amber text-graphite font-bold py-3 rounded-sm text-sm hover:neon-glow-amber transition-all">
                DOWNLOAD PDF
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function SolutionCard({ title, description }: { title: string, description: string }) {
  return (
    <div className="p-6 border border-white/5 bg-white/[0.02]">
      <CheckCircle className="text-cyan w-5 h-5 mb-4" />
      <h4 className="font-bold mb-2">{title}</h4>
      <p className="text-sm text-carbon-500 leading-relaxed">{description}</p>
    </div>
  );
}
