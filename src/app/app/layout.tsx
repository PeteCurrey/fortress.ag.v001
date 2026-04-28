"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, LayoutDashboard, Activity, Target, ShieldCheck, Settings, LogOut, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-graphite text-carbon-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 flex flex-col shrink-0">
        <div className="p-6 border-b border-white/5">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-1.5 bg-amber rounded-sm">
              <Shield className="w-4 h-4 text-graphite" fill="currentColor" />
            </div>
            <span className="font-mono text-lg font-bold tracking-tighter">
              FORTRESS
            </span>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <SidebarLink href="/app" icon={<LayoutDashboard className="w-4 h-4" />} label="Overview" active={pathname === "/app"} />
          <SidebarLink href="/app/surface" icon={<Activity className="w-4 h-4" />} label="Attack Surface" />
          <SidebarLink href="/app/simulations" icon={<Target className="w-4 h-4" />} label="Simulations" />
          <SidebarLink href="/app/compliance" icon={<ShieldCheck className="w-4 h-4" />} label="Compliance" />
          <div className="pt-8 pb-2 px-4 text-[10px] font-mono font-bold text-carbon-600 uppercase tracking-widest">System</div>
          <SidebarLink href="/app/settings" icon={<Settings className="w-4 h-4" />} label="Settings" />
        </nav>

        <div className="p-4 border-t border-white/5">
          <button className="flex items-center gap-3 w-full px-4 py-2 text-sm text-carbon-500 hover:text-red transition-colors">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-sm font-mono font-bold text-carbon-400 uppercase tracking-widest">
              UK_NODE: <span className="text-amber">LND_WEST_04</span>
            </h1>
          </div>
          <div className="flex items-center gap-6">
            <button className="relative text-carbon-400 hover:text-amber transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red rounded-full" />
            </button>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs font-bold">Pete Currey</p>
                <p className="text-[10px] font-mono text-carbon-500 uppercase tracking-widest leading-none">Admin</p>
              </div>
              <div className="w-8 h-8 rounded-sm bg-carbon-800 border border-white/10 flex items-center justify-center font-bold text-xs">
                PC
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

function SidebarLink({ href, icon, label, active }: { href: string; icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-sm text-sm font-medium transition-all group",
        active 
          ? "bg-amber text-graphite font-bold" 
          : "text-carbon-400 hover:text-carbon-100 hover:bg-white/5"
      )}
    >
      <span className={cn(active ? "text-graphite" : "text-carbon-500 group-hover:text-amber")}>
        {icon}
      </span>
      {label}
    </Link>
  );
}
