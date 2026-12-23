"use client";

import { useApp } from "@/components/store";
import { Card, PageHeader, Progress, Ring, Stat, cn } from "@/components/ui";
import { BarChart, LineChart } from "@/components/charts";
import { CATEGORY_LABELS } from "@/lib/types";
import { Award, Lock, TrendingUp } from "lucide-react";

const CORE = ["detective", "psychology", "fitness", "sports", "mind", "chess", "creative", "subjects", "skill", "reading", "meditation"];

export function ProgressView() {
  const { state, stats } = useApp();
  const recent = [...state.activities].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 14);
  const earned = stats.badges.filter((b) => b.earned);

  return (
    <div>
      <PageHeader
        kicker="System"
        title="Progress & Mastery"
        sub="Everything here reflects completed learning — lessons passed, games scored, cases solved, sessions finished. Opening the app earns nothing; training earns everything."
        right={
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm font-semibold">{stats.overallTierName}</div>
              <div className="text-xs text-neutral-400">overall mastery</div>
            </div>
            <Ring value={stats.levelPct} size={64} stroke={5}>
              <div className="text-center">
                <div className="text-sm font-bold leading-none">{stats.level}</div>
                <div className="text-[8px] uppercase text-neutral-400">LVL</div>
              </div>
            </Ring>
          </div>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6 stagger">
        <Card className="p-5"><Stat label="Total XP" value={stats.totalXp.toLocaleString()} sub={`${stats.levelInto}/${stats.levelNeed} to level ${stats.level + 1}`} /></Card>
        <Card className="p-5"><Stat label="Streak" value={stats.streak} sub={`best ever ${stats.bestStreak} days`} /></Card>
        <Card className="p-5"><Stat label="Active days" value={stats.activeDays} sub="days with completed training" /></Card>
        <Card className="p-5"><Stat label="Badges" value={`${earned.length}/${stats.badges.length}`} sub="achievements earned" /></Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">This week</div>
            <div className="text-xs text-neutral-500">{stats.weekXp} XP · {stats.week.reduce((s, d) => s + d.count, 0)} activities</div>
          </div>
          <BarChart data={stats.week.map((d) => ({ label: d.label, value: d.xp }))} />
        </Card>
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">30-day trend</div>
            <div className="text-xs text-neutral-500 inline-flex items-center gap-1">
              <TrendingUp size={13} />
              {stats.weekXp >= stats.prevWeekXp ? "+" : ""}{stats.weekXp - stats.prevWeekXp} XP vs prior week
            </div>
          </div>
          <LineChart values={stats.month.map((d) => d.xp)} />
        </Card>
      </div>

      <Card className="mb-6">
        <div className="px-5 pt-5 pb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">Skill-wise mastery</div>
        <div className="divide-y divide-neutral-100">
          {CORE.map((cat) => {
            const s = stats.byCategory[cat];
            return (
              <div key={cat} className="flex items-center gap-4 px-5 py-3.5">
                <div className="w-32 sm:w-40 shrink-0">
                  <div className="text-sm font-semibold">{CATEGORY_LABELS[cat] ?? cat}</div>
                  <div className="text-[11px] text-neutral-400">{s?.tierName ?? "Novice"}</div>
                </div>
                <div className="flex-1"><Progress value={s?.tierPct ?? 0} /></div>
                <div className="text-xs text-neutral-500 tabular-nums w-20 text-right shrink-0">{s?.xp ?? 0} XP</div>
                <div className="hidden sm:block text-xs text-neutral-400 w-24 text-right shrink-0">
                  {s?.count ?? 0} activities{s?.avgScore != null ? ` · ${s.avgScore}% avg` : ""}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="mb-6">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-3">Achievement badges</div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 stagger">
          {stats.badges.map((b) => (
            <Card key={b.id} className={cn("p-4", !b.earned && "opacity-50")}>
              <div className={cn("h-9 w-9 rounded-full flex items-center justify-center", b.earned ? "bg-neutral-950 text-white" : "bg-neutral-100 text-neutral-400")}>
                {b.earned ? <Award size={16} /> : <Lock size={14} />}
              </div>
              <div className="text-sm font-semibold mt-2.5">{b.title}</div>
              <div className="text-[11px] text-neutral-400 mt-0.5 leading-snug">{b.desc}</div>
            </Card>
          ))}
        </div>
      </div>

      <Card>
        <div className="px-5 pt-5 pb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">Achievement history</div>
        {recent.length === 0 ? (
          <div className="px-5 pb-6 text-sm text-neutral-400">Your completed activities will appear here — start with today's missions.</div>
        ) : (
          <div className="divide-y divide-neutral-100">
            {recent.map((a) => (
              <div key={a.id} className="flex items-center gap-4 px-5 py-3">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{a.title}</div>
                  <div className="text-[11px] text-neutral-400">{CATEGORY_LABELS[a.category] ?? a.category} · {a.day}{a.score != null ? ` · score ${a.score}/100` : ""}</div>
                </div>
                <div className="text-sm font-semibold shrink-0">+{a.xp} XP</div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
