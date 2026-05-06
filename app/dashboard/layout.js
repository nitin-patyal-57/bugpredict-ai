"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, GitBranch, Activity, 
  Users, Settings, Bell, ShieldAlert, Search
} from "lucide-react";

export default function DashboardLayout({ children }) {
  const pathname = usePathname();

  const navLinks = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "Repositories", href: "/dashboard/repositories", icon: GitBranch },
    { name: "Predictions", href: "/dashboard/predictions", icon: Activity },
    { name: "Team", href: "/dashboard/team", icon: Users },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-[#0A0A0F] text-[#F8F8FF] overflow-hidden">
      
      {/* LEFT SIDEBAR */}
      <aside className="w-64 border-r border-[#1E1E2E] bg-[#111118] flex-col hidden md:flex z-20">
        <div className="h-16 flex items-center px-6 border-b border-[#1E1E2E]">
          <Link href="/" className="flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-violet-500" />
            <span className="font-bold text-lg tracking-tight">BugPredict<span className="text-violet-400">.ai</span></span>
          </Link>
        </div>
        
        <div className="p-4">
          <button className="w-full flex items-center justify-between bg-[#1A1A24] border border-[#2A2A35] hover:border-violet-500/50 px-3 py-2 rounded-lg transition-colors text-sm text-[#9CA3AF]">
            <span className="flex items-center gap-2"><Search className="w-4 h-4" /> Search PRs...</span>
            <kbd className="hidden lg:inline-flex items-center gap-1 font-mono text-[10px] bg-[#111118] px-1.5 py-0.5 rounded border border-[#2A2A35]">⌘K</kbd>
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link 
                key={link.name} 
                href={link.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive 
                    ? "bg-violet-600/10 text-violet-400" 
                    : "text-[#9CA3AF] hover:bg-[#1A1A24] hover:text-white"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-violet-400" : "text-[#9CA3AF]"}`} />
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* User Profile Snippet */}
        <div className="p-4 border-t border-[#1E1E2E] bg-[#111118]">
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-[#1A1A24] cursor-pointer transition">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center font-bold text-xs border border-violet-400/20">
              JS
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold truncate text-white">John Smith</p>
              <p className="text-xs text-violet-400 truncate">Pro Plan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col h-screen relative">
        {/* Top Header */}
        <header className="h-16 border-b border-[#1E1E2E] bg-[#0A0A0F] flex items-center justify-between px-8 shrink-0 z-10">
          <h1 className="text-xl font-bold">
            {navLinks.find(l => l.href === pathname)?.name || "Dashboard"}
          </h1>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-full hover:bg-[#1A1A24] transition text-[#9CA3AF] hover:text-white">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0A0A0F]"></span>
            </button>
            <Link href="/demo" className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition shadow-lg shadow-violet-500/20">
              Analyze New PR
            </Link>
          </div>
        </header>

        {/* Scrollable Page Content */}
        <div className="flex-1 overflow-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}