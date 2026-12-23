"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button, Card, cn } from "@/components/ui";
import { useApp } from "@/components/store";
import { MIND_GAMES, type MindGame } from "@/content/training";
import { Play, RotateCcw, Timer, Trophy } from "lucide-react";

type FinishFn = (score: number, meta?: Record<string, unknown>) => void;

function useFinish(category: string, refId: string, title: string) {
  const { completeActivity } = useApp();
  const fired = useRef(false);
  const [saved, setSaved] = useState(false);
  const finish: FinishFn = useCallback(
    (score, meta) => {
      if (fired.current) return;
      fired.current = true;
      const s = Math.max(0, Math.min(100, Math.round(score)));
      completeActivity({
        category,
        refId,
        title,
        xp: 15 + Math.round(s / 5),
        score: s,
        meta: meta ?? {},
      }).then((ok) => setSaved(ok));
    },
    [completeActivity, category, refId, title]
  );
  const reset = useCallback(() => {
    fired.current = false;
    setSaved(false);
  }, []);
  return { finish, saved, reset };
}

function Result({ score, saved, onReplay, extra }: { score: number; saved: boolean; onReplay: () => void; extra?: string }) {
  return (
    <div className="text-center py-8">
      <Trophy size={28} className="mx-auto text-neutral-900" />
      <div className="text-4xl font-semibold tracking-tight mt-3">{score}</div>
      <div className="text-xs uppercase tracking-[0.18em] text-neutral-400 mt-1">Score</div>
      {extra && <div className="text-sm text-neutral-600 mt-2">{extra}</div>}
      <div className="text-xs text-neutral-500 mt-2">{saved ? `+${15 + Math.round(score / 5)} XP saved to your progress` : "Saving…"}</div>
      <Button variant="outline" className="mt-5" onClick={onReplay}>
        <RotateCcw size={14} /> Play again
      </Button>
    </div>
  );
}

/* ---------- Sequence memory (Simon-style) ---------- */
export function SequenceGame() {
  const { finish, saved, reset } = useFinish("mind", "sequence", "Brain game — Sequence Memory");
  const [seq, setSeq] = useState<number[]>([]);
  const [phase, setPhase] = useState<"idle" | "show" | "input" | "done">("idle");
  const [flash, setFlash] = useState<number | null>(null);
  const [pos, setPos] = useState(0);
  const [score, setScore] = useState(0);
  const timeouts = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => { timeouts.current.forEach(clearTimeout); timeouts.current = []; };
  useEffect(() => clearTimers, []);

  const showSeq = useCallback((s: number[]) => {
    setPhase("show");
    setPos(0);
    s.forEach((tile, i) => {
      timeouts.current.push(setTimeout(() => setFlash(tile), 600 + i * 650));
      timeouts.current.push(setTimeout(() => setFlash(null), 600 + i * 650 + 400));
    });
    timeouts.current.push(setTimeout(() => setPhase("input"), 600 + s.length * 650));
  }, []);

  function start() {
    reset();
    const s = [Math.floor(Math.random() * 9), Math.floor(Math.random() * 9)];
    setSeq(s);
    setScore(0);
    showSeq(s);
  }

  function click(i: number) {
    if (phase !== "input") return;
    if (i === seq[pos]) {
      const next = pos + 1;
      setFlash(i);
      timeouts.current.push(setTimeout(() => setFlash(null), 180));
      if (next === seq.length) {
        const newScore = Math.min(100, seq.length * 12);
        setScore(newScore);
        const grown = [...seq, Math.floor(Math.random() * 9)];
        setSeq(grown);
        timeouts.current.push(setTimeout(() => showSeq(grown), 700));
      } else {
        setPos(next);
      }
    } else {
      const final = Math.min(100, (seq.length - 1) * 12);
      setScore(final);
      setPhase("done");
      finish(final, { rounds: seq.length - 1 });
    }
  }

  if (phase === "done") return <Result score={score} saved={saved} onReplay={start} extra={`You held a sequence of ${seq.length - 1} tiles.`} />;
  return (
    <div className="py-4">
      <div className="text-center text-sm text-neutral-500 mb-4 h-5">
        {phase === "idle" && "Watch the tiles flash, then repeat the sequence."}
        {phase === "show" && <span className="soft-pulse">Watch carefully… ({seq.length} tiles)</span>}
        {phase === "input" && `Your turn — ${pos}/${seq.length}`}
      </div>
      <div className="grid grid-cols-3 gap-2 max-w-60 mx-auto">
        {Array.from({ length: 9 }, (_, i) => (
          <button
            key={i}
            onClick={() => click(i)}
            className={cn(
              "aspect-square rounded-xl border transition-all duration-100 cursor-pointer",
              flash === i ? "bg-neutral-900 border-neutral-900 scale-95" : "bg-white border-neutral-300 hover:border-neutral-500"
            )}
            aria-label={`Tile ${i + 1}`}
          />
        ))}
      </div>
      {phase === "idle" && (
        <div className="text-center mt-6">
          <Button onClick={start}><Play size={14} /> Start</Button>
        </div>
      )}
    </div>
  );
}

