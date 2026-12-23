"use client";

import { useState } from "react";
import type { Level } from "@/lib/types";
import { EXAMS, type Exam } from "@/content/exams";
import { EXAM_XP, LEVEL_ORDER, PASS_SCORE, examPassed, isMaster, nextExam } from "@/lib/level";
import { useApp } from "@/components/store";
import { Button, Card, LevelBadge, Modal, Progress, cn } from "@/components/ui";
import { Quiz } from "@/components/quiz";
import { Award, CheckCircle2, Lock, GraduationCap } from "lucide-react";

function ExamRunner({ exam, slug, category, onClose }: { exam: Exam; slug: string; category: string; onClose: () => void }) {
  const { state, completeActivity, saveLessonState, toast } = useApp();
  const alreadyPassed = examPassed(state, slug, exam.level);
  const [score, setScore] = useState<number | null>(null);
  const [awarded, setAwarded] = useState(false);

  async function onDone(s: number) {
    setScore(s);
    if (s >= PASS_SCORE && !alreadyPassed && !awarded) {
      setAwarded(true);
      const ok = await completeActivity({
        category,
        refId: `exam-${slug}-${exam.level}`,
        title: `Level exam passed — ${exam.title}`,
        xp: EXAM_XP[exam.level],
        score: s,
        meta: { exam: true, level: exam.level },
      });
      if (ok) {
        saveLessonState(`exam:${slug}:${exam.level}`, "passed", s);
        const nextIdx = LEVEL_ORDER.indexOf(exam.level) + 1;
        if (nextIdx < LEVEL_ORDER.length) {
          toast(`Level up! ${LEVEL_ORDER[nextIdx]} lessons are now unlocked.`, "xp");
        } else {
          toast(`Master certification earned in ${slug}. Outstanding.`, "xp");
        }
      }
    }
  }

  const passed = score != null && score >= PASS_SCORE;

  return (
    <Modal open onClose={onClose} title={exam.title} wide>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
          <LevelBadge level={exam.level} />
          <span>{exam.questions.length} questions · pass mark {PASS_SCORE}%</span>
          <span>· reward +{EXAM_XP[exam.level]} XP</span>
          {alreadyPassed && <span className="inline-flex items-center gap-1 font-medium text-neutral-900"><CheckCircle2 size={13} /> Already passed — practice retake</span>}
        </div>
        <p className="text-xs text-neutral-500">
          Passing unlocks the next level's lessons and techniques. Everything here comes from the curriculum you've
          studied — if it feels hard, review the lessons and come back. That's the system working.
        </p>
        <Quiz questions={exam.questions} onDone={onDone} />
        {score != null && (
          <div className={cn("rounded-xl px-4 py-3.5 text-sm font-medium border", passed ? "bg-neutral-950 text-white border-neutral-950" : "bg-neutral-50 border-neutral-200 text-neutral-700")}>
            {passed ? (
              <span className="inline-flex items-center gap-2">
                <Award size={16} />
                {alreadyPassed || awarded
                  ? `Passed with ${score}% — ${exam.level === "advanced" ? "Master certified!" : "next level unlocked!"}`
                  : `Passed with ${score}%.`}
              </span>
            ) : (
              <span>{score}% — below the {PASS_SCORE}% pass mark. Review the explanations above, revisit the lessons, then hit Retry. Failed attempts are free; knowledge isn't.</span>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}

export function LevelExams({ slug, category }: { slug: string; category: string }) {
  const { state } = useApp();
  const exams = EXAMS[slug] ?? [];
  const [active, setActive] = useState<Exam | null>(null);
  const next = nextExam(state, slug);
  const master = isMaster(state, slug);
  const passedCount = LEVEL_ORDER.filter((l) => examPassed(state, slug, l)).length;

  const bestScores: Record<string, number> = {};
  for (const a of state.activities) {
    if (a.refId.startsWith(`exam-${slug}-`) && a.score != null) {
      const lvl = a.refId.replace(`exam-${slug}-`, "");
      bestScores[lvl] = Math.max(bestScores[lvl] ?? 0, a.score);
    }
  }

  if (!exams.length) return null;

  return (
    <div>
      <Card className={cn("p-5 mb-5", master && "bg-neutral-950 text-white border-neutral-950")}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className={cn("text-[11px] font-semibold uppercase tracking-[0.18em]", master ? "text-neutral-400" : "text-neutral-400")}>Your rank in this faculty</div>
            <div className="text-xl font-semibold tracking-tight mt-1 flex items-center gap-2">
              <GraduationCap size={20} />
              {master ? "Master — certified" : next === "beginner" ? "Beginner" : next === "intermediate" ? "Intermediate" : "Advanced"}
            </div>
            <p className={cn("text-xs mt-1", master ? "text-neutral-300" : "text-neutral-500")}>
              {master
                ? "All three exams passed. Keep training — mastery is maintained, not owned."
                : `Pass the ${next} exam (≥${PASS_SCORE}%) to unlock ${next === "advanced" ? "Master certification" : "the " + (next === "beginner" ? "intermediate" : "advanced") + " level"}.`}
            </p>
          </div>
          <div className="w-40">
            <div className={cn("text-xs mb-1.5", master ? "text-neutral-300" : "text-neutral-500")}>{passedCount}/3 exams passed</div>
            <Progress value={(passedCount / 3) * 100} light={master} />
          </div>
        </div>
      </Card>

      <div className="grid sm:grid-cols-3 gap-4 stagger">
        {exams.map((exam, i) => {
          const passed = examPassed(state, slug, exam.level);
          const prevPassed = i === 0 || examPassed(state, slug, exams[i - 1].level);
          const locked = !prevPassed && !passed;
          return (
            <Card key={exam.level} className={cn("p-5 flex flex-col", locked && "opacity-60")}>
              <div className="flex items-center justify-between">
                <LevelBadge level={exam.level} />
                {passed ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold"><CheckCircle2 size={13} /> {bestScores[exam.level] ?? 100}%</span>
                ) : locked ? (
                  <Lock size={14} className="text-neutral-400" />
                ) : (
                  <span className="text-[10px] uppercase tracking-wider text-neutral-400">available</span>
                )}
              </div>
              <div className="font-semibold tracking-tight mt-2">{exam.title}</div>
              <p className="text-xs text-neutral-500 mt-1 flex-1">
                {exam.questions.length} questions from the {exam.level} curriculum. Pass ≥{PASS_SCORE}% · +{EXAM_XP[exam.level]} XP.
                {exam.level === "advanced" && " Passing certifies Master rank."}
              </p>
              {locked ? (
                <p className="text-[11px] text-neutral-400 mt-4">Pass the {exams[i - 1].level} exam first.</p>
              ) : (
                <Button size="sm" className="mt-4" variant={passed ? "outline" : "primary"} onClick={() => setActive(exam)}>
                  {passed ? "Retake (practice)" : "Take the exam"}
                </Button>
              )}
            </Card>
          );
        })}
      </div>
      {active && <ExamRunner exam={active} slug={slug} category={category} onClose={() => setActive(null)} />}
    </div>
  );
}
