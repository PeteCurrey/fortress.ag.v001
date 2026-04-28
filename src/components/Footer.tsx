import Link from "next/link";
import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-graphite border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="md:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-6">
            <div className="p-1 bg-amber rounded-sm">
              <Shield className="w-4 h-4 text-graphite" fill="currentColor" />
            </div>
            <span className="font-mono text-lg font-bold tracking-tighter">
              FORTRESS
            </span>
          </Link>
          <p className="text-carbon-500 text-sm leading-relaxed mb-6">
            Autonomous cybersecurity for the UK's most ambitious SMBs. 
            Protecting your digital assets while you build the future.
          </p>
          <div className="flex gap-4">
            <SocialLink href="#" icon={<Shield className="w-4 h-4" />} />
            <SocialLink href="#" icon={<Shield className="w-4 h-4" />} />
            <SocialLink href="#" icon={<Shield className="w-4 h-4" />} />
          </div>
        </div>

        <div>
          <h4 className="font-mono text-xs font-bold text-amber uppercase tracking-widest mb-6">Platform</h4>
          <ul className="space-y-4 text-sm text-carbon-400">
            <li><FooterLink href="#">Attack Surface Scan</FooterLink></li>
            <li><FooterLink href="#">Breach Simulation</FooterLink></li>
            <li><FooterLink href="#">Phishing Defense</FooterLink></li>
            <li><FooterLink href="#">Incident Response</FooterLink></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs font-bold text-amber uppercase tracking-widest mb-6">Resources</h4>
          <ul className="space-y-4 text-sm text-carbon-400">
            <li><FooterLink href="#">Threat Intelligence</FooterLink></li>
            <li><FooterLink href="#">Industry Reports</FooterLink></li>
            <li><FooterLink href="#">Compliance Guide</FooterLink></li>
            <li><FooterLink href="#">Security Audit</FooterLink></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs font-bold text-amber uppercase tracking-widest mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-carbon-400">
            <li><FooterLink href="#">About Us</FooterLink></li>
            <li><FooterLink href="#">Contact</FooterLink></li>
            <li><FooterLink href="#">Privacy Policy</FooterLink></li>
            <li><FooterLink href="#">Terms of Service</FooterLink></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:row items-center justify-between gap-6 pt-10 border-t border-white/5">
        <p className="text-carbon-600 text-xs font-mono">
          © 2026 FORTRESS CYBERSECURITY LTD. ALL RIGHTS RESERVED.
        </p>
        <div className="flex gap-8 text-xs font-mono text-carbon-600">
          <span>SYSTEM STATUS: <span className="text-cyan">OPERATIONAL</span></span>
          <span>UK DATA CENTER: <span className="text-carbon-400">LONDON-01</span></span>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="hover:text-carbon-100 transition-colors">
      {children}
    </Link>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      className="p-2 border border-white/10 rounded-sm hover:border-amber hover:text-amber transition-all"
    >
      {icon}
    </a>
  );
}
