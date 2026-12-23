"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Target, Sparkles, Search, Users, Dumbbell, Zap, Brain,
  Crown, PenTool, GraduationCap, BookOpen, Wind, UtensilsCrossed, Bot,
  TrendingUp, Settings, Menu, X, Flame,
} from "lucide-react";
import { useApp } from "@/components/store";
import { cn, Ring } from "@/components/ui";

const NAV = [
  {
    group: "Overview",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/missions", label: "Daily Missions", icon: Target },
      { href: "/daily-skill", label: "Daily Skill", icon: Sparkles },
    ],
  },
  {
    group: "Academies",
    items: [
      { href: "/academy/detective", label: "Detective", icon: Search },
      { href: "/academy/psychology", label: "Psychology", icon: Users },
      { href: "/academy/fitness", label: "Physical Training", icon: Dumbbell },
      { href: "/academy/sports", label: "Sports", icon: Zap },
      { href: "/academy/mind", label: "Mind Training", icon: Brain },
      { href: "/chess", label: "Chess", icon: Crown },
      { href: "/academy/creative", label: "Creative Skills", icon: PenTool },
      { href: "/academy/subjects", label: "All Subjects", icon: GraduationCap },
    ],
  },
  {
    group: "Lifestyle",
    items: [
      { href: "/library", label: "Library", icon: BookOpen },
      { href: "/meditation", label: "Meditation", icon: Wind },
      { href: "/diet", label: "Diet Planner", icon: UtensilsCrossed },
    ],
  },
  {
    group: "System",
    items: [
      { href: "/coach", label: "AI Coach", icon: Bot },
      { href: "/progress", label: "Progress", icon: TrendingUp },
      { href: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
      {NAV.map((g) => (
        <div key={g.group}>
          <div className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
            {g.group}
          </div>
          <div className="space-y-0.5">
            {g.items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors",
                    active ? "bg-neutral-950 text-white" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                  )}
                >
                  <Icon size={16} strokeWidth={active ? 2.2 : 1.8} />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

function Brand() {
  return (
    <Link href="/dashboard" className="flex items-center gap-3 px-6 py-5 border-b border-neutral-100">
      <img src="/logo.png" alt="Athenaeum logo" className="h-9 w-9 rounded-xl shrink-0" />
      <div>
        <div className="text-[13px] font-semibold tracking-[0.28em] text-neutral-900">ATHENAEUM</div>
        <div className="text-[9px] uppercase tracking-[0.18em] text-neutral-400">Personal Mastery Academy</div>
      </div>
    </Link>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const { state, stats } = useApp();
  const [open, setOpen] = useState(false);
  const dateStr = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <div className="min-h-screen bg-white">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col border-r border-neutral-200 bg-white z-40">
        <Brand />
        <NavLinks />
        <div className="border-t border-neutral-100 p-4 flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center text-sm font-semibold text-neutral-700 shrink-0">
            {state.user.name.slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium truncate">{state.user.name}</div>
            <div className="text-[11px] text-neutral-400 truncate">Level {stats.level} · {stats.overallTierName}</div>
          </div>
          <Link href="/settings" className="p-2 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100" title="Profile settings">
            <Settings size={16} />
          </Link>
        </div>
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-neutral-950/40 modal-fade" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-white flex flex-col modal-pop shadow-2xl">
            <div className="flex items-center justify-between pr-3">
              <Brand />
              <button onClick={() => setOpen(false)} className="p-2 rounded-lg hover:bg-neutral-100 cursor-pointer" aria-label="Close menu">
                <X size={18} />
              </button>
            </div>
            <NavLinks onNavigate={() => setOpen(false)} />
            <div className="border-t border-neutral-100 p-4 flex items-center justify-between">
              <div className="text-sm font-medium">{state.user.name}</div>
              <span className="text-xs text-neutral-400">Level {stats.level} · auto-saved</span>
            </div>
          </aside>
        </div>
      )}

      {/* Main column */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-neutral-200">
          <div className="flex items-center gap-3 px-4 sm:px-8 h-14">
            <button className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-neutral-100 cursor-pointer" onClick={() => setOpen(true)} aria-label="Open menu">
              <Menu size={20} />
            </button>
            <div className="text-xs text-neutral-400 font-medium hidden sm:block">{dateStr}</div>
            <div className="flex-1" />
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-semibold" title="Learning streak">
                <Flame size={14} className={stats.streak > 0 ? "text-neutral-900" : "text-neutral-300"} />
                {stats.streak} <span className="hidden sm:inline text-neutral-400 font-normal">day streak</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-semibold" title="Experience points">
                {stats.totalXp.toLocaleString()} <span className="text-neutral-400 font-normal">XP</span>
              </div>
              <Ring value={stats.levelPct} size={36} stroke={3.5}>
                <span className="text-[10px] font-bold">{stats.level}</span>
              </Ring>
            </div>
          </div>
        </header>
        <main className="px-4 sm:px-8 py-6 sm:py-8 max-w-6xl mx-auto page-enter" key={usePathname()}>
          {children}
        </main>
      </div>
    </div>
  );
}
