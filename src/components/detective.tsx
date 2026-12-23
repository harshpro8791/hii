"use client";

import { useMemo, useState } from "react";
import { Button, Card, cn, LevelBadge } from "@/components/ui";
import { Quiz } from "@/components/quiz";
import { useApp } from "@/components/store";
import { CASES, type MysteryCase } from "@/content/detective";
import { CheckCircle2, Eye, FileSearch, Scale, ShieldCheck, UserRound } from "lucide-react";

function CaseDetail({ c, onBack }: { c: MysteryCase; onBack: () => void }) {
  const { state, completeActivity } = useApp();
  const [examined, setExamined] = useState<Set<string>>(new Set());
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [accused, setAccused] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);
  const previouslySolved = state.activities.some((a) => a.category === "detective" && a.refId === c.id);

  const correct = accused === c.culprit;
  const cluePct = examined.size / c.clues.length;
  const score = Math.round(cluePct * 30 + (quizScore ?? 0) * 0.4 + (correct ? 30 : 0));

  async function submit() {
    if (!accused) return;
    setSubmitted(true);
    const xp = previouslySolved ? 15 : Math.round(c.xp * (0.5 + score / 200));
    const ok = await completeActivity({
      category: "detective",
      refId: c.id,
      title: `${previouslySolved ? "Case review" : "Case"} — ${c.title}`,
      xp,
      score,
      meta: { correct, cluesExamined: examined.size },
    });
    setSaved(ok);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <LevelBadge level={c.difficulty} />
          <span className="text-xs text-neutral-400">~{c.minutes} min · up to {c.xp} XP</span>
          {previouslySolved && <span className="inline-flex items-center gap-1 text-xs font-medium"><CheckCircle2 size={13} /> Previously solved</span>}
        </div>
        <Button variant="ghost" size="sm" onClick={onBack}>All cases</Button>
      </div>

      <Card className="p-5">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-2 flex items-center gap-1.5"><FileSearch size={13} /> Briefing</div>
        <p className="text-sm text-neutral-700 leading-relaxed">{c.briefing}</p>
        <div className="mt-3 border-t border-neutral-100 pt-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-2">Scene notes</div>
          <ul className="space-y-1.5">
            {c.scene.map((s, i) => (
              <li key={i} className="text-sm text-neutral-600 flex gap-2"><span className="text-neutral-300">—</span>{s}</li>
            ))}
          </ul>
        </div>
      </Card>

      <section>
        <h3 className="text-sm font-semibold tracking-tight mb-1 flex items-center gap-1.5"><Eye size={14} /> Evidence — examine each item ({examined.size}/{c.clues.length})</h3>
        <p className="text-xs text-neutral-400 mb-3">Click a clue to reveal its analysis. Examined evidence contributes to your score.</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {c.clues.map((clue) => {
            const open = examined.has(clue.id);
            return (
              <button
                key={clue.id}
                onClick={() => setExamined((s) => new Set(s).add(clue.id))}
                className={cn(
                  "text-left rounded-xl border p-4 transition-all cursor-pointer",
                  open ? "border-neutral-900 bg-white" : "border-neutral-200 bg-neutral-50 hover:border-neutral-400"
                )}
              >
                <div className="text-sm font-semibold flex items-center justify-between">
                  {clue.name}
                  {!open && <span className="text-[10px] uppercase tracking-wider text-neutral-400">Examine</span>}
                </div>
                {open ? (
                  <>
                    <p className="text-xs text-neutral-600 mt-1.5">{clue.detail}</p>
                    <p className="text-xs text-neutral-900 font-medium mt-2 border-t border-neutral-100 pt-2">Analyst note: {clue.insight}</p>
                  </>
                ) : (
                  <p className="text-xs text-neutral-400 mt-1.5">Sealed evidence item.</p>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold tracking-tight mb-3 flex items-center gap-1.5"><UserRound size={14} /> Suspect statements</h3>
        <div className="grid sm:grid-cols-3 gap-3">
          {c.suspects.map((s) => (
            <Card key={s.id} className="p-4">
              <div className="text-sm font-semibold">{s.name}</div>
              <div className="text-[11px] uppercase tracking-wider text-neutral-400">{s.role}</div>
              <p className="text-xs text-neutral-600 mt-2 italic leading-relaxed">“{s.statement}”</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold tracking-tight mb-3 flex items-center gap-1.5"><Scale size={14} /> Deduction check</h3>
        <Quiz questions={c.questions} onDone={setQuizScore} />
      </section>

      <section>
        <h3 className="text-sm font-semibold tracking-tight mb-1">Your accusation</h3>
        <p className="text-xs text-neutral-400 mb-3">Weigh the constraints, then commit. All scenarios are fictional and educational.</p>
        <div className="grid sm:grid-cols-3 gap-2">
          {c.suspects.map((s) => (
            <button
              key={s.id}
              disabled={submitted}
              onClick={() => setAccused(s.id)}
              className={cn(
                "rounded-xl border px-4 py-3 text-sm font-medium transition-all cursor-pointer disabled:cursor-default",
                accused === s.id ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-200 hover:border-neutral-500"
              )}
            >
              {s.name}
            </button>
          ))}
        </div>
        {!submitted && (
          <Button className="w-full mt-4" size="lg" disabled={!accused || quizScore == null} onClick={submit}>
            Close the case
          </Button>
        )}
        {!submitted && quizScore == null && (
          <p className="text-xs text-neutral-400 mt-2 text-center">Complete the deduction check first.</p>
        )}
      </section>

      {submitted && (
        <Card className="p-5 border-neutral-900">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="font-semibold tracking-tight flex items-center gap-2">
              <ShieldCheck size={17} /> {correct ? "Correct — case closed." : "Not quite — review the reasoning."}
            </div>
            <div className="text-sm font-semibold">{score}/100 {saved && "· XP saved"}</div>
          </div>
          <div className="text-sm text-neutral-700 mt-2">
            The culprit: <b>{c.suspects.find((s) => s.id === c.culprit)?.name}</b>
          </div>
          <ol className="mt-3 space-y-2 list-decimal list-inside">
            {c.solution.map((s, i) => (
              <li key={i} className="text-sm text-neutral-600 leading-relaxed">{s}</li>
            ))}
          </ol>
          <Button variant="outline" className="mt-4" onClick={onBack}>Back to case files</Button>
        </Card>
      )}
    </div>
  );
}

export function CaseRunner({ initialCase }: { initialCase?: string }) {
  const { state } = useApp();
  const [activeId, setActiveId] = useState<string | null>(initialCase ?? null);
  const solved = useMemo(
    () => new Map(state.activities.filter((a) => a.category === "detective" && a.refId.startsWith("case-")).map((a) => [a.refId, a.score ?? 0])),
    [state.activities]
  );
  const active = CASES.find((c) => c.id === activeId);
  if (active) return <CaseDetail key={active.id} c={active} onBack={() => setActiveId(null)} />;
  return (
    <div>
      <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-xs text-neutral-500 mb-4">
        All cases are fictional and designed for lawful, ethical critical-thinking practice: evidence weighting, alibi verification and hypothesis elimination.
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger">
        {CASES.map((c) => (
          <Card key={c.id} hover className="p-5 flex flex-col">
            <div className="flex items-center justify-between">
              <LevelBadge level={c.difficulty} />
              {solved.has(c.id) && (
                <span className="inline-flex items-center gap-1 text-xs font-medium"><CheckCircle2 size={13} /> {solved.get(c.id)}/100</span>
              )}
            </div>
            <div className="font-semibold tracking-tight mt-2">{c.title}</div>
            <p className="text-xs text-neutral-500 mt-1.5 flex-1 line-clamp-3">{c.briefing}</p>
            <div className="flex items-center justify-between mt-4">
              <span className="text-xs text-neutral-400">{c.clues.length} clues · {c.suspects.length} suspects</span>
              <Button size="sm" onClick={() => setActiveId(c.id)}>{solved.has(c.id) ? "Reopen" : "Open file"}</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
