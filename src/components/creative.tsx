"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button, Card, Chip, Input, cn } from "@/components/ui";
import { useApp } from "@/components/store";
import { PIANO_EXERCISES } from "@/content/creative";
import { PIANO_COURSE, CALLIGRAPHY_COURSE, type CalliPattern } from "@/content/courses";
import { dailyWord } from "@/lib/daily";
import { Check, CheckCircle2, Download, Eraser, Lock, Play, RotateCcw, Volume2 } from "lucide-react";

/* ================= PIANO ================= */
const NOTE_IDX: Record<string, number> = { C: 0, "C#": 1, D: 2, "D#": 3, E: 4, F: 5, "F#": 6, G: 7, "G#": 8, A: 9, "A#": 10, B: 11 };

function freq(note: string): number {
  const m = note.match(/^([A-G]#?)(\d)$/);
  if (!m) return 440;
  const midi = (Number(m[2]) + 1) * 12 + NOTE_IDX[m[1]];
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const WHITES = ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5", "D5", "E5", "F5", "G5", "A5", "B5", "C6"];
const BLACKS: { note: string; after: number }[] = [
  { note: "C#4", after: 0 }, { note: "D#4", after: 1 }, { note: "F#4", after: 3 }, { note: "G#4", after: 4 }, { note: "A#4", after: 5 },
  { note: "C#5", after: 7 }, { note: "D#5", after: 8 }, { note: "F#5", after: 10 }, { note: "G#5", after: 11 }, { note: "A#5", after: 12 },
];

export function PianoStudio() {
  const { state, completeActivity, saveLessonState } = useApp();
  const ctxRef = useRef<AudioContext | null>(null);
  const [mode, setMode] = useState<"course" | "free">("course");
  const [pressed, setPressed] = useState<string | null>(null);
  const [labels, setLabels] = useState(true);
  const [metronome, setMetronome] = useState(false);
  const [listening, setListening] = useState(false);
  const metroRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // course state
  const stepsDone = useMemo(
    () => PIANO_COURSE.filter((s) => state.lessonStates[`piano-step:${s.id}`]?.status === "completed").length,
    [state.lessonStates]
  );
  const [stepIdx, setStepIdx] = useState(() => Math.min(stepsDone, PIANO_COURSE.length - 1));
  const step = PIANO_COURSE[stepIdx];
  const [found, setFound] = useState<Set<string>>(new Set());
  const [seqIdx, setSeqIdx] = useState(0);
  const [wrongs, setWrongs] = useState(0);
  const [quizRound, setQuizRound] = useState(0);
  const [quizTarget, setQuizTarget] = useState("C4");
  const [stepDone, setStepDone] = useState(false);

  // free state
  const [exercise, setExercise] = useState(PIANO_EXERCISES[0]);
  const [freeIdx, setFreeIdx] = useState(0);
  const [freeWrongs, setFreeWrongs] = useState(0);
  const [freeDone, setFreeDone] = useState(false);

  const audio = useCallback((): AudioContext | null => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctxRef.current = new AC();
    }
    if (ctxRef.current.state === "suspended") ctxRef.current.resume().catch(() => {});
    return ctxRef.current;
  }, []);

  const playNote = useCallback((note: string, dur = 1.1) => {
    const ctx = audio();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc2.type = "sine";
    osc.frequency.value = freq(note);
    osc2.frequency.value = freq(note) * 2;
    const g2 = ctx.createGain();
    g2.gain.value = 0.12;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.32, ctx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    osc.connect(gain);
    osc2.connect(g2).connect(gain);
    gain.connect(ctx.destination);
    osc.start(); osc2.start();
    osc.stop(ctx.currentTime + dur + 0.05);
    osc2.stop(ctx.currentTime + dur + 0.05);
    setPressed(note);
    setTimeout(() => setPressed((p) => (p === note ? null : p)), 220);
  }, [audio]);

  const tick = useCallback(() => {
    const ctx = audio();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.value = 1800;
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.06);
  }, [audio]);

  const bpm = mode === "free" ? exercise.bpm : 70;
  useEffect(() => {
    if (metronome) metroRef.current = setInterval(tick, (60 / bpm) * 1000);
    return () => { if (metroRef.current) clearInterval(metroRef.current); };
  }, [metronome, bpm, tick]);

  useEffect(() => () => { ctxRef.current?.close().catch(() => {}); }, []);

  function resetTask(idx: number) {
    setStepIdx(idx);
    setFound(new Set());
    setSeqIdx(0);
    setWrongs(0);
    setQuizRound(0);
    setStepDone(false);
    const t = PIANO_COURSE[idx].task;
    if (t.type === "quiz") setQuizTarget(t.pool[Math.floor(Math.random() * t.pool.length)]);
  }

  function completeStep() {
    setStepDone(true);
    const key = `piano-step:${step.id}`;
    if (state.lessonStates[key]?.status !== "completed") {
      completeActivity({
        category: "creative",
        refId: `piano-step-${step.id}`,
        title: `Piano course step ${stepIdx + 1} — ${step.title}`,
        xp: 15,
        score: Math.max(40, 100 - wrongs * 10),
        meta: { step: step.id, wrongs },
      });
      saveLessonState(key, "completed", 100);
      saveLessonState("piano-course", stepsDone + 1 >= PIANO_COURSE.length ? "completed" : "in-progress", Math.round(((stepsDone + 1) / PIANO_COURSE.length) * 100));
    }
  }

  function press(note: string) {
    playNote(note);
    if (listening) return;
    if (mode === "free") {
      if (freeDone) return;
      if (note === exercise.notes[freeIdx]) {
        const next = freeIdx + 1;
        setFreeIdx(next);
        if (next >= exercise.notes.length) {
          setFreeDone(true);
          completeActivity({
            category: "creative",
            refId: "piano-practice",
            title: `Piano practice — ${exercise.title}`,
            xp: 30,
            score: Math.max(40, 100 - freeWrongs * 8),
            meta: { exercise: exercise.id, wrongs: freeWrongs },
          });
        }
      } else setFreeWrongs((w) => w + 1);
      return;
    }
    if (stepDone) return;
    const task = step.task;
    if (task.type === "find") {
      if (task.targets.includes(note) && !found.has(note)) {
        const nf = new Set(found).add(note);
        setFound(nf);
        if (nf.size >= task.targets.length) completeStep();
      }
    } else if (task.type === "sequence") {
      if (note === task.notes[seqIdx]) {
        const next = seqIdx + 1;
        setSeqIdx(next);
        if (next >= task.notes.length) completeStep();
      } else setWrongs((w) => w + 1);
    } else {
      if (note === quizTarget) {
        const next = quizRound + 1;
        setQuizRound(next);
        if (next >= task.rounds) completeStep();
        else {
          let nt = task.pool[Math.floor(Math.random() * task.pool.length)];
          while (nt === quizTarget) nt = task.pool[Math.floor(Math.random() * task.pool.length)];
          setQuizTarget(nt);
        }
      } else setWrongs((w) => w + 1);
    }
  }

  function listen() {
    const notes = mode === "free" ? exercise.notes : step.task.type === "sequence" ? step.task.notes : null;
    if (!notes || listening) return;
    setListening(true);
    const gap = (60 / bpm) * 1000;
    notes.forEach((n, i) => setTimeout(() => playNote(n, 0.9), i * gap));
    setTimeout(() => setListening(false), notes.length * gap + 200);
  }

  // which keys to highlight
  const highlights: Set<string> = useMemo(() => {
    if (mode === "free") return new Set(freeDone ? [] : [exercise.notes[freeIdx]]);
    if (stepDone) return new Set<string>();
    const t = step.task;
    if (t.type === "find") return new Set(t.targets.filter((n) => !found.has(n)));
    if (t.type === "sequence") return new Set([t.notes[seqIdx]]);
    return new Set<string>(); // quiz: no hints — that's the test
  }, [mode, step, stepIdx, found, seqIdx, stepDone, exercise, freeIdx, freeDone]);

  const whiteW = 100 / WHITES.length;
  const courseComplete = stepsDone >= PIANO_COURSE.length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <Chip active={mode === "course"} onClick={() => setMode("course")}>Guided Course (0 → hero)</Chip>
          <Chip active={mode === "free"} onClick={() => setMode("free")}>Free Practice</Chip>
        </div>
        <div className="flex items-center gap-2">
          {(mode === "free" || step.task.type === "sequence") && (
            <Button size="sm" variant="outline" onClick={listen} disabled={listening}><Volume2 size={13} /> {listening ? "Playing…" : "Listen"}</Button>
          )}
          <Button size="sm" variant={metronome ? "primary" : "outline"} onClick={() => setMetronome((m) => !m)}>{bpm} BPM</Button>
          <Button size="sm" variant="ghost" onClick={() => setLabels((l) => !l)}>{labels ? "Hide labels" : "Show labels"}</Button>
        </div>
      </div>

      {mode === "course" ? (
        <Card className="p-5">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {PIANO_COURSE.map((s, i) => {
              const done = state.lessonStates[`piano-step:${s.id}`]?.status === "completed";
              const locked = i > stepsDone;
              return (
                <button
                  key={s.id}
                  disabled={locked}
                  onClick={() => resetTask(i)}
                  className={cn(
                    "h-8 w-8 rounded-full text-xs font-semibold border flex items-center justify-center transition-all cursor-pointer disabled:cursor-not-allowed",
                    i === stepIdx ? "bg-neutral-950 text-white border-neutral-950" : done ? "border-neutral-900 text-neutral-900" : locked ? "border-neutral-200 text-neutral-300" : "border-neutral-300 hover:border-neutral-900"
                  )}
                  title={s.title}
                >
                  {locked ? <Lock size={11} /> : done && i !== stepIdx ? <Check size={12} /> : i + 1}
                </button>
              );
            })}
            <span className="text-xs text-neutral-400 self-center ml-2">{stepsDone}/{PIANO_COURSE.length} steps · {courseComplete ? "Foundation complete!" : "each step unlocks the next"}</span>
          </div>

          <div className="rounded-xl bg-neutral-50 border border-neutral-100 p-4 mb-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">Step {stepIdx + 1} — {step.title}</div>
            <p className="text-sm text-neutral-700 leading-relaxed mt-1.5">{step.instruction}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-neutral-950 text-white px-3 py-1 font-medium">{step.task.label}</span>
              {step.task.type === "find" && <span className="text-neutral-500">{found.size}/{step.task.targets.length} found</span>}
              {step.task.type === "sequence" && <span className="text-neutral-500">{seqIdx}/{step.task.notes.length} notes · {wrongs} misses</span>}
              {step.task.type === "quiz" && !stepDone && (
                <span className="text-neutral-700 font-semibold text-base">Play: <span className="rounded-lg bg-white border border-neutral-300 px-2.5 py-0.5">{quizTarget}</span> · round {quizRound + 1}/{step.task.rounds}</span>
              )}
            </div>
            {step.task.type === "sequence" && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {step.task.notes.map((n, i) => (
                  <span key={i} className={cn("rounded-md px-2 py-1 text-xs font-semibold border tabular-nums", i < seqIdx ? "bg-neutral-900 text-white border-neutral-900" : i === seqIdx && !stepDone ? "border-neutral-900 bg-white" : "border-neutral-200 text-neutral-400")}>{n}</span>
                ))}
              </div>
            )}
            {stepDone && (
              <div className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-neutral-950 text-white px-3.5 py-2.5">
                <span className="text-sm font-medium inline-flex items-center gap-2"><CheckCircle2 size={15} /> Step complete{state.lessonStates[`piano-step:${step.id}`] ? " — saved" : ""}</span>
                {stepIdx + 1 < PIANO_COURSE.length ? (
                  <button onClick={() => resetTask(stepIdx + 1)} className="text-xs underline underline-offset-4 cursor-pointer">Next step →</button>
                ) : (
                  <span className="text-xs text-neutral-300">Course complete. Free Practice awaits.</span>
                )}
              </div>
            )}
          </div>

          <Keyboard highlights={highlights} pressed={pressed} labels={labels} onPress={press} whiteW={whiteW} />
        </Card>
      ) : (
        <Card className="p-5">
          <div className="flex flex-wrap gap-2 mb-4">
            {PIANO_EXERCISES.map((e) => (
              <Chip key={e.id} active={exercise.id === e.id} onClick={() => { setExercise(e); setFreeIdx(0); setFreeWrongs(0); setFreeDone(false); }}>{e.title}</Chip>
            ))}
          </div>
          <div className="font-semibold tracking-tight">{exercise.title}</div>
          <p className="text-xs text-neutral-500 mt-0.5">{exercise.description}</p>
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {exercise.notes.map((n, i) => (
              <span key={i} className={cn("rounded-md px-2 py-1 text-xs font-semibold border tabular-nums", i < freeIdx ? "bg-neutral-900 text-white border-neutral-900" : i === freeIdx && !freeDone ? "border-neutral-900 bg-neutral-50" : "border-neutral-200 text-neutral-400")}>{n}</span>
            ))}
            {freeDone && <span className="inline-flex items-center gap-1.5 text-sm font-medium ml-2"><CheckCircle2 size={15} /> Complete — +30 XP</span>}
          </div>
          {!freeDone && <p className="text-xs text-neutral-400 mt-2">Play the highlighted note: <b className="text-neutral-900">{exercise.notes[freeIdx]}</b> · mistakes: {freeWrongs}</p>}
          {freeDone && (
            <Button size="sm" variant="outline" className="mt-3" onClick={() => { setFreeIdx(0); setFreeWrongs(0); setFreeDone(false); }}>
              <RotateCcw size={13} /> Practice again
            </Button>
          )}
          <div className="mt-5">
            <Keyboard highlights={highlights} pressed={pressed} labels={labels} onPress={press} whiteW={whiteW} />
          </div>
        </Card>
      )}
      <p className="text-[11px] text-neutral-400">Sound is synthesized in your browser (WebAudio) — no downloads, works offline. Course progress and XP save automatically to your profile.</p>
    </div>
  );
}

