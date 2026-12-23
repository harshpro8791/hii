"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Chess, type Move, type Square } from "chess.js";
import { Button, Card, cn, LevelBadge } from "@/components/ui";
import { useApp } from "@/components/store";
import { CHESS_PUZZLES, type ChessPuzzle } from "@/content/chess";
import { CheckCircle2, Lightbulb, RotateCcw, Undo2, Crown } from "lucide-react";

const GLYPHS: Record<string, Record<string, string>> = {
  w: { k: "♔", q: "♕", r: "♖", b: "♗", n: "♘", p: "♙" },
  b: { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" },
};

export function ChessBoard({
  chess,
  selected,
  targets,
  lastMove,
  onSquare,
  disabled,
}: {
  chess: Chess;
  selected?: string | null;
  targets?: string[];
  lastMove?: { from: string; to: string } | null;
  onSquare?: (sq: string) => void;
  disabled?: boolean;
}) {
  const board = chess.board();
  return (
    <div className="w-full max-w-md mx-auto select-none">
      <div className="grid grid-cols-8 rounded-xl overflow-hidden border border-neutral-300 shadow-sm">
        {board.map((row, ri) =>
          row.map((cell, ci) => {
            const sq = cell?.square ?? (String.fromCharCode(97 + ci) + String(8 - ri));
            const light = (ri + ci) % 2 === 0;
            const isSel = selected === sq;
            const isTarget = targets?.includes(sq);
            const isLast = lastMove && (lastMove.from === sq || lastMove.to === sq);
            return (
              <button
                key={sq}
                onClick={() => !disabled && onSquare?.(sq)}
                className={cn(
                  "aspect-square relative flex items-center justify-center cursor-pointer",
                  light ? "chess-square-light" : "chess-square-dark",
                  isLast && "chess-square-last",
                  isSel && "chess-square-selected"
                )}
                aria-label={sq}
              >
                {cell && (
                  <span
                    className={cn("leading-none", cell.color === "w" ? "text-white" : "text-neutral-900")}
                    style={{
                      fontSize: "clamp(20px, 5.2vw, 34px)",
                      textShadow: cell.color === "w" ? "0 1px 2px rgba(0,0,0,0.7)" : "0 1px 1px rgba(255,255,255,0.3)",
                    }}
                  >
                    {GLYPHS[cell.color][cell.type]}
                  </span>
                )}
                {isTarget && (
                  <span className={cn("absolute rounded-full", cell ? "inset-0 border-[3px] border-neutral-900/40" : "h-3 w-3 bg-neutral-900/25")} />
                )}
                {ci === 0 && <span className="absolute top-0.5 left-1 text-[9px] text-neutral-500 font-medium">{8 - ri}</span>}
                {ri === 7 && <span className="absolute bottom-0.5 right-1 text-[9px] text-neutral-500 font-medium">{String.fromCharCode(97 + ci)}</span>}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

/* ---------------- Engine ---------------- */
const VAL: Record<string, number> = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };

function evaluate(c: Chess): number {
  let s = 0;
  const board = c.board();
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const cell = board[r][f];
      if (!cell) continue;
      let v = VAL[cell.type];
      const centerDist = Math.abs(3.5 - f) + Math.abs(3.5 - r);
      if (cell.type === "n" || cell.type === "p") v += Math.round((7 - centerDist) * 3);
      s += cell.color === "w" ? v : -v;
    }
  }
  return s;
}

function negamax(c: Chess, depth: number, alpha: number, beta: number): number {
  if (c.isCheckmate()) return -100000 - depth;
  if (c.isStalemate() || c.isDraw()) return 0;
  if (depth === 0) return (c.turn() === "w" ? 1 : -1) * evaluate(c);
  const moves = c.moves({ verbose: true }) as Move[];
  moves.sort((a, b) => (b.captured ? VAL[b.captured] : 0) - (a.captured ? VAL[a.captured] : 0));
  let best = -Infinity;
  for (const m of moves) {
    c.move(m);
    const score = -negamax(c, depth - 1, -beta, -alpha);
    c.undo();
    if (score > best) best = score;
    if (best > alpha) alpha = best;
    if (alpha >= beta) break;
  }
  return best;
}

function engineMove(c: Chess, depth: number): Move | null {
  const moves = c.moves({ verbose: true }) as Move[];
  if (!moves.length) return null;
  moves.sort((a, b) => (b.captured ? VAL[b.captured] : 0) - (a.captured ? VAL[a.captured] : 0));
  let best: Move | null = null;
  let bestScore = -Infinity;
  for (const m of moves) {
    c.move(m);
    const score = -negamax(c, depth - 1, -Infinity, Infinity) + Math.random() * 8;
    c.undo();
    if (score > bestScore) {
      bestScore = score;
      best = m;
    }
  }
  return best;
}

/* ---------------- Play vs AI ---------------- */
export function PlayVsAI() {
  const { state, completeActivity } = useApp();
  const chessRef = useRef(new Chess());
  const [, force] = useState(0);
  const rerender = () => force((n) => n + 1);
  const [selected, setSelected] = useState<string | null>(null);
  const [thinking, setThinking] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const firedRef = useRef(false);
  const level = state.user.profile.chessLevel ?? "beginner";
  const depth = level === "advanced" ? 3 : level === "intermediate" ? 2 : 1;
  const chess = chessRef.current;

  const targets = useMemo(() => {
    if (!selected) return [];
    return (chess.moves({ square: selected as never, verbose: true }) as Move[]).map((m) => String(m.to));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, chess.fen()]);

  const lastMove = useMemo(() => {
    const h = chess.history({ verbose: true }) as Move[];
    return h.length ? { from: h[h.length - 1].from, to: h[h.length - 1].to } : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chess.fen()]);

  const finishGame = useCallback(
    (outcome: "win" | "draw" | "loss", label: string) => {
      setResult(label);
      if (firedRef.current) return;
      firedRef.current = true;
      const xp = outcome === "win" ? 60 : outcome === "draw" ? 35 : 20;
      const score = outcome === "win" ? 100 : outcome === "draw" ? 50 : 25;
      completeActivity({ category: "chess", refId: "ai-game", title: `Chess vs Academy Engine — ${outcome}`, xp, score, meta: { moves: chess.history().length } });
    },
    [completeActivity, chess]
  );

  const checkEnd = useCallback((): boolean => {
    if (chess.isCheckmate()) {
      finishGame(chess.turn() === "b" ? "win" : "loss", chess.turn() === "b" ? "Checkmate — you win!" : "Checkmate — the engine wins.");
      return true;
    }
    if (chess.isStalemate()) { finishGame("draw", "Stalemate — draw."); return true; }
    if (chess.isDraw()) { finishGame("draw", "Draw (repetition / 50-move / material)."); return true; }
    return false;
  }, [chess, finishGame]);

  function onSquare(sq: string) {
    if (result || thinking || chess.turn() !== "w") return;
    const piece = chess.get(sq as never);
    if (selected && targets.includes(sq)) {
      try {
        chess.move({ from: selected as Square, to: sq as Square, promotion: "q" });
      } catch {
        setSelected(null);
        return;
      }
      setSelected(null);
      rerender();
      if (checkEnd()) return;
      setThinking(true);
      setTimeout(() => {
        const m = engineMove(chess, depth + 1);
        if (m) chess.move(m);
        setThinking(false);
        rerender();
        checkEnd();
      }, 350);
    } else if (piece && piece.color === "w") {
      setSelected(sq === selected ? null : sq);
    } else {
      setSelected(null);
    }
  }

  function newGame() {
    chessRef.current = new Chess();
    firedRef.current = false;
    setSelected(null);
    setResult(null);
    setThinking(false);
    rerender();
  }

  function undo() {
    if (thinking || result) return;
    if (chess.history().length >= 2) {
      chess.undo();
      chess.undo();
      setSelected(null);
      rerender();
    }
  }

  const status = result
    ? result
    : thinking
      ? "Engine is thinking…"
      : chess.isCheck()
        ? "Check! Your king is attacked."
        : "Your move — you play White.";

  return (
    <div className="grid lg:grid-cols-[1fr_260px] gap-6 items-start">
      <div>
        <ChessBoard chess={chess} selected={selected} targets={targets} lastMove={lastMove} onSquare={onSquare} disabled={thinking || !!result} />
      </div>
      <Card className="p-5">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">Academy Engine</div>
        <div className="text-sm text-neutral-700 mt-2 min-h-10">{status}</div>
        <div className="text-xs text-neutral-400 mt-1">
          Difficulty: {level} (search depth {depth + 1}). Change in Settings → training levels.
        </div>
        <div className="flex flex-col gap-2 mt-4">
          <Button onClick={newGame} variant={result ? "primary" : "outline"}><RotateCcw size={14} /> New game</Button>
          <Button onClick={undo} variant="outline" disabled={thinking || !!result || chess.history().length < 2}><Undo2 size={14} /> Undo move</Button>
        </div>
        <div className="mt-4 border-t border-neutral-100 pt-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-1.5">Moves</div>
          <div className="text-xs text-neutral-500 leading-relaxed max-h-32 overflow-y-auto">
            {chess.history().length ? chess.history().reduce<string[]>((acc, m, i) => {
              if (i % 2 === 0) acc.push(`${i / 2 + 1}. ${m}`);
              else acc[acc.length - 1] += ` ${m}`;
              return acc;
            }, []).join("  ·  ") : "No moves yet."}
          </div>
        </div>
        <p className="text-[11px] text-neutral-400 mt-3">Results are logged to your chess progress: win +60 XP, draw +35, loss +20 — playing is training.</p>
      </Card>
    </div>
  );
}

/* ---------------- Puzzles ---------------- */
export function PuzzleRunner({ puzzle, onBack }: { puzzle: ChessPuzzle; onBack: () => void }) {
  const { completeActivity } = useApp();
  const chessRef = useRef(new Chess(puzzle.fen));
  const [, force] = useState(0);
  const rerender = () => force((n) => n + 1);
  const [selected, setSelected] = useState<string | null>(null);
  const [idx, setIdx] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [msg, setMsg] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const firedRef = useRef(false);
  const chess = chessRef.current;

  const targets = useMemo(() => {
    if (!selected) return [];
    return (chess.moves({ square: selected as never, verbose: true }) as Move[]).map((m) => String(m.to));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, chess.fen()]);

  function markSolved() {
    setSolved(true);
    if (firedRef.current) return;
    firedRef.current = true;
    const score = Math.max(40, 100 - attempts * 15);
    completeActivity({ category: "chess", refId: puzzle.id, title: `Chess puzzle — ${puzzle.title}`, xp: 35, score, meta: { attempts } });
  }

  function onSquare(sq: string) {
    if (solved || chess.turn() !== "w") return;
    const piece = chess.get(sq as never);
    if (selected && targets.includes(sq)) {
      const uci = selected + sq + "q";
      const uciPlain = selected + sq;
      const expected = puzzle.line[idx];
      let moved: Move;
      try {
        moved = chess.move({ from: selected as Square, to: sq as Square, promotion: "q" });
      } catch {
        setSelected(null);
        return;
      }
      setSelected(null);
      const matches = expected === uci || expected === uciPlain;
      const isMate = puzzle.goalType === "mate" && chess.isCheckmate();
      const isPromo = puzzle.goalType === "promote" && moved.promotion;
      if (matches || isMate || isPromo) {
        setMsg(null);
        const next = idx + 1;
        if (matches && next < puzzle.line.length) {
          setIdx(next);
          rerender();
          setTimeout(() => {
            const reply = puzzle.line[next];
            try {
              chess.move({ from: reply.slice(0, 2) as Square, to: reply.slice(2, 4) as Square, promotion: reply.length > 4 ? reply[4] : undefined });
            } catch { /* line verified */ }
            setIdx(next + 1);
            rerender();
            if (next + 1 >= puzzle.line.length) markSolved();
          }, 450);
        } else {
          setIdx(next);
          rerender();
          markSolved();
        }
      } else {
        chess.undo();
        setAttempts((a) => a + 1);
        setMsg("Legal, but not the solution. Look for the forcing move.");
        rerender();
      }
    } else if (piece && piece.color === "w") {
      setSelected(sq === selected ? null : sq);
    } else {
      setSelected(null);
    }
  }

  function resetPuzzle() {
    chessRef.current = new Chess(puzzle.fen);
    setIdx(0);
    setSelected(null);
    setMsg(null);
    setSolved(false);
    setShowHint(false);
    firedRef.current = false;
    rerender();
  }

  return (
    <div className="grid lg:grid-cols-[1fr_280px] gap-6 items-start">
      <ChessBoard chess={chess} selected={selected} targets={targets} onSquare={onSquare} disabled={solved} />
      <Card className="p-5">
        <div className="flex items-center gap-2">
          <LevelBadge level={puzzle.level} />
          <span className="text-xs text-neutral-400">{puzzle.goalType === "mate" ? "Checkmate" : "Promotion"}</span>
        </div>
        <div className="font-semibold tracking-tight mt-2">{puzzle.title}</div>
        <p className="text-sm text-neutral-600 mt-1">{puzzle.goal}</p>
        {msg && !solved && <div className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2 mt-3">{msg}</div>}
        {solved ? (
          <div className="mt-4">
            <div className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={16} /> Solved — +35 XP</div>
            <p className="text-xs text-neutral-500 mt-2 leading-relaxed">{puzzle.explanation}</p>
            <div className="flex gap-2 mt-4">
              <Button size="sm" variant="outline" onClick={resetPuzzle}><RotateCcw size={13} /> Replay</Button>
              <Button size="sm" onClick={onBack}>All puzzles</Button>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-2">
            <Button size="sm" variant="outline" className="w-full" onClick={() => setShowHint((h) => !h)}>
              <Lightbulb size={13} /> {showHint ? "Hide hint" : "Show hint"}
            </Button>
            {showHint && <p className="text-xs text-neutral-500 bg-neutral-50 rounded-lg px-3 py-2">{puzzle.hint}</p>}
            <Button size="sm" variant="ghost" className="w-full" onClick={resetPuzzle}><RotateCcw size={13} /> Reset position</Button>
            <Button size="sm" variant="ghost" className="w-full" onClick={onBack}>All puzzles</Button>
            <p className="text-[11px] text-neutral-400">Attempts: {attempts} · fewer attempts = higher score.</p>
          </div>
        )}
      </Card>
    </div>
  );
}

export function PuzzleList({ initialPuzzle }: { initialPuzzle?: string }) {
  const { state } = useApp();
  const [activeId, setActiveId] = useState<string | null>(initialPuzzle ?? null);
  const solved = useMemo(
    () => new Set(state.activities.filter((a) => a.category === "chess" && a.refId.startsWith("puzzle-")).map((a) => a.refId)),
    [state.activities]
  );
  const active = CHESS_PUZZLES.find((p) => p.id === activeId);
  if (active) return <PuzzleRunner key={active.id} puzzle={active} onBack={() => setActiveId(null)} />;
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger">
      {CHESS_PUZZLES.map((p) => (
        <Card key={p.id} hover className="p-5 flex flex-col">
          <div className="flex items-center justify-between">
            <LevelBadge level={p.level} />
            {solved.has(p.id) && <span className="inline-flex items-center gap-1 text-xs font-medium"><CheckCircle2 size={13} /> Solved</span>}
          </div>
          <div className="font-semibold tracking-tight mt-2">{p.title}</div>
          <p className="text-xs text-neutral-500 mt-1 flex-1">{p.goal}</p>
          <Button size="sm" className="mt-4" onClick={() => setActiveId(p.id)}>
            <Crown size={13} /> {solved.has(p.id) ? "Solve again" : "Solve"}
          </Button>
        </Card>
      ))}
    </div>
  );
}
