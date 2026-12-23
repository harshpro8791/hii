"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useApp } from "@/components/store";
import { Card, LevelBadge, PageHeader, Ring, Tabs } from "@/components/ui";
import { LessonModal } from "@/components/lesson";
import { PlayVsAI, PuzzleList } from "@/components/chess";
import { LevelExams } from "@/components/exams";
import { CHESS_LESSONS } from "@/content/chess";
import type { Lesson } from "@/lib/types";
import { levelLocked, unlockedLevel, LEVEL_ORDER } from "@/lib/level";
import { Check, Clock, Lock, Swords } from "lucide-react";
import { cn } from "@/components/ui";

export function ChessView() {
  const params = useSearchParams();
  const { state, stats, toast } = useApp();
  const [tab, setTab] = useState(() => params.get("tab") ?? "curriculum");
  const [open, setOpen] = useState<Lesson | null>(() => CHESS_LESSONS.find((l) => l.id === params.get("lesson")) ?? null);
  const s = stats.byCategory.chess;
  const completed = CHESS_LESSONS.filter((l) => state.lessonStates[`chess:${l.id}`]?.status === "completed").length;

  return (
    <div>
      <PageHeader
        kicker="Faculty"
        title="Chess Academy"
        sub="Rules to endgames: structured lessons, verified tactical puzzles and a built-in engine opponent that scales with your level."
        right={
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm font-semibold">{s?.tierName ?? "Novice"}</div>
              <div className="text-xs text-neutral-400">{s?.xp ?? 0} XP · {completed}/{CHESS_LESSONS.length} lessons</div>
            </div>
            <Ring value={s?.tierPct ?? 0} size={64} stroke={5}>
              <span className="text-[10px] font-bold uppercase">{(s?.tierName ?? "N").slice(0, 3)}</span>
            </Ring>
          </div>
        }
      />
      <Tabs
        tabs={[
          { id: "curriculum", label: "Curriculum" },
          { id: "puzzles", label: "Tactical Puzzles" },
          { id: "play", label: "Play vs Engine" },
          { id: "exams", label: "Level Up" },
        ]}
        active={tab}
        onChange={setTab}
      />
      <div className="mt-6">
        {tab === "curriculum" && (
          <>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3">
            <div className="text-xs text-neutral-600">
              Unlocked level: <b className="capitalize">{unlockedLevel(state, "chess")}</b> — pass level exams to open harder lessons and certify Master rank.
            </div>
            <button onClick={() => setTab("exams")} className="text-xs font-medium underline underline-offset-4 cursor-pointer">Level up →</button>
          </div>
          <Card className="divide-y divide-neutral-100">
            {CHESS_LESSONS.map((l, i) => {
              const done = state.lessonStates[`chess:${l.id}`]?.status === "completed";
              const locked = levelLocked(state, "chess", l.level) && !done;
              const gateExam = LEVEL_ORDER[Math.max(0, LEVEL_ORDER.indexOf(l.level) - 1)];
              return (
                <button
                  key={l.id}
                  onClick={() => {
                    if (locked) {
                      toast(`Locked — pass the ${gateExam} chess exam to open ${l.level} lessons.`);
                      setTab("exams");
                    } else setOpen(l);
                  }}
                  className={cn("w-full flex items-center gap-4 p-4 text-left hover:bg-neutral-50 transition-colors cursor-pointer", locked && "opacity-55")}
                >
                  <span className="text-xs text-neutral-300 tabular-nums w-6">{String(i + 1).padStart(2, "0")}</span>
                  <span className={cn("h-6 w-6 rounded-full border flex items-center justify-center shrink-0", done ? "bg-neutral-900 border-neutral-900 text-white" : locked ? "border-neutral-300 text-neutral-400" : "border-neutral-300 text-transparent")}>
                    {locked ? <Lock size={11} /> : <Check size={13} />}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold">{l.title}</span>
                      <LevelBadge level={l.level} />
                    </span>
                    <span className="block text-xs text-neutral-500 mt-0.5 line-clamp-1">{l.summary}</span>
                  </span>
                  <span className="hidden sm:flex items-center gap-1 text-xs text-neutral-400 shrink-0"><Clock size={12} /> {l.minutes}m · {l.xp} XP</span>
                </button>
              );
            })}
          </Card>
          </>
        )}
        {tab === "exams" && <LevelExams slug="chess" category="chess" />}
        {tab === "puzzles" && <PuzzleList initialPuzzle={params.get("puzzle") ?? undefined} />}
        {tab === "play" && (
          <div>
            <div className="flex items-center gap-2 text-xs text-neutral-400 mb-4">
              <Swords size={14} /> Full rules enforced (castling, en passant, promotion, draws). The engine searches deeper as your chess level rises in Settings.
            </div>
            <PlayVsAI />
          </div>
        )}
      </div>
      <LessonModal category="chess" lesson={open} onClose={() => setOpen(null)} onOpenWidget={() => setTab("play")} />
    </div>
  );
}
