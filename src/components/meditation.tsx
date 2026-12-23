"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button, Card, Chip, PageHeader, Ring, Stat, cn } from "@/components/ui";
import { useApp } from "@/components/store";
import { MEDITATION_SESSIONS, type MeditationSession } from "@/content/lifestyle";
import { CheckCircle2, Pause, Play, RotateCcw, Volume2, VolumeX, Wind } from "lucide-react";

function bell() {
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 528;
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.5);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 2.6);
    setTimeout(() => ctx.close().catch(() => {}), 3000);
  } catch { /* audio unavailable */ }
}

function Player({ session, onExit }: { session: MeditationSession; onExit: () => void }) {
  const { completeActivity } = useApp();
  const total = session.minutes * 60;
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [voice, setVoice] = useState(false);
  const [done, setDone] = useState(false);
  const spokenRef = useRef(-1);

  const lineIdx = useMemo(() => {
    let idx = -1;
    session.script.forEach((l, i) => { if (l.at <= elapsed) idx = i; });
    return idx;
  }, [elapsed, session.script]);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (elapsed >= total && !done) {
      setDone(true);
      setRunning(false);
      bell();
      if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
      completeActivity({
        category: "meditation",
        refId: session.id,
        title: `Meditation — ${session.title}`,
        xp: 20 + session.minutes * 2,
        meta: { minutes: session.minutes },
      });
    }
  }, [elapsed, total, done, session, completeActivity]);

  useEffect(() => {
    if (!voice || !running || lineIdx < 0 || lineIdx === spokenRef.current) return;
    spokenRef.current = lineIdx;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(session.script[lineIdx].text);
      u.rate = 0.88;
      u.pitch = 1;
      window.speechSynthesis.speak(u);
    }
  }, [lineIdx, voice, running, session.script]);

  useEffect(() => {
    if (!running && typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, [running]);

  useEffect(() => () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  const remaining = Math.max(0, total - elapsed);
  const mm = Math.floor(remaining / 60);
  const ss = String(remaining % 60).padStart(2, "0");
  const pct = (elapsed / total) * 100;

  return (
    <Card className="p-6 sm:p-10 text-center">
      <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">{session.kind}</div>
      <h2 className="text-xl font-semibold tracking-tight mt-1">{session.title}</h2>
      <div className="relative mx-auto mt-8 mb-6 h-52 w-52 flex items-center justify-center">
        <div
          className={cn("absolute inset-0 rounded-full border border-neutral-200", running && !done && "animate-[breathe_8s_ease-in-out_infinite]")}
          style={{ background: "radial-gradient(circle, #fafafa 0%, #ffffff 70%)" }}
        />
        <div className="absolute inset-0">
          <Ring value={pct} size={208} stroke={3}>
            <span />
          </Ring>
        </div>
        <div className="relative">
          {done ? (
            <div>
              <CheckCircle2 size={30} className="mx-auto" />
              <div className="text-sm font-medium mt-2">Session complete</div>
              <div className="text-xs text-neutral-400">+{20 + session.minutes * 2} XP</div>
            </div>
          ) : (
            <div>
              <div className="text-4xl font-semibold tracking-tight tabular-nums">{mm}:{ss}</div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-neutral-400 mt-1">{running ? "breathe" : "ready"}</div>
            </div>
          )}
        </div>
      </div>

      <div className="min-h-14 max-w-md mx-auto">
        {lineIdx >= 0 && !done && (
          <p key={lineIdx} className="text-sm text-neutral-600 leading-relaxed page-enter">{session.script[lineIdx].text}</p>
        )}
        {done && <p className="text-sm text-neutral-500">Notice how your attention feels right now compared to {session.minutes} minutes ago. Carry a little of this into the next activity.</p>}
      </div>

      <div className="flex items-center justify-center gap-2 mt-6">
        {!done && (
          <Button size="lg" onClick={() => setRunning((r) => !r)}>
            {running ? <><Pause size={16} /> Pause</> : <><Play size={16} /> {elapsed > 0 ? "Resume" : "Begin"}</>}
          </Button>
        )}
        <Button variant="outline" onClick={() => setVoice((v) => !v)} title="Voice guidance uses your device's built-in speech — works offline">
          {voice ? <Volume2 size={16} /> : <VolumeX size={16} />} Voice {voice ? "on" : "off"}
        </Button>
        <Button variant="ghost" onClick={() => { setRunning(false); setElapsed(0); setDone(false); spokenRef.current = -1; }}>
          <RotateCcw size={15} />
        </Button>
        <Button variant="ghost" onClick={onExit}>All sessions</Button>
      </div>
    </Card>
  );
}

export function MeditationView() {
  const params = useSearchParams();
  const { state, stats, today } = useApp();
  const [activeId, setActiveId] = useState<string | null>(params.get("session"));
  const active = MEDITATION_SESSIONS.find((s) => s.id === activeId);

  const medActs = state.activities.filter((a) => a.category === "meditation");
  const totalMinutes = medActs.reduce((s, a) => s + (typeof a.meta?.minutes === "number" ? (a.meta.minutes as number) : 0), 0);
  const thisWeek = medActs.filter((a) => stats.week.some((w) => w.day === a.day)).length;
  const todayDone = medActs.some((a) => a.day === today);

  if (active) return <Player key={active.id} session={active} onExit={() => setActiveId(null)} />;

  return (
    <div>
      <PageHeader
        kicker="Lifestyle"
        title="Meditation Academy"
        sub="Guided attention training with timers, optional voice guidance and consistency tracking. Five to ten focused minutes daily is a real, research-supported dose."
      />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <Card className="p-4"><Stat label="Sessions" value={medActs.length} /></Card>
        <Card className="p-4"><Stat label="Total minutes" value={totalMinutes} /></Card>
        <Card className="p-4"><Stat label="This week" value={thisWeek} /></Card>
        <Card className="p-4"><Stat label="Today" value={todayDone ? "Done" : "Pending"} sub={todayDone ? "consistency protected" : "one session keeps the chain"} /></Card>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger">
        {MEDITATION_SESSIONS.map((s) => {
          const count = medActs.filter((a) => a.refId === s.id).length;
          return (
            <Card key={s.id} hover className="p-5 flex flex-col">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">{s.kind}</span>
                <Wind size={15} className="text-neutral-300" />
              </div>
              <div className="font-semibold tracking-tight mt-1.5">{s.title}</div>
              <p className="text-xs text-neutral-500 mt-1 flex-1">{s.description}</p>
              <div className="flex items-center justify-between mt-4">
                <span className="text-xs text-neutral-400">{s.minutes} min · done {count}×</span>
                <Button size="sm" onClick={() => setActiveId(s.id)}><Play size={13} /> Begin</Button>
              </div>
            </Card>
          );
        })}
      </div>
      <p className="text-xs text-neutral-400 mt-6">Voice guidance uses your device's built-in speech synthesis — no downloads, fully offline. A soft bell marks the end of each session.</p>
    </div>
  );
}