/* ---------- Symbol pairs ---------- */
const SYMBOLS = ["▲", "●", "◆", "★", "♠", "♣", "♥", "✚"];
export function PairsGame() {
  const { finish, saved, reset } = useFinish("mind", "pairs", "Brain game — Symbol Pairs");
  const [deck, setDeck] = useState<string[]>([]);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [moves, setMoves] = useState(0);
  const [done, setDone] = useState(false);
  const lock = useRef(false);

  function start() {
    reset();
    const d = [...SYMBOLS, ...SYMBOLS].sort(() => Math.random() - 0.5);
    setDeck(d); setOpen([]); setMatched(new Set()); setMoves(0); setDone(false);
    lock.current = false;
  }

  function flip(i: number) {
    if (lock.current || open.includes(i) || matched.has(i) || !deck.length) return;
    const next = [...open, i];
    setOpen(next);
    if (next.length === 2) {
      const m = moves + 1;
      setMoves(m);
      if (deck[next[0]] === deck[next[1]]) {
        const nm = new Set(matched); nm.add(next[0]); nm.add(next[1]);
        setMatched(nm); setOpen([]);
        if (nm.size === deck.length) {
          const score = Math.max(20, Math.min(100, 116 - m * 4));
          setDone(true);
          finish(score, { moves: m });
        }
      } else {
        lock.current = true;
        setTimeout(() => { setOpen([]); lock.current = false; }, 750);
      }
    }
  }

  if (done) return <Result score={Math.max(20, Math.min(100, 116 - moves * 4))} saved={saved} onReplay={start} extra={`All pairs found in ${moves} moves.`} />;
  return (
    <div className="py-4">
      {!deck.length ? (
        <div className="text-center py-6">
          <p className="text-sm text-neutral-500 mb-4">Match all 8 symbol pairs in as few moves as possible.</p>
          <Button onClick={start}><Play size={14} /> Start</Button>
        </div>
      ) : (
        <>
          <div className="text-center text-sm text-neutral-500 mb-4">Moves: {moves} · Pairs: {matched.size / 2}/8</div>
          <div className="grid grid-cols-4 gap-2 max-w-72 mx-auto">
            {deck.map((sym, i) => {
              const visible = open.includes(i) || matched.has(i);
              return (
                <button
                  key={i}
                  onClick={() => flip(i)}
                  className={cn(
                    "aspect-square rounded-xl border text-2xl flex items-center justify-center transition-all cursor-pointer select-none",
                    visible ? "bg-white border-neutral-900" : "bg-neutral-900 border-neutral-900 text-transparent hover:bg-neutral-700",
                    matched.has(i) && "opacity-40"
                  )}
                >
                  {visible ? sym : "·"}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

/* ---------- Mental math sprint ---------- */
function makeProblem(level: number): { text: string; answer: number } {
  const r = (n: number) => Math.floor(Math.random() * n);
  if (level < 4) {
    const a = 10 + r(40), b = 5 + r(30);
    return Math.random() > 0.5 ? { text: `${a} + ${b}`, answer: a + b } : { text: `${a + b} − ${b}`, answer: a };
  }
  if (level < 9) {
    const a = 3 + r(9), b = 3 + r(9);
    return { text: `${a} × ${b}`, answer: a * b };
  }
  const a = 11 + r(19), b = 3 + r(6);
  return { text: `${a} × ${b}`, answer: a * b };
}

export function MathGame() {
  const { finish, saved, reset } = useFinish("mind", "math", "Brain game — Mental Math Sprint");
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  const [problem, setProblem] = useState(makeProblem(0));
  const [value, setValue] = useState("");
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [left, setLeft] = useState(60);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (phase !== "run") return;
    const t = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase === "run" && left <= 0) {
      setPhase("done");
      finish(Math.min(100, correct * 6), { correct, wrong });
    }
  }, [left, phase, correct, wrong, finish]);

  function start() {
    reset();
    setCorrect(0); setWrong(0); setLeft(60); setValue("");
    setProblem(makeProblem(0));
    setPhase("run");
    setTimeout(() => inputRef.current?.focus(), 50);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (value.trim() === "") return;
    const n = Number(value);
    const c = n === problem.answer ? correct + 1 : correct;
    if (n === problem.answer) setCorrect(c); else setWrong((w) => w + 1);
    setProblem(makeProblem(c));
    setValue("");
    inputRef.current?.focus();
  }

  const score = Math.min(100, correct * 6);
  if (phase === "done") return <Result score={score} saved={saved} onReplay={start} extra={`${correct} correct, ${wrong} missed in 60 seconds.`} />;
  if (phase === "idle")
    return (
      <div className="text-center py-6">
        <p className="text-sm text-neutral-500 mb-4">60 seconds. Answer as many as you can — difficulty rises with streaks. Use left-to-right mental math.</p>
        <Button onClick={start}><Play size={14} /> Start sprint</Button>
      </div>
    );
  return (
    <div className="py-4 text-center">
      <div className="flex items-center justify-center gap-4 text-xs text-neutral-500 mb-6">
        <span className="inline-flex items-center gap-1"><Timer size={13} /> {left}s</span>
        <span>{correct} correct</span>
        <span>{wrong} missed</span>
      </div>
      <div className="text-4xl font-semibold tracking-tight tabular-nums">{problem.text} = ?</div>
      <form onSubmit={submit} className="mt-6 flex gap-2 max-w-56 mx-auto">
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value.replace(/[^0-9-]/g, ""))}
          inputMode="numeric"
          className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-center text-lg font-semibold focus:outline-none focus:border-neutral-900"
          placeholder="Answer"
          autoFocus
        />
        <Button type="submit">Go</Button>
      </form>
    </div>
  );
}

/* ---------- Stroop ---------- */
const STROOP_COLORS = [
  { name: "RED", css: "#b91c1c" },
  { name: "BLUE", css: "#1d4ed8" },
  { name: "GREEN", css: "#15803d" },
  { name: "AMBER", css: "#b45309" },
];
export function StroopGame() {
  const { finish, saved, reset } = useFinish("mind", "stroop", "Brain game — Stroop Challenge");
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  const [word, setWord] = useState(0);
  const [ink, setInk] = useState(1);
  const [correct, setCorrect] = useState(0);
  const [left, setLeft] = useState(30);

  const next = useCallback(() => {
    const w = Math.floor(Math.random() * 4);
    let i = Math.floor(Math.random() * 4);
    if (Math.random() > 0.25 && i === w) i = (i + 1) % 4;
    setWord(w); setInk(i);
  }, []);

  useEffect(() => {
    if (phase !== "run") return;
    const t = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase === "run" && left <= 0) {
      setPhase("done");
      finish(Math.min(100, correct * 5), { correct });
    }
  }, [left, phase, correct, finish]);

  function start() { reset(); setCorrect(0); setLeft(30); next(); setPhase("run"); }
  function answer(i: number) {
    if (i === ink) setCorrect((c) => c + 1);
    next();
  }

  if (phase === "done") return <Result score={Math.min(100, correct * 5)} saved={saved} onReplay={start} extra={`${correct} correct inhibitions in 30 seconds.`} />;
  if (phase === "idle")
    return (
      <div className="text-center py-6">
        <p className="text-sm text-neutral-500 mb-4">Select the INK COLOR of the word — not what it says. The classic focus and inhibition test.</p>
        <Button onClick={start}><Play size={14} /> Start</Button>
      </div>
    );
  return (
    <div className="py-4 text-center">
      <div className="text-xs text-neutral-500 mb-6">{left}s · {correct} correct</div>
      <div className="text-5xl font-bold tracking-tight select-none" style={{ color: STROOP_COLORS[ink].css }}>
        {STROOP_COLORS[word].name}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-8 max-w-md mx-auto">
        {STROOP_COLORS.map((c, i) => (
          <Button key={c.name} variant="outline" onClick={() => answer(i)}>{c.name}</Button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Pattern logic ---------- */
type PatternQ = { seq: (number | string)[]; options: number[]; answer: number };
function makePattern(): PatternQ {
  const r = (n: number) => Math.floor(Math.random() * n);
  const kind = r(5);
  let seq: number[] = [];
  let ans = 0;
  if (kind === 0) { const a = 1 + r(6), d = 2 + r(7); seq = [a, a + d, a + 2 * d, a + 3 * d]; ans = a + 4 * d; }
  else if (kind === 1) { const a = 1 + r(3), m = 2 + r(2); seq = [a, a * m, a * m * m, a * m * m * m]; ans = a * Math.pow(m, 4); }
  else if (kind === 2) { const s = 1 + r(4); seq = [s * s, (s + 1) ** 2, (s + 2) ** 2, (s + 3) ** 2]; ans = (s + 4) ** 2; }
  else if (kind === 3) { const a = 1 + r(4), b = a + 1 + r(3); seq = [a, b, a + b, a + 2 * b]; ans = 2 * a + 3 * b; }
  else { const a = 2 + r(5), d = 3 + r(5); seq = [a, a + d, a + d + d + 1, a + d + d + 1 + d + 2]; ans = seq[3] + d + 3; }
  const options = new Set<number>([ans]);
  while (options.size < 4) options.add(ans + (r(2) ? 1 : -1) * (1 + r(6)));
  const arr = [...options].sort(() => Math.random() - 0.5);
  return { seq, options: arr, answer: arr.indexOf(ans) };
}

export function PatternGame() {
  const { finish, saved, reset } = useFinish("mind", "pattern", "Brain game — Pattern Logic");
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  const [qs] = useState<PatternQ[]>(() => Array.from({ length: 8 }, makePattern));
  const [qi, setQi] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [feedback, setFeedback] = useState<boolean | null>(null);

  function start() { reset(); setQi(0); setCorrect(0); setFeedback(null); setPhase("run"); }
  function answer(i: number) {
    const ok = i === qs[qi].answer;
    const c = ok ? correct + 1 : correct;
    setCorrect(c);
    setFeedback(ok);
    setTimeout(() => {
      setFeedback(null);
      if (qi + 1 >= qs.length) {
        setPhase("done");
        finish(Math.round((c / qs.length) * 100), { correct: c });
      } else setQi(qi + 1);
    }, 550);
  }

  if (phase === "done") return <Result score={Math.round((correct / qs.length) * 100)} saved={saved} onReplay={() => { window.location.hash = ""; start(); }} extra={`${correct}/8 sequences solved. (New set on refresh.)`} />;
  if (phase === "idle")
    return (
      <div className="text-center py-6">
        <p className="text-sm text-neutral-500 mb-4">Find the rule, pick the next number. Eight sequences: differences, ratios, squares, alternations.</p>
        <Button onClick={start}><Play size={14} /> Start</Button>
      </div>
    );
  const q = qs[qi];
  return (
    <div className="py-4 text-center">
      <div className="text-xs text-neutral-500 mb-6">Sequence {qi + 1} of {qs.length}</div>
      <div className={cn("text-3xl font-semibold tracking-tight tabular-nums transition-colors", feedback === true && "text-neutral-900", feedback === false && "text-red-600")}>
        {q.seq.join(",  ")},  <span className="text-neutral-300">?</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-8 max-w-md mx-auto">
        {q.options.map((o, i) => (
          <Button key={i} variant="outline" onClick={() => answer(i)} disabled={feedback != null}>{o}</Button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Observation flash ---------- */
const OBS_SYMBOLS = ["▲", "●", "◆", "★", "✚", "♠"];
type ObsRound = { grid: string[]; question: string; options: string[]; answer: number };
function makeObsRound(): ObsRound {
  const grid = Array.from({ length: 16 }, () => OBS_SYMBOLS[Math.floor(Math.random() * OBS_SYMBOLS.length)]);
  const target = OBS_SYMBOLS[Math.floor(Math.random() * OBS_SYMBOLS.length)];
  const count = grid.filter((s) => s === target).length;
  const opts = new Set<number>([count]);
  while (opts.size < 4) opts.add(Math.max(0, count + (Math.random() > 0.5 ? 1 : -1) * (1 + Math.floor(Math.random() * 3))));
  const arr = [...opts].sort(() => Math.random() - 0.5);
  return { grid, question: `How many ${target} were in the grid?`, options: arr.map(String), answer: arr.indexOf(count) };
}

export function ObservationGame() {
  const { finish, saved, reset } = useFinish("mind", "observation", "Brain game — Observation Flash");
  const [phase, setPhase] = useState<"idle" | "show" | "ask" | "done">("idle");
  const [rounds] = useState<ObsRound[]>(() => Array.from({ length: 5 }, makeObsRound));
  const [ri, setRi] = useState(0);
  const [correct, setCorrect] = useState(0);

  function start() { reset(); setRi(0); setCorrect(0); setPhase("show"); }
  useEffect(() => {
    if (phase === "show") {
      const t = setTimeout(() => setPhase("ask"), 4000);
      return () => clearTimeout(t);
    }
  }, [phase, ri]);

  function answer(i: number) {
    const c = i === rounds[ri].answer ? correct + 1 : correct;
    setCorrect(c);
    if (ri + 1 >= rounds.length) {
      setPhase("done");
      finish(c * 20, { correct: c });
    } else {
      setRi(ri + 1);
      setPhase("show");
    }
  }

  if (phase === "done") return <Result score={correct * 20} saved={saved} onReplay={start} extra={`${correct}/5 observations correct. (New grids on refresh.)`} />;
  if (phase === "idle")
    return (
      <div className="text-center py-6">
        <p className="text-sm text-neutral-500 mb-4">A grid flashes for 4 seconds. Study it — then answer what was there. Five rounds.</p>
        <Button onClick={start}><Play size={14} /> Start</Button>
      </div>
    );
  const round = rounds[ri];
  return (
    <div className="py-4 text-center">
      <div className="text-xs text-neutral-500 mb-4">Round {ri + 1}/5 {phase === "show" && "· memorize!"}</div>
      {phase === "show" ? (
        <div className="grid grid-cols-4 gap-1.5 max-w-60 mx-auto">
          {round.grid.map((s, i) => (
            <div key={i} className="aspect-square rounded-lg border border-neutral-200 flex items-center justify-center text-xl">{s}</div>
          ))}
        </div>
      ) : (
        <>
          <div className="text-lg font-medium">{round.question}</div>
          <div className="grid grid-cols-4 gap-2 mt-6 max-w-sm mx-auto">
            {round.options.map((o, i) => (
              <Button key={i} variant="outline" onClick={() => answer(i)}>{o}</Button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ---------- Reaction lab (sports) ---------- */
export function ReactionTest() {
  const { finish, saved, reset } = useFinish("sports", "reaction-test", "Reaction lab — 5 attempts");
  const [phase, setPhase] = useState<"idle" | "wait" | "go" | "between" | "done">("idle");
  const [times, setTimes] = useState<number[]>([]);
  const [last, setLast] = useState<number | null>(null);
  const [falseStart, setFalseStart] = useState(false);
  const startAt = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  function arm() {
    setFalseStart(false);
    setPhase("wait");
    timer.current = setTimeout(() => {
      startAt.current = performance.now();
      setPhase("go");
    }, 1500 + Math.random() * 2500);
  }

  function start() { reset(); setTimes([]); setLast(null); arm(); }

  function click() {
    if (phase === "wait") {
      if (timer.current) clearTimeout(timer.current);
      setFalseStart(true);
      setPhase("between");
      return;
    }
    if (phase === "go") {
      const ms = Math.round(performance.now() - startAt.current);
      const t = [...times, ms];
      setTimes(t);
      setLast(ms);
      if (t.length >= 5) {
        const avg = Math.round(t.reduce((s, x) => s + x, 0) / t.length);
        const score = avg < 250 ? 100 : avg < 300 ? 85 : avg < 350 ? 70 : avg < 450 ? 55 : 40;
        setPhase("done");
        finish(score, { avgMs: avg, attempts: t });
      } else setPhase("between");
    }
  }

  const avg = times.length ? Math.round(times.reduce((s, x) => s + x, 0) / times.length) : null;
  if (phase === "done" && avg != null) {
    const score = avg < 250 ? 100 : avg < 300 ? 85 : avg < 350 ? 70 : avg < 450 ? 55 : 40;
    return <Result score={score} saved={saved} onReplay={start} extra={`Average ${avg}ms across 5 attempts (${times.join(", ")} ms).`} />;
  }
  if (phase === "idle")
    return (
      <div className="text-center py-6">
        <p className="text-sm text-neutral-500 mb-4 max-w-sm mx-auto">
          Wait for the panel to turn black, then click as fast as you can. Five attempts. Early clicks are false starts.
        </p>
        <Button onClick={start}><Play size={14} /> Begin test</Button>
      </div>
    );
  return (
    <div className="py-4">
      <div className="text-center text-xs text-neutral-500 mb-3">
        Attempt {Math.min(5, times.length + 1)}/5 {avg != null && `· avg ${avg}ms`} {last != null && `· last ${last}ms`}
      </div>
      <button
        onClick={phase === "between" ? arm : click}
        className={cn(
          "w-full h-56 rounded-2xl border text-lg font-medium transition-colors cursor-pointer select-none",
          phase === "go" ? "bg-neutral-950 text-white border-neutral-950" : "bg-neutral-50 border-neutral-200 text-neutral-600"
        )}
      >
        {phase === "wait" && <span className="soft-pulse">Wait for black…</span>}
        {phase === "go" && "CLICK NOW"}
        {phase === "between" && (falseStart ? "False start! Click to retry this attempt." : `${last}ms — click for next attempt`)}
      </button>
    </div>
  );
}

/* ---------- Registry & grid ---------- */
export const GAME_COMPONENTS: Record<string, () => React.ReactElement> = {
  sequence: SequenceGame,
  pairs: PairsGame,
  math: MathGame,
  stroop: StroopGame,
  pattern: PatternGame,
  observation: ObservationGame,
};

export function GamesGrid({ initialGame }: { initialGame?: string }) {
  const { state } = useApp();
  const [active, setActive] = useState<string | null>(initialGame ?? null);
  const bests = useMemo(() => {
    const m: Record<string, number> = {};
    for (const a of state.activities) {
      if (a.category === "mind" && a.score != null) m[a.refId] = Math.max(m[a.refId] ?? 0, a.score);
    }
    return m;
  }, [state.activities]);

  if (active) {
    const game = MIND_GAMES.find((g) => g.id === active);
    const Comp = GAME_COMPONENTS[active];
    return (
      <Card className="p-5 sm:p-6">
        <div className="flex items-center justify-between mb-2">
          <div>
            <div className="font-semibold tracking-tight">{game?.title}</div>
            <div className="text-xs text-neutral-400">{game?.skill} · best score {bests[active] ?? "—"}</div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setActive(null)}>All games</Button>
        </div>
        {Comp ? <Comp key={active} /> : null}
      </Card>
    );
  }
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger">
      {MIND_GAMES.map((g: MindGame) => (
        <Card key={g.id} hover className="p-5 flex flex-col">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">{g.skill}</div>
          <div className="font-semibold tracking-tight mt-1">{g.title}</div>
          <p className="text-xs text-neutral-500 mt-1.5 flex-1">{g.description}</p>
          <div className="flex items-center justify-between mt-4">
            <span className="text-xs text-neutral-400">Best: {bests[g.id] ?? "—"} · ~{g.minutes} min</span>
            <Button size="sm" onClick={() => setActive(g.id)}><Play size={13} /> Play</Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