function Keyboard({ highlights, pressed, labels, onPress, whiteW }: { highlights: Set<string>; pressed: string | null; labels: boolean; onPress: (n: string) => void; whiteW: number }) {
  return (
    <div className="relative h-40 sm:h-48 rounded-xl overflow-hidden border border-neutral-300 select-none">
      <div className="absolute inset-0 flex">
        {WHITES.map((n) => (
          <button
            key={n}
            onPointerDown={() => onPress(n)}
            className={cn(
              "relative flex-1 border-r border-neutral-200 last:border-r-0 flex items-end justify-center pb-2 cursor-pointer transition-colors",
              pressed === n ? "bg-neutral-200" : highlights.has(n) ? "bg-neutral-100" : "bg-white hover:bg-neutral-50"
            )}
          >
            {highlights.has(n) && <span className="absolute top-2 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-neutral-900" />}
            {labels && <span className="text-[9px] sm:text-[10px] text-neutral-400 font-medium">{n}</span>}
          </button>
        ))}
      </div>
      {BLACKS.map((b) => (
        <button
          key={b.note}
          onPointerDown={(e) => { e.stopPropagation(); onPress(b.note); }}
          className={cn(
            "absolute top-0 h-[58%] rounded-b-md cursor-pointer z-10 transition-colors",
            pressed === b.note ? "bg-neutral-600" : highlights.has(b.note) ? "bg-neutral-700 ring-2 ring-neutral-900" : "bg-neutral-900 hover:bg-neutral-700"
          )}
          style={{ left: `${(b.after + 1) * whiteW - whiteW * 0.3}%`, width: `${whiteW * 0.6}%` }}
          aria-label={b.note}
        >
          {labels && <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[8px] text-neutral-400">{b.note}</span>}
        </button>
      ))}
    </div>
  );
}

/* ================= CALLIGRAPHY ================= */
type Stroke = { points: { x: number; y: number }[]; width: number };
const CW = 860;
const CH = 320;

function drawPattern(ctx: CanvasRenderingContext2D, pattern: CalliPattern, word?: string) {
  ctx.strokeStyle = "#e4e4e4";
  ctx.fillStyle = "#e9e9e9";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const xs = [130, 270, 410, 550, 690];
  if (pattern === "downstrokes") {
    for (const x of [...xs, 790]) { ctx.beginPath(); ctx.moveTo(x, 125); ctx.lineTo(x, 238); ctx.stroke(); }
  } else if (pattern === "underturns") {
    for (const x of xs) {
      ctx.beginPath(); ctx.moveTo(x, 130); ctx.lineTo(x, 205);
      ctx.quadraticCurveTo(x, 238, x + 25, 238); ctx.quadraticCurveTo(x + 50, 238, x + 50, 205);
      ctx.lineTo(x + 50, 150); ctx.stroke();
    }
  } else if (pattern === "overturns") {
    for (const x of xs) {
      ctx.beginPath(); ctx.moveTo(x, 238); ctx.lineTo(x, 165);
      ctx.quadraticCurveTo(x, 132, x + 25, 132); ctx.quadraticCurveTo(x + 50, 132, x + 50, 165);
      ctx.lineTo(x + 50, 238); ctx.stroke();
    }
  } else if (pattern === "ovals") {
    for (const x of xs) { ctx.beginPath(); ctx.ellipse(x + 25, 185, 27, 53, -0.1, 0, Math.PI * 2); ctx.stroke(); }
  } else if (pattern === "compound") {
    for (const x of [140, 380, 620]) {
      ctx.beginPath(); ctx.moveTo(x, 238); ctx.lineTo(x, 165);
      ctx.quadraticCurveTo(x, 132, x + 25, 132); ctx.quadraticCurveTo(x + 50, 132, x + 50, 165);
      ctx.lineTo(x + 50, 205); ctx.quadraticCurveTo(x + 50, 238, x + 75, 238);
      ctx.quadraticCurveTo(x + 100, 238, x + 100, 205); ctx.lineTo(x + 100, 165); ctx.stroke();
    }
  } else if (pattern === "ascenders") {
    for (const x of xs) {
      ctx.beginPath(); ctx.moveTo(x, 238);
      ctx.quadraticCurveTo(x - 12, 130, x + 10, 65);
      ctx.quadraticCurveTo(x + 30, 62, x + 16, 140);
      ctx.lineTo(x + 8, 238); ctx.stroke();
    }
  } else if (pattern === "descenders") {
    for (const x of xs) {
      ctx.beginPath(); ctx.moveTo(x, 132); ctx.lineTo(x + 4, 238);
      ctx.quadraticCurveTo(x + 2, 288, x - 16, 288);
      ctx.quadraticCurveTo(x - 30, 288, x - 12, 252); ctx.stroke();
    }
  } else if (pattern === "word" && word) {
    let size = 110;
    ctx.font = `italic ${size}px Georgia, 'Times New Roman', serif`;
    while (ctx.measureText(word).width > CW - 90 && size > 40) {
      size -= 8;
      ctx.font = `italic ${size}px Georgia, 'Times New Roman', serif`;
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(word, CW / 2, 238);
  }
}

export function CalligraphyDesk() {
  const { state, completeActivity, saveLessonState, today } = useApp();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<"course" | "free">("course");
  const [word, setWord] = useState(dailyWord(today));
  const [ghost, setGhost] = useState(true);
  const [pen, setPen] = useState(4);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [freeDone, setFreeDone] = useState(false);
  const drawing = useRef<Stroke | null>(null);

  const stepsDone = useMemo(
    () => CALLIGRAPHY_COURSE.filter((s) => state.lessonStates[`cal-step:${s.id}`]?.status === "completed").length,
    [state.lessonStates]
  );
  const [stepIdx, setStepIdx] = useState(() => Math.min(stepsDone, CALLIGRAPHY_COURSE.length - 1));
  const step = CALLIGRAPHY_COURSE[stepIdx];
  const stepDone = state.lessonStates[`cal-step:${step.id}`]?.status === "completed";
  const [justDone, setJustDone] = useState(false);

  const redraw = useCallback((all: Stroke[], current?: Stroke | null) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, CW, CH);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, CW, CH);
    const lines: [number, string][] = [[60, "#f0f0f0"], [120, "#e8e8e8"], [240, "#c9c9c9"], [290, "#f0f0f0"]];
    for (const [y, color] of lines) {
      ctx.strokeStyle = color; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(CW, y); ctx.stroke();
    }
    ctx.strokeStyle = "#f7f7f7";
    for (let x = 40; x < CW; x += 70) {
      ctx.beginPath(); ctx.moveTo(x + 30, 40); ctx.lineTo(x, 300); ctx.stroke();
    }
    if (mode === "course") {
      drawPattern(ctx, step.pattern, step.word);
    } else if (ghost && word) {
      let size = 120;
      ctx.font = `italic ${size}px Georgia, 'Times New Roman', serif`;
      while (ctx.measureText(word).width > CW - 90 && size > 40) {
        size -= 8;
        ctx.font = `italic ${size}px Georgia, 'Times New Roman', serif`;
      }
      ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "#ebebeb";
      ctx.fillText(word, CW / 2, 238);
    }
    const paint = (s: Stroke) => {
      if (s.points.length < 2) return;
      ctx.strokeStyle = "#111111"; ctx.lineWidth = s.width; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(s.points[0].x, s.points[0].y);
      for (let i = 1; i < s.points.length - 1; i++) {
        const midX = (s.points[i].x + s.points[i + 1].x) / 2;
        const midY = (s.points[i].y + s.points[i + 1].y) / 2;
        ctx.quadraticCurveTo(s.points[i].x, s.points[i].y, midX, midY);
      }
      const last = s.points[s.points.length - 1];
      ctx.lineTo(last.x, last.y); ctx.stroke();
    };
    all.forEach(paint);
    if (current) paint(current);
  }, [ghost, word, mode, step]);

  useEffect(() => { redraw(strokes); }, [strokes, redraw]);

  function coords(e: React.PointerEvent) {
    const rect = canvasRef.current!.getBoundingClientRect();
    return { x: ((e.clientX - rect.left) / rect.width) * CW, y: ((e.clientY - rect.top) / rect.height) * CH };
  }
  function down(e: React.PointerEvent) {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    drawing.current = { points: [coords(e)], width: pen };
  }
  function move(e: React.PointerEvent) {
    if (!drawing.current) return;
    drawing.current.points.push(coords(e));
    redraw(strokes, drawing.current);
  }
  function up() {
    if (drawing.current && drawing.current.points.length > 1) setStrokes((s) => [...s, drawing.current!]);
    drawing.current = null;
  }

  function completeStep() {
    const key = `cal-step:${step.id}`;
    if (state.lessonStates[key]?.status !== "completed") {
      completeActivity({
        category: "creative",
        refId: `cal-step-${step.id}`,
        title: `Calligraphy course step ${stepIdx + 1} — ${step.title}`,
        xp: 15,
        score: Math.min(100, 40 + strokes.length * 6),
        meta: { step: step.id, strokes: strokes.length },
      });
      saveLessonState(key, "completed", 100);
      saveLessonState("calligraphy-course", stepsDone + 1 >= CALLIGRAPHY_COURSE.length ? "completed" : "in-progress", Math.round(((stepsDone + 1) / CALLIGRAPHY_COURSE.length) * 100));
    }
    setJustDone(true);
  }

  function gotoStep(i: number) {
    setStepIdx(i);
    setStrokes([]);
    setJustDone(false);
  }

  function completeFree() {
    setFreeDone(true);
    completeActivity({
      category: "creative",
      refId: "calligraphy-practice",
      title: `Calligraphy practice — “${word}”`,
      xp: 30,
      score: Math.min(100, 40 + strokes.length * 6),
      meta: { word, strokes: strokes.length },
    });
  }

  function download() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement("a");
    a.download = `calligraphy-${(mode === "course" ? step.title : word).toLowerCase().replace(/\s+/g, "-")}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
  }

  const canComplete = strokes.length >= (mode === "course" ? step.minStrokes : 5);

  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex gap-2">
          <Chip active={mode === "course"} onClick={() => { setMode("course"); setStrokes([]); setJustDone(false); }}>Guided Course (0 → hero)</Chip>
          <Chip active={mode === "free"} onClick={() => { setMode("free"); setStrokes([]); }}>Free Practice</Chip>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {mode === "free" && (
            <>
              <Input value={word} onChange={(e) => { setWord(e.target.value.slice(0, 20)); setFreeDone(false); }} className="w-36" placeholder="Practice word" />
              <Button size="sm" variant={ghost ? "primary" : "outline"} onClick={() => setGhost((g) => !g)}>Ghost</Button>
            </>
          )}
          <Button size="sm" variant="outline" onClick={() => setPen((p) => (p >= 8 ? 2 : p + 2))}>Pen {pen}px</Button>
        </div>
      </div>

      {mode === "course" && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {CALLIGRAPHY_COURSE.map((s, i) => {
              const done = state.lessonStates[`cal-step:${s.id}`]?.status === "completed";
              const locked = i > stepsDone;
              return (
                <button
                  key={s.id}
                  disabled={locked}
                  onClick={() => gotoStep(i)}
                  className={cn(
                    "h-8 w-8 rounded-full text-xs font-semibold border flex items-center justify-center transition-all cursor-pointer disabled:cursor-not-allowed",
                    i === stepIdx ? "bg-neutral-950 text-white border-neutral-950" : done ? "border-neutral-900 text-neutral-900" : locked ? "border-neutral-200 text-neutral-300" : "border-neutral-300 hover:border-neutral-900"
                  )}
                  title={s.title}
                >
                  {locked ? <Lock size={11} /> : done && i !== stepIdx ? <Check size={12} /> : i + 1}
                </button>
              );
            })}
            <span className="text-xs text-neutral-400 self-center ml-2">{stepsDone}/{CALLIGRAPHY_COURSE.length} steps{stepsDone >= CALLIGRAPHY_COURSE.length ? " · Foundation complete!" : ""}</span>
          </div>
          <div className="rounded-xl bg-neutral-50 border border-neutral-100 p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">Step {stepIdx + 1} — {step.title}</div>
            <p className="text-sm text-neutral-700 leading-relaxed mt-1.5">{step.instruction}</p>
            <p className="text-[11px] text-neutral-400 mt-2">Trace the grey guides with at least {step.minStrokes} strokes, then complete the step. Slow strokes, light grip.</p>
          </div>
        </div>
      )}

      <canvas
        ref={canvasRef}
        width={CW}
        height={CH}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerLeave={up}
        className="w-full h-auto rounded-xl border border-neutral-200 touch-none cursor-crosshair bg-white"
      />

      <div className="flex flex-wrap items-center gap-2 mt-4">
        <Button size="sm" variant="outline" onClick={() => setStrokes((s) => s.slice(0, -1))} disabled={!strokes.length}><RotateCcw size={13} /> Undo</Button>
        <Button size="sm" variant="outline" onClick={() => { setStrokes([]); setFreeDone(false); setJustDone(false); }} disabled={!strokes.length}><Eraser size={13} /> Clear</Button>
        <Button size="sm" variant="outline" onClick={download} disabled={!strokes.length}><Download size={13} /> Save PNG</Button>
        <div className="flex-1" />
        {mode === "course" ? (
          stepDone || justDone ? (
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium"><CheckCircle2 size={15} /> Step saved</span>
              {stepIdx + 1 < CALLIGRAPHY_COURSE.length && (
                <Button size="sm" onClick={() => gotoStep(stepIdx + 1)}>Next step →</Button>
              )}
            </div>
          ) : (
            <Button size="sm" onClick={completeStep} disabled={!canComplete}><Play size={13} /> Complete step {stepIdx + 1}</Button>
          )
        ) : freeDone ? (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium"><CheckCircle2 size={15} /> Practice logged — +30 XP</span>
        ) : (
          <Button size="sm" onClick={completeFree} disabled={!canComplete}><Play size={13} /> Complete practice</Button>
        )}
      </div>
      {!canComplete && (
        <p className="text-[11px] text-neutral-400 mt-2">
          {strokes.length}/{mode === "course" ? step.minStrokes : 5} strokes — quality reps, not empty clicks.
        </p>
      )}
    </Card>
  );
}
