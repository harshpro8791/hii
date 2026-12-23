"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Button, Card, Chip, Select, cn } from "@/components/ui";
import { useApp } from "@/components/store";
import { buildRoutine } from "@/content/training";
import { hashString } from "@/lib/daily";
import type { Level } from "@/lib/types";
import { CheckCircle2, ShieldAlert, Timer, Play, Pause, RotateCcw } from "lucide-react";
import { DrillPlayer } from "@/components/drill-player";
import { routineToDrills } from "@/content/moves";

export function RoutineView() {
  const { state, today, completeActivity, updateProfile } = useApp();
  const [guided, setGuided] = useState(false);
  const level: Level = state.user.profile.fitnessLevel ?? "beginner";
  const items = useMemo(() => buildRoutine(level, hashString(`routine:${today}:${level}`)), [level, today]);
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const [rpe, setRpe] = useState(6);
  const [saved, setSaved] = useState(false);
  const [rest, setRest] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const doneToday = state.activities.some((a) => a.day === today && a.category === "fitness" && a.refId === "daily-routine");
  const needed = Math.ceil(items.length * 0.6);

  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => {
        setRest((r) => {
          if (r <= 1) {
            setRunning(false);
            return 0;
          }
          return r - 1;
        });
      }, 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [running]);

  async function complete(full = false) {
    const ok = await completeActivity({
      category: "fitness",
      refId: "daily-routine",
      title: `Physical routine (${level})`,
      xp: doneToday ? 20 : 40,
      meta: { rpe, completed: full ? items.length : checked.size, total: items.length, level, guided: full },
    });
    setSaved(ok);
  }

  if (guided) {
    return (
      <DrillPlayer
        title={`Guided ${level} routine`}
        drills={routineToDrills(items)}
        restSeconds={20}
        finishXp={doneToday ? 20 : 40}
        onExit={() => setGuided(false)}
        onFinish={() => complete(true)}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2.5 rounded-xl border border-neutral-300 bg-neutral-50 px-4 py-3 text-xs text-neutral-600">
        <ShieldAlert size={16} className="shrink-0 mt-0.5" />
        <span>
          Warm up 3–5 minutes first. Stay in pain-free ranges; stop any exercise when form breaks. This is general
          training education — get professional clearance for injuries or medical conditions.
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Level</span>
          {(["beginner", "intermediate", "advanced"] as Level[]).map((l) => (
            <Chip key={l} active={level === l} onClick={() => updateProfile({ ...state.user.profile, fitnessLevel: l })}>
              {l}
            </Chip>
          ))}
          <Button size="sm" onClick={() => setGuided(true)} className="ml-2"><Play size={13} /> Guided session</Button>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Timer size={15} className="text-neutral-400" />
          <span className="tabular-nums font-semibold w-12">{rest}s rest</span>
          <Button size="sm" variant="outline" onClick={() => { if (!running && rest === 0) setRest(60); setRunning((r) => !r); }}>
            {running ? <Pause size={13} /> : <Play size={13} />} {running ? "Pause" : rest > 0 ? "Resume" : "60s"}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => { setRunning(false); setRest(0); }}><RotateCcw size={13} /></Button>
        </div>
      </div>

      <Card className="divide-y divide-neutral-100">
        {items.map((item, i) => (
          <label key={item.exercise.id} className={cn("flex items-start gap-3.5 p-4 cursor-pointer transition-colors", checked.has(i) && "bg-neutral-50")}>
            <input
              type="checkbox"
              checked={checked.has(i)}
              onChange={(e) => {
                const next = new Set(checked);
                if (e.target.checked) next.add(i); else next.delete(i);
                setChecked(next);
              }}
              className="mt-1 h-4 w-4 accent-neutral-900"
            />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className={cn("text-sm font-semibold", checked.has(i) && "line-through text-neutral-400")}>{item.exercise.name}</span>
                <span className="text-xs font-medium text-neutral-500">{item.dose}</span>
                <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] uppercase tracking-wider text-neutral-500">{item.exercise.kind}</span>
              </div>
              <p className="text-xs text-neutral-500 mt-1">{item.exercise.cue}</p>
              <p className="text-[11px] text-neutral-400 mt-0.5">Safety: {item.exercise.safe}</p>
            </div>
          </label>
        ))}
      </Card>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Effort (RPE)</span>
          <Select value={rpe} onChange={(e) => setRpe(Number(e.target.value))} className="w-28">
            {[5, 6, 7, 8, 9].map((n) => <option key={n} value={n}>{n} / 10</option>)}
          </Select>
        </div>
        <div className="flex-1" />
        {saved ? (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium"><CheckCircle2 size={15} /> Routine logged{doneToday ? "" : " — +40 XP"}</span>
        ) : (
          <Button onClick={() => complete()} disabled={checked.size < needed}>
            {doneToday ? "Log second session (+20 XP)" : "Complete routine (+40 XP)"}
          </Button>
        )}
      </div>
      {checked.size < needed && !saved && (
        <p className="text-xs text-neutral-400 text-right">Check off at least {needed} of {items.length} exercises to log the session.</p>
      )}
    </div>
  );
}
