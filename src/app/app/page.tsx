import { Activity, Shield, AlertTriangle, ChevronRight, ArrowUpRight, Globe, Lock, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col md:row items-start justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tighter mb-2">SYSTEM OVERVIEW</h2>
          <p className="text-carbon-400 text-sm">Security posture for <span className="text-carbon-100 font-bold">petecurrey.com</span></p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-amber text-graphite font-bold text-xs rounded-sm hover:neon-glow-amber transition-all uppercase tracking-widest">
            New Scan
          </button>
          <button className="px-4 py-2 border border-white/10 hover:bg-white/5 text-xs rounded-sm transition-all uppercase tracking-widest font-bold">
            Report Log
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard label="Security Score" value="84" subValue="+2 pts" trend="up" />
        <StatCard label="Assets Monitored" value="12" subValue="3 critical" />
        <StatCard label="Last Attack" value="2h ago" subValue="Blocked" trend="neutral" />
        <StatCard label="Risk Level" value="LOW" subValue="Standard" trend="neutral" />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Activity Feed */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 border border-white/5 bg-white/[0.02] rounded-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-sm font-mono font-bold uppercase tracking-widest flex items-center gap-2">
                <Activity className="w-4 h-4 text-amber" />
                Live Protection Log
              </h3>
              <button className="text-[10px] font-mono text-carbon-500 hover:text-amber uppercase">View All</button>
            </div>
            
            <div className="space-y-4">
              <LogItem 
                time="14:22:04" 
                event="Blocked Brute Force" 
                source="IP: 182.16.4.2" 
                status="MITIGATED" 
                severity="HIGH" 
              />
              <LogItem 
                time="12:05:12" 
                event="Surface Scan Complete" 
                source="Crawler: UK_NODE_04" 
                status="SUCCESS" 
                severity="LOW" 
              />
              <LogItem 
                time="09:15:33" 
                event="Configuration Change" 
                source="User: admin" 
                status="LOGGED" 
                severity="INFO" 
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 border border-white/5 bg-white/[0.02] rounded-sm">
              <h3 className="text-sm font-mono font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                <Globe className="w-4 h-4 text-cyan" />
                Infrastructure
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-black/20 border border-white/5 rounded-sm">
                  <div className="flex items-center gap-3">
                    <Cpu className="w-4 h-4 text-carbon-500" />
                    <span className="text-xs font-mono">Production VPS</span>
                  </div>
                  <span className="text-[10px] font-mono text-cyan">HEALTHY</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-black/20 border border-white/5 rounded-sm">
                  <div className="flex items-center gap-3">
                    <Lock className="w-4 h-4 text-carbon-500" />
                    <span className="text-xs font-mono">Auth Server</span>
                  </div>
                  <span className="text-[10px] font-mono text-cyan">SECURE</span>
                </div>
              </div>
            </div>

            <div className="p-6 border border-white/5 bg-white/[0.02] rounded-sm">
              <h3 className="text-sm font-mono font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber" />
                Compliance
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-carbon-400">Cyber Essentials</span>
                  <span className="text-[10px] font-mono text-amber">92% COMPLETE</span>
                </div>
                <div className="w-full h-1.5 bg-carbon-800 rounded-full overflow-hidden">
                  <div className="w-[92%] h-full bg-amber" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar / Recommendations */}
        <div className="space-y-6">
          <div className="p-6 border border-amber/20 bg-amber/5 rounded-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 opacity-10">
              <AlertTriangle className="w-32 h-32 text-amber -mr-8 -mt-8" />
            </div>
            <div className="relative z-10">
              <h3 className="font-bold mb-4">Recommended Actions</h3>
              <div className="space-y-4">
                <ActionItem title="Rotate SSH Keys" priority="HIGH" />
                <ActionItem title="Update Nginx Version" priority="MEDIUM" />
                <ActionItem title="Enable MFA for 'dev_user'" priority="CRITICAL" />
              </div>
            </div>
          </div>

          <div className="p-6 border border-white/5 bg-white/[0.02] rounded-sm">
            <h3 className="text-sm font-mono font-bold uppercase tracking-widest mb-6">Threat Intelligence</h3>
            <p className="text-xs text-carbon-500 leading-relaxed mb-6">
              Active ransomware campaign targeting UK logistics firms detected. Virtual patching applied to your infrastructure.
            </p>
            <button className="text-xs font-bold text-amber flex items-center gap-1 hover:underline">
              READ FULL ADVISORY <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, subValue, trend }: { label: string; value: string; subValue: string; trend?: "up" | "down" | "neutral" }) {
  return (
    <div className="p-6 border border-white/5 bg-white/[0.02] rounded-sm">
      <p className="text-[10px] font-mono text-carbon-500 uppercase tracking-widest mb-4">{label}</p>
      <p className="text-3xl font-bold mb-1">{value}</p>
      <p className={cn(
        "text-[10px] font-mono uppercase tracking-widest font-bold",
        trend === "up" ? "text-cyan" : trend === "down" ? "text-red" : "text-carbon-500"
      )}>
        {subValue}
      </p>
    </div>
  );
}

function LogItem({ time, event, source, status, severity }: any) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0 group hover:bg-white/[0.02] transition-all px-2 -mx-2">
      <div className="flex items-center gap-4">
        <span className="text-[10px] font-mono text-carbon-600">{time}</span>
        <div>
          <p className="text-xs font-bold text-carbon-100">{event}</p>
          <p className="text-[10px] font-mono text-carbon-500">{source}</p>
        </div>
      </div>
      <div className="text-right">
        <span className={cn(
          "text-[10px] font-mono font-bold uppercase tracking-widest",
          severity === "CRITICAL" || severity === "HIGH" ? "text-red" : severity === "INFO" ? "text-cyan" : "text-amber"
        )}>
          {status}
        </span>
      </div>
    </div>
  );
}

function ActionItem({ title, priority }: any) {
  return (
    <div className="flex items-center justify-between text-xs p-3 bg-black/40 border border-white/5 rounded-sm hover:border-amber/50 transition-all cursor-pointer group">
      <span className="font-medium">{title}</span>
      <span className={cn(
        "text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded-sm",
        priority === "CRITICAL" ? "bg-red text-white" : priority === "HIGH" ? "bg-amber text-graphite" : "bg-carbon-800 text-carbon-400"
      )}>
        {priority}
      </span>
    </div>
  );
}
