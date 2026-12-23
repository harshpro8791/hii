"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Drill } from "@/lib/types";
import { Button, Card, Ring, cn } from "@/components/ui";
import { CheckCircle2, Pause, Play, SkipForward, X } from "lucide-react";

function beep(freq = 880, dur = 0.12, vol = 0.15) {
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur + 0.02);
    setTimeout(() => ctx.close().catch(() => {}), (dur + 0.2) * 1000);
  } catch { /* audio unavailable */ }
}

export function DrillPlayer({
  title,
  drills,
  restSeconds = 15,
  onFinish,
  onExit,
  finishXp,
}: {
  title: string;
  drills: Drill[];
  restSeconds?: number;
  onFinish?: () => void | Promise<void>;
  onExit: () => void;
  finishXp?: number;
}) {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<"ready" | "work" | "rest" | "done">("ready");
  const [left, setLeft] = useState(drills[0]?.seconds ?? 30);
  const [running, setRunning] = useState(false);
  const [saved, setSaved] = useState(false);
  const finishedRef = useRef(false);

  const finish = useCallback(async () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setPhase("done");
    setRunning(false);
    beep(1046, 0.4, 0.2);
    if (onFinish) {
      await onFinish();
      setSaved(true);
    } else {
      setSaved(true);
    }
  }, [onFinish]);

  useEffect(() => {
    if (!running || phase === "ready" || phase === "done") return;
    const t = setInterval(() => {
      setLeft((l) => {
        if (l <= 1) {
          // phase transition
          if (phase === "work") {
            if (idx + 1 >= drills.length) {
              void finish();
              return 0;
            }
            if (restSeconds > 0) {
              setPhase("rest");
              beep(660, 0.2);
              return restSeconds;
            }
            setIdx((i) => i + 1);
            beep(880, 0.2);
            return drills[idx + 1].seconds;
          }
          // rest → next work
          setIdx((i) => i + 1);
          setPhase("work");
          beep(880, 0.25);
          return drills[idx + 1].seconds;
        }
        if (l <= 4) beep(700, 0.07, 0.08);
        return l - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running, phase, idx, drills, restSeconds, finish]);

  function start() {
    setPhase("work");
    setLeft(drills[0].seconds);
    setRunning(true);
    beep(880, 0.2);
  }

  function skip() {
    if (phase === "work") {
      if (idx + 1 >= drills.length) { void finish(); return; }
      if (restSeconds > 0) { setPhase("rest"); setLeft(restSeconds); return; }
    }
    if (idx + 1 < drills.length) {
      setIdx(idx + 1);
      setPhase("work");
      setLeft(drills[idx + 1].seconds);
    } else void finish();
  }

  const drill = drills[Math.min(idx, drills.length - 1)];
  const total = phase === "rest" ? restSeconds : drill.seconds;
  const pct = phase === "ready" ? 0 : phase === "done" ? 100 : ((total - left) / total) * 100;

  if (phase === "done") {
    return (
      <Card className="p-8 text-center">
        <CheckCircle2 size={30} className="mx-auto" />
        <div className="text-xl font-semibold tracking-tight mt-3">Session complete</div>
        <p className="text-sm text-neutral-500 mt-1">{drills.length} drills finished{finishXp ? ` · +${finishXp} XP ${saved ? "saved" : "saving…"}` : ""}.</p>
        <p className="text-xs text-neutral-400 mt-2">Hydrate. The adaptation happens in the recovery you're about to take.</p>
        <Button variant="outline" className="mt-5" onClick={onExit}>Done</Button>
      </Card>
    );
  }

  return (
    <Card className="p-6 sm:p-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">{title}</div>
          <div className="text-sm text-neutral-500 mt-0.5">Drill {Math.min(idx + 1, drills.length)} of {drills.length}</div>
        </div>
        <button onClick={onExit} className="p-2 rounded-lg hover:bg-neutral-100 cursor-pointer" aria-label="Exit session"><X size={16} /></button>
      </div>

      <div className="flex gap-1.5 mb-6">
        {drills.map((_, i) => (
          <div key={i} className={cn("h-1.5 flex-1 rounded-full", i < idx || (i === idx && phase === "rest") ? "bg-neutral-900" : i === idx ? "bg-neutral-400" : "bg-neutral-200")} />
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        <Ring value={pct} size={150} stroke={7}>
          <div className="text-center">
            <div className="text-4xl font-semibold tabular-nums tracking-tight">{phase === "ready" ? drills[0].seconds : left}</div>
            <div className={cn("text-[10px] uppercase tracking-[0.18em] mt-0.5", phase === "rest" ? "text-neutral-400" : "text-neutral-500")}>
              {phase === "ready" ? "ready" : phase === "rest" ? "rest" : "work"}
            </div>
          </div>
        </Ring>
        <div className="flex-1 text-center sm:text-left">
          {phase === "rest" ? (
            <>
              <div className="text-lg font-semibold tracking-tight">Rest & breathe</div>
              <p className="text-sm text-neutral-500 mt-1">Shake it out, sip water. Next up: <b className="text-neutral-900">{drills[idx + 1]?.name}</b></p>
            </>
          ) : (
            <>
              <div className="text-lg font-semibold tracking-tight">{drill.name}</div>
              {drill.kind && <span className="inline-block rounded-full bg-neutral-100 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-neutral-500 mt-1">{drill.kind}</span>}
              <p className="text-sm text-neutral-600 mt-2 leading-relaxed">{drill.instruction}</p>
            </>
          )}
          <div className="flex items-center justify-center sm:justify-start gap-2 mt-4">
            {phase === "ready" ? (
              <Button onClick={start}><Play size={15} /> Start session</Button>
            ) : (
              <>
                <Button variant="outline" onClick={() => setRunning((r) => !r)}>
                  {running ? <><Pause size={14} /> Pause</> : <><Play size={14} /> Resume</>}
                </Button>
                <Button variant="ghost" onClick={skip}><SkipForward size={14} /> Skip</Button>
              </>
            )}
          </div>
        </div>
      </div>
      <p className="text-[11px] text-neutral-400 mt-5">Audio cues count down the last 3 seconds and mark each transition. Stop any drill that causes sharp pain — the timer is a guide, your body is the authority.</p>
    </Card>
  );
}
