"use client";

import { useState } from "react";
import type { Level } from "@/lib/types";
import { TECHNIQUES, type Technique } from "@/content/moves";
import { LEVEL_ORDER, levelLocked, unlockedLevel } from "@/lib/level";
import { useApp } from "@/components/store";
import { Button, Card, LevelBadge, Modal, cn } from "@/components/ui";
import { DrillPlayer } from "@/components/drill-player";
import { CheckCircle2, Lock, Play, ShieldAlert } from "lucide-react";

const XP_BY_LEVEL: Record<Level, number> = { beginner: 20, intermediate: 30, advanced: 45 };

function TechniqueDetail({ tech, onClose }: { tech: Technique; onClose: () => void }) {
  const { completeActivity, saveLessonState } = useApp();
  const [practicing, setPracticing] = useState(false);

  if (practicing) {
    return (
      <DrillPlayer
        title={tech.name}
        drills={[{ name: tech.name, seconds: tech.seconds, instruction: `${tech.dose}. ${tech.steps[tech.steps.length - 1]}`, kind: tech.kind }]}
        restSeconds={0}
        finishXp={XP_BY_LEVEL[tech.level]}
        onExit={onClose}
        onFinish={async () => {
          const ok = await completeActivity({
            category: "fitness",
            refId: tech.id,
            title: `Technique practice — ${tech.name}`,
            xp: XP_BY_LEVEL[tech.level],
            meta: { level: tech.level },
          });
          if (ok) saveLessonState(`fitness:${tech.id}`, "completed", 100);
        }}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
        <LevelBadge level={tech.level} />
        <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 uppercase tracking-wider text-[10px]">{tech.kind}</span>
        <span>{tech.dose}</span>
        <span>· +{XP_BY_LEVEL[tech.level]} XP per logged practice</span>
      </div>
      {tech.supervision && (
        <div className="flex gap-2.5 rounded-xl border border-neutral-300 bg-neutral-50 px-4 py-3 text-xs text-neutral-600">
          <ShieldAlert size={16} className="shrink-0 mt-0.5" />
          <span>Advanced technique: solo air-form study only here. Any pad, partner or contact application requires a qualified instructor and proper supervision.</span>
        </div>
      )}
      <section>
        <h3 className="text-sm font-semibold tracking-tight mb-2.5">Step-by-step</h3>
        <ol className="space-y-2.5">
          {tech.steps.map((s, i) => (
            <li key={i} className="flex gap-3 text-sm text-neutral-700 leading-relaxed">
              <span className="h-6 w-6 rounded-full bg-neutral-950 text-white text-xs font-semibold flex items-center justify-center shrink-0">{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      </section>
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-neutral-200 p-3.5">
          <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-1">Safety</div>
          <p className="text-xs text-neutral-600 leading-relaxed">{tech.safety}</p>
        </div>
        <div className="rounded-xl border border-neutral-200 p-3.5">
          <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-1">Classic mistake</div>
          <p className="text-xs text-neutral-600 leading-relaxed">{tech.mistake}</p>
        </div>
      </div>
      <Button className="w-full" size="lg" onClick={() => setPracticing(true)}>
        <Play size={15} /> Start timed practice ({tech.seconds}s)
      </Button>
    </div>
  );
}

export function TechniqueLibrary({ onGoExams }: { onGoExams: () => void }) {
  const { state } = useApp();
  const [open, setOpen] = useState<Technique | null>(null);
  const unlocked = unlockedLevel(state, "fitness");
  const practiced = (id: string) => state.lessonStates[`fitness:${id}`]?.status === "completed";
  const totalPracticed = TECHNIQUES.filter((t) => practiced(t.id)).length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <p className="text-xs text-neutral-500 max-w-xl">
          The 0-to-pro movement curriculum: every technique taught step-by-step with safety notes, classic mistakes and
          a built-in practice timer. {totalPracticed}/{TECHNIQUES.length} techniques trained. Levels unlock through the Level-Up exams.
        </p>
        <Button variant="outline" size="sm" onClick={onGoExams}>Level up →</Button>
      </div>
      <div className="space-y-8">
        {LEVEL_ORDER.map((level) => {
          const locked = levelLocked(state, "fitness", level);
          const techs = TECHNIQUES.filter((t) => t.level === level);
          return (
            <section key={level}>
              <div className="flex items-center gap-2 mb-3">
                <h2 className="text-lg font-semibold tracking-tight capitalize">{level}</h2>
                {locked && (
                  <span className="inline-flex items-center gap-1 text-xs text-neutral-400">
                    <Lock size={12} /> pass the {LEVEL_ORDER[LEVEL_ORDER.indexOf(level) - 1]} exam to unlock
                  </span>
                )}
                {!locked && <span className="text-xs text-neutral-400">{techs.filter((t) => practiced(t.id)).length}/{techs.length} trained</span>}
              </div>
              <div className={cn("grid sm:grid-cols-2 lg:grid-cols-3 gap-3", locked && "opacity-50 pointer-events-none select-none")}>
                {techs.map((t) => (
                  <Card key={t.id} hover className="p-4 flex flex-col">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.16em] text-neutral-400">{t.kind}</span>
                      {practiced(t.id) && <CheckCircle2 size={14} />}
                    </div>
                    <div className="text-sm font-semibold mt-1.5">{t.name}</div>
                    <div className="text-[11px] text-neutral-400 mt-0.5">{t.dose}{t.supervision ? " · supervision notes" : ""}</div>
                    <Button size="sm" variant="outline" className="mt-3" onClick={() => setOpen(t)}>
                      {practiced(t.id) ? "Review & practice" : "Learn the move"}
                    </Button>
                  </Card>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <Modal open={open != null} onClose={() => setOpen(null)} title={open?.name ?? ""} wide>
        {open && <TechniqueDetail tech={open} onClose={() => setOpen(null)} />}
      </Modal>
    </div>
  );
}
