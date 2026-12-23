"use client";

import Link from "next/link";
import { useApp } from "@/components/store";
import { Button, Card, Progress, Ring, Stat, cn } from "@/components/ui";
import { BarChart } from "@/components/charts";
import { ACADEMIES } from "@/content/academies";
import { CATEGORY_LABELS } from "@/lib/types";
import {
  ArrowRight, BookOpen, Check, ChevronRight, Crown, Droplets, Flame,
  Sparkles, TrendingUp, Wind, Zap,
} from "lucide-react";

const FACULTY_ICONS: Record<string, string> = {
  detective: "◉", psychology: "◈", fitness: "▲", sports: "➤", mind: "✦", creative: "✎", subjects: "▣",
};

export function Dashboard() {
  const { state, stats, missions, dailySkill, today } = useApp();
  const doneCount = missions.filter((m) => m.done).length;
  const missionPct = Math.round((doneCount / missions.length) * 100);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const firstName = state.user.name.split(" ")[0];

  const readingMinutes = state.activities
    .filter((a) => a.day === today && a.category === "reading")
    .reduce((s, a) => s + (typeof a.meta?.minutes === "number" ? (a.meta.minutes as number) : 0), 0);
  const readingTarget = state.user.profile.readingTarget ?? 20;
  const medDone = state.activities.some((a) => a.day === today && a.category === "meditation");
  const skillDone = state.activities.some((a) => a.day === today && a.category === "skill" && a.refId === dailySkill.id);
  const water = state.mealPlan?.water ?? 0;
  const waterGoal = state.mealPlan?.waterGoal ?? 8;
  const weekDelta = stats.weekXp - stats.prevWeekXp;
  const newProfile = Object.keys(state.user.profile).length === 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight mt-1">
            {greeting}, {firstName}.
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            {doneCount === missions.length
              ? "Every mission complete — today was a full training day."
              : `${doneCount} of ${missions.length} missions complete. ${missions.length - doneCount} to go.`}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-sm font-semibold">{stats.overallTierName}</div>
            <div className="text-xs text-neutral-400">Overall mastery · Level {stats.level}</div>
          </div>
          <Ring value={stats.levelPct} size={64} stroke={5}>
            <div className="text-center">
              <div className="text-sm font-bold leading-none">{stats.level}</div>
              <div className="text-[8px] uppercase tracking-wider text-neutral-400">level</div>
            </div>
          </Ring>
        </div>
      </div>

      {newProfile && (
        <Card className="p-4 flex flex-wrap items-center justify-between gap-3 border-neutral-900">
          <div className="text-sm">
            <b>Welcome to your academy.</b> Set your training levels, schedule and diet preferences so the system can personalize your days.
          </div>
          <Link href="/settings"><Button size="sm">Set up profile <ArrowRight size={13} /></Button></Link>
        </Card>
      )}

      <div className="grid lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">Today's training schedule</div>
                <div className="text-sm text-neutral-500 mt-0.5">Auto-generated from every faculty · adjust start time in Settings</div>
              </div>
              <Link href="/missions" className="text-xs font-medium underline underline-offset-4 text-neutral-700 shrink-0">Missions & history</Link>
            </div>
            <div className="px-5 pb-2"><Progress value={missionPct} /></div>
            <div className="divide-y divide-neutral-100">
              {missions.map((m) => (
                <Link key={m.id} href={m.href} className="flex items-center gap-4 px-5 py-3 hover:bg-neutral-50 transition-colors group">
                  <span className="text-[11px] text-neutral-400 tabular-nums w-16 shrink-0">{m.time}</span>
                  <span className={cn("h-5 w-5 rounded-full border flex items-center justify-center shrink-0", m.done ? "bg-neutral-900 border-neutral-900 text-white" : "border-neutral-300 text-transparent")}>
                    <Check size={11} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className={cn("block text-sm font-medium truncate", m.done && "text-neutral-400 line-through")}>{m.title}</span>
                    <span className="block text-[11px] text-neutral-400 truncate">{CATEGORY_LABELS[m.category]} · +{m.xp} XP</span>
                  </span>
                  <ChevronRight size={15} className="text-neutral-300 group-hover:text-neutral-900 transition-colors shrink-0" />
                </Link>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">Weekly performance</div>
                <div className="text-sm text-neutral-500 mt-0.5">
                  {stats.weekXp} XP this week
                  {stats.prevWeekXp > 0 && (
                    <span className={cn("ml-2 font-medium", weekDelta >= 0 ? "text-neutral-900" : "text-neutral-400")}>
                      {weekDelta >= 0 ? "▲" : "▼"} {Math.abs(weekDelta)} vs last week
                    </span>
                  )}
                </div>
              </div>
              <Link href="/progress" className="text-xs font-medium underline underline-offset-4 text-neutral-700">Full report</Link>
            </div>
            <BarChart data={stats.week.map((d) => ({ label: d.label, value: d.xp }))} />
          </Card>

          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-3">Faculty mastery</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {ACADEMIES.map((a) => {
                const s = stats.byCategory[a.category];
                return (
                  <Link key={a.slug} href={`/academy/${a.slug}`}>
                    <Card hover className="p-4 h-full">
                      <div className="text-lg leading-none text-neutral-300">{FACULTY_ICONS[a.slug] ?? "▣"}</div>
                      <div className="text-sm font-semibold mt-2">{a.short}</div>
                      <div className="text-[11px] text-neutral-400 mt-0.5">{s?.tierName ?? "Novice"} · {s?.xp ?? 0} XP</div>
                      <Progress value={s?.tierPct ?? 0} className="mt-2.5" />
                    </Card>
                  </Link>
                );
              })}
              <Link href="/chess">
                <Card hover className="p-4 h-full">
                  <div className="text-lg leading-none text-neutral-300">♞</div>
                  <div className="text-sm font-semibold mt-2">Chess</div>
                  <div className="text-[11px] text-neutral-400 mt-0.5">{stats.byCategory.chess?.tierName ?? "Novice"} · {stats.byCategory.chess?.xp ?? 0} XP</div>
                  <Progress value={stats.byCategory.chess?.tierPct ?? 0} className="mt-2.5" />
                </Card>
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Card className="p-5 bg-neutral-950 text-white border-neutral-950">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">Today's new skill</span>
              <Sparkles size={15} className="text-neutral-400" />
            </div>
            <div className="text-xl font-semibold tracking-tight mt-2">{dailySkill.title}</div>
            <div className="text-[11px] uppercase tracking-wider text-neutral-400 mt-0.5">{dailySkill.tag} · {dailySkill.minutes} min</div>
            <p className="text-sm text-neutral-300 mt-2.5 leading-relaxed line-clamp-3">{dailySkill.intro}</p>
            <Link href="/daily-skill">
              <Button variant="outline" size="sm" className="mt-4 w-full bg-transparent text-white border-neutral-600 hover:border-white hover:bg-neutral-900">
                {skillDone ? "Review today's skill" : "Learn it now"} <ArrowRight size={13} />
              </Button>
            </Link>
          </Card>

          <Card className="p-5">
            <div className="grid grid-cols-2 gap-4">
              <Stat label="Streak" value={<span className="inline-flex items-center gap-1.5"><Flame size={20} className={stats.streak ? "text-neutral-900" : "text-neutral-300"} />{stats.streak}</span>} sub={`best ${stats.bestStreak} days`} />
              <Stat label="Today" value={`+${stats.todayXp}`} sub={`${stats.todayCount} activities`} />
            </div>
          </Card>

          <Card className="p-5 space-y-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">Daily targets</div>
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="inline-flex items-center gap-2 font-medium"><BookOpen size={14} /> Reading</span>
                <span className="text-xs text-neutral-400">{readingMinutes}/{readingTarget} min</span>
              </div>
              <Progress value={(readingMinutes / readingTarget) * 100} />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-2 font-medium"><Wind size={14} /> Meditation</span>
              {medDone ? <span className="text-xs font-semibold inline-flex items-center gap-1"><Check size={12} /> Done</span> : <Link href="/meditation" className="text-xs underline underline-offset-4 text-neutral-500">Start session</Link>}
            </div>
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="inline-flex items-center gap-2 font-medium"><Droplets size={14} /> Water</span>
                <span className="text-xs text-neutral-400">{water}/{waterGoal} glasses</span>
              </div>
              <Progress value={(water / waterGoal) * 100} />
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">Today's diet plan</span>
              <Link href="/diet" className="text-xs underline underline-offset-4 text-neutral-500">Open</Link>
            </div>
            {state.mealPlan ? (
              <ul className="space-y-1.5">
                {state.mealPlan.meals.map((m) => (
                  <li key={m.slot} className="text-xs text-neutral-600 flex justify-between gap-2">
                    <span className="text-neutral-400 shrink-0">{m.slot}</span>
                    <span className="text-right font-medium truncate">{m.name}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-neutral-400">Generating your balanced plan… open the Diet page.</p>
            )}
          </Card>

          <Card className="p-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-3">Quick start</div>
            <div className="grid grid-cols-2 gap-2">
              <Link href="/academy/mind?tab=games"><Button variant="outline" size="sm" className="w-full"><Zap size={13} /> Brain game</Button></Link>
              <Link href="/chess?tab=puzzles"><Button variant="outline" size="sm" className="w-full"><Crown size={13} /> Puzzle</Button></Link>
              <Link href="/academy/fitness?tab=routine"><Button variant="outline" size="sm" className="w-full"><TrendingUp size={13} /> Routine</Button></Link>
              <Link href="/coach"><Button variant="outline" size="sm" className="w-full"><Sparkles size={13} /> Coach</Button></Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
