"use client";

import Link from "next/link";
import { Shield, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        isScrolled ? "glass py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-1.5 bg-amber rounded-sm group-hover:neon-glow-amber transition-all">
            <Shield className="w-5 h-5 text-graphite" fill="currentColor" />
          </div>
          <span className="font-mono text-xl font-bold tracking-tighter text-carbon-100">
            FORTRESS<span className="text-amber">.</span>CO
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink href="/products">Products</NavLink>
          <NavLink href="/by-industry">Industries</NavLink>
          <NavLink href="/threats">Threat Intelligence</NavLink>
          <NavLink href="/pricing">Pricing</NavLink>
          <Link
            href="/app"
            className="px-5 py-2 bg-carbon-100 text-graphite font-bold rounded-sm hover:bg-amber transition-colors text-sm"
          >
            LOGIN
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-carbon-100"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 glass border-t border-white/10 p-6 flex flex-col gap-4 md:hidden">
          <Link href="/products" className="text-lg font-medium">Products</Link>
          <Link href="/by-industry" className="text-lg font-medium">Industries</Link>
          <Link href="/threats" className="text-lg font-medium">Threat Intelligence</Link>
          <Link href="/pricing" className="text-lg font-medium">Pricing</Link>
          <Link
            href="/app"
            className="mt-2 px-5 py-3 bg-amber text-graphite font-bold rounded-sm text-center"
          >
            LOGIN
          </Link>
        </div>
      )}
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-sm font-medium text-carbon-400 hover:text-amber transition-colors relative group"
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber transition-all group-hover:w-full" />
    </Link>
  );
}
