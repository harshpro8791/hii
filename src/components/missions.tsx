"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useApp } from "@/components/store";
import { Button, Card, Empty, PageHeader, Progress, cn } from "@/components/ui";
import { CATEGORY_LABELS, addDays, todayKey } from "@/lib/types";
import { Check, ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";

export function MissionsView() {
  const { state, missions, today, rerollMissions } = useApp();
  const [month, setMonth] = useState(() => today.slice(0, 7));
  const [selectedDay, setSelectedDay] = useState<string>(today);

  const byDay = useMemo(() => {
    const m = new Map<string, typeof state.activities>();
    for (const a of state.activities) {
      const arr = m.get(a.day) ?? [];
      arr.push(a);
      m.set(a.day, arr);
    }
    return m;
  }, [state.activities]);

  const doneCount = missions.filter((m) => m.done).length;
  const pct = Math.round((doneCount / missions.length) * 100);

  const [y, mo] = month.split("-").map(Number);
  const first = new Date(y, mo - 1, 1);
  const daysInMonth = new Date(y, mo, 0).getDate();
  const leadBlanks = (first.getDay() + 6) % 7; // Monday-first
  const monthLabel = first.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  function shiftMonth(n: number) {
    const d = new Date(y, mo - 1 + n, 1);
    setMonth(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
  }

  const dayActs = byDay.get(selectedDay) ?? [];

  return (
    <div>
      <PageHeader
        kicker="Overview"
        title="Daily Missions"
        sub="A fresh, deterministic set from every faculty — one detective task, one psychology lesson, physical drill, brain game, chess puzzle, creative exercise, new skill, reading and meditation."
        right={
          <Button variant="outline" onClick={rerollMissions}>
            <RefreshCw size={14} /> Regenerate today's set
          </Button>
        }
      />

      <div className="grid lg:grid-cols-[1fr_360px] gap-6 items-start">
        <Card>
          <div className="px-5 pt-5 pb-3 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">{doneCount}/{missions.length} complete</div>
              <div className="text-xs text-neutral-400 mt-0.5">Missions complete when the underlying activity is logged — no empty checkboxes.</div>
            </div>
            <div className="text-2xl font-semibold tabular-nums">{pct}%</div>
          </div>
          <div className="px-5 pb-3"><Progress value={pct} /></div>
          <div className="divide-y divide-neutral-100">
            {missions.map((m) => (
              <div key={m.id} className="flex items-start gap-4 px-5 py-4">
                <span className={cn("mt-0.5 h-5 w-5 rounded-full border flex items-center justify-center shrink-0", m.done ? "bg-neutral-900 border-neutral-900 text-white" : "border-neutral-300 text-transparent")}>
                  <Check size={11} />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={cn("text-sm font-semibold", m.done && "text-neutral-400 line-through")}>{m.title}</span>
                    <span className="text-[10px] uppercase tracking-wider text-neutral-400 border border-neutral-200 rounded-full px-2 py-0.5">{CATEGORY_LABELS[m.category]}</span>
                  </div>
                  <p className="text-xs text-neutral-500 mt-1">{m.description}</p>
                  <div className="text-[11px] text-neutral-400 mt-1.5">Suggested {m.time} · +{m.xp} XP</div>
                </div>
                {!m.done && (
                  <Link href={m.href} className="shrink-0"><Button size="sm" variant="outline">Start</Button></Link>
                )}
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <button onClick={() => shiftMonth(-1)} className="p-1.5 rounded-lg hover:bg-neutral-100 cursor-pointer" aria-label="Previous month"><ChevronLeft size={16} /></button>
              <div className="text-sm font-semibold">{monthLabel}</div>
              <button onClick={() => shiftMonth(1)} className="p-1.5 rounded-lg hover:bg-neutral-100 cursor-pointer" aria-label="Next month"><ChevronRight size={16} /></button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-neutral-400 mb-1">
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <div key={i}>{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: leadBlanks }, (_, i) => <div key={`b${i}`} />)}
              {Array.from({ length: daysInMonth }, (_, i) => {
                const day = `${month}-${String(i + 1).padStart(2, "0")}`;
                const acts = byDay.get(day) ?? [];
                const isToday = day === today;
                const isSel = day === selectedDay;
                const intensity = Math.min(1, acts.length / 6);
                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={cn(
                      "aspect-square rounded-lg text-xs flex flex-col items-center justify-center gap-0.5 cursor-pointer border transition-all",
                      isSel ? "border-neutral-900" : "border-transparent hover:border-neutral-300",
                      isToday && "font-bold"
                    )}
                    style={{ background: acts.length ? `rgba(10,10,10,${0.06 + intensity * 0.8})` : undefined, color: intensity > 0.55 ? "#fff" : undefined }}
                  >
                    {i + 1}
                    {acts.length > 0 && <span className="text-[8px] opacity-70">{acts.length}</span>}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-neutral-400 mt-3">Darker days = more completed training. Tap a day for its history.</p>
          </Card>

          <Card className="p-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-3">
              {selectedDay === today ? "Today" : selectedDay} · {dayActs.length} activities
            </div>
            {dayActs.length === 0 ? (
              <Empty title="No training logged" sub={selectedDay > today ? "This day hasn't happened yet." : "Rest days are part of training too."} />
            ) : (
              <ul className="space-y-2.5">
                {dayActs.map((a) => (
                  <li key={a.id} className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{a.title}</div>
                      <div className="text-[11px] text-neutral-400">{CATEGORY_LABELS[a.category] ?? a.category}{a.score != null ? ` · score ${a.score}` : ""}</div>
                    </div>
                    <span className="text-xs font-semibold shrink-0">+{a.xp}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
