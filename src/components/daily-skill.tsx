"use client";

import { useMemo, useState } from "react";
import { useApp } from "@/components/store";
import { Button, Card, Chip, Modal, PageHeader, cn } from "@/components/ui";
import { Quiz } from "@/components/quiz";
import { DAILY_SKILLS, type DailySkill } from "@/content/skills";
import { CheckCircle2, Clock, Sparkles } from "lucide-react";

function SkillBody({ skill, revision }: { skill: DailySkill; revision?: boolean }) {
  const { completeActivity, saveLessonState } = useApp();
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [assignmentDone, setAssignmentDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const canComplete = quizScore != null || assignmentDone;

  async function finish() {
    setBusy(true);
    const xp = revision ? 10 : 50 + (quizScore != null ? Math.round(quizScore / 10) : 0);
    const ok = await completeActivity({
      category: "skill",
      refId: skill.id,
      title: `${revision ? "Skill revision" : "Daily skill"} — ${skill.title}`,
      xp,
      score: quizScore ?? undefined,
      meta: revision ? { revision: true } : {},
    });
    if (ok) {
      saveLessonState(`skill:${skill.id}`, "completed", 100);
      setSaved(true);
    }
    setBusy(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
        <Chip>{skill.tag}</Chip>
        <span className="inline-flex items-center gap-1"><Clock size={12} /> {skill.minutes} min</span>
        <span>· {revision ? 10 : 50}+ XP</span>
      </div>
      <p className="text-[15px] text-neutral-700 leading-relaxed font-serif italic">{skill.intro}</p>

      <section>
        <h3 className="text-sm font-semibold tracking-tight mb-2">Complete explanation</h3>
        {skill.explanation.map((p, i) => (
          <p key={i} className="text-sm text-neutral-600 leading-relaxed mb-3">{p}</p>
        ))}
      </section>

      <Card className="p-4 bg-neutral-50 border-neutral-100">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-2">Practical examples</div>
        <ul className="space-y-2">
          {skill.examples.map((e, i) => (
            <li key={i} className="text-sm text-neutral-700 flex gap-2"><span className="text-neutral-300 shrink-0">—</span>{e}</li>
          ))}
        </ul>
      </Card>

      <section>
        <h3 className="text-sm font-semibold tracking-tight mb-2">Learning material</h3>
        <ul className="space-y-1.5">
          {skill.material.map((m, i) => (
            <li key={i} className="text-sm text-neutral-600 flex gap-2"><span className="text-neutral-300 shrink-0">·</span>{m}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="text-sm font-semibold tracking-tight mb-3">Short quiz</h3>
        <Quiz questions={skill.quiz} onDone={setQuizScore} />
      </section>

      <section className="rounded-xl border border-neutral-200 p-4">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-1.5">Today's practical assignment</div>
        <p className="text-sm text-neutral-700 mb-3">{skill.assignment}</p>
        <label className="flex items-center gap-2.5 text-sm cursor-pointer select-none">
          <input type="checkbox" checked={assignmentDone} onChange={(e) => setAssignmentDone(e.target.checked)} className="h-4 w-4 accent-neutral-900" />
          I completed the assignment
        </label>
      </section>

      {saved ? (
        <div className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={16} /> Skill completed and saved to your mastery record.</div>
      ) : (
        <div>
          <Button className="w-full" size="lg" disabled={!canComplete || busy} onClick={finish}>
            {revision ? "Log revision (+10 XP)" : `Complete today's skill · +${50 + (quizScore != null ? Math.round(quizScore / 10) : 0)} XP`}
          </Button>
          {!canComplete && <p className="text-xs text-neutral-400 mt-2 text-center">Pass the quiz or check off the assignment.</p>}
        </div>
      )}
    </div>
  );
}

export function DailySkillView() {
  const { state, dailySkill, today } = useApp();
  const [reviewId, setReviewId] = useState<string | null>(null);
  const completedIds = useMemo(
    () => new Set(state.activities.filter((a) => a.category === "skill").map((a) => a.refId)),
    [state.activities]
  );
  const todayDone = state.activities.some((a) => a.day === today && a.category === "skill" && a.refId === dailySkill.id);
  const remaining = DAILY_SKILLS.length - completedIds.size;
  const review = DAILY_SKILLS.find((s) => s.id === reviewId);

  return (
    <div>
      <PageHeader
        kicker="Overview"
        title="Daily New Skill"
        sub="One new skill assigned every day — introduction, full explanation, examples, material, a practical assignment and a quiz. Completed skills are never re-assigned until the whole pool is mastered."
        right={
          <div className="text-right">
            <div className="text-2xl font-semibold tabular-nums">{completedIds.size}<span className="text-neutral-300">/{DAILY_SKILLS.length}</span></div>
            <div className="text-xs text-neutral-400">skills mastered · {remaining} remaining</div>
          </div>
        }
      />

      <div className="grid lg:grid-cols-[1fr_320px] gap-6 items-start">
        <Card className="p-5 sm:p-7">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={16} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
              {today} assignment {todayDone && "· completed"}
            </span>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight mb-5">{dailySkill.title}</h2>
          <SkillBody key={dailySkill.id + String(todayDone)} skill={dailySkill} revision={todayDone} />
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-3">Skill archive</div>
            {completedIds.size === 0 ? (
              <p className="text-xs text-neutral-400">Completed skills collect here for spaced-repetition review.</p>
            ) : (
              <ul className="space-y-2">
                {DAILY_SKILLS.filter((s) => completedIds.has(s.id)).map((s) => (
                  <li key={s.id}>
                    <button onClick={() => setReviewId(s.id)} className="w-full flex items-center justify-between gap-2 text-left rounded-lg px-2 py-1.5 hover:bg-neutral-50 cursor-pointer">
                      <span className="text-sm font-medium truncate">{s.title}</span>
                      <span className={cn("text-[10px] uppercase tracking-wider shrink-0", s.id === dailySkill.id ? "text-neutral-900 font-semibold" : "text-neutral-400")}>
                        {s.id === dailySkill.id ? "today" : "review"}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Card>
          <Card className="p-5 bg-neutral-50">
            <p className="text-xs text-neutral-500 leading-relaxed">
              The assignment order is seeded per user and rotated daily. The system skips anything you've already
              completed, so every day genuinely adds a new capability — {remaining} still ahead of you.
            </p>
          </Card>
        </div>
      </div>

      <Modal open={review != null} onClose={() => setReviewId(null)} title={review?.title ?? ""} wide>
        {review && <SkillBody key={review.id} skill={review} revision />}
      </Modal>
    </div>
  );
}
