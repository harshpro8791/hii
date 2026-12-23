"use client";

import { useState } from "react";
import type { Lesson } from "@/lib/types";
import { useApp } from "@/components/store";
import { Button, Card, LevelBadge, Modal, cn } from "@/components/ui";
import { Quiz } from "@/components/quiz";
import { CheckCircle2, Clock, ShieldAlert, ArrowRight, BookOpenCheck } from "lucide-react";

export function LessonBody({
  category,
  lesson,
  onOpenWidget,
  onCompleted,
}: {
  category: string;
  lesson: Lesson;
  onOpenWidget?: (widget: string) => void;
  onCompleted?: () => void;
}) {
  const { state, completeActivity, saveLessonState } = useApp();
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [assignmentDone, setAssignmentDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const key = `${category}:${lesson.id}`;
  const completed = state.lessonStates[key]?.status === "completed";
  const canComplete = quizScore != null || assignmentDone;

  async function finish(revision = false) {
    setBusy(true);
    const xp = revision ? 10 : lesson.xp + (quizScore != null ? Math.round(quizScore / 10) : 0);
    const ok = await completeActivity({
      category,
      refId: lesson.id,
      title: `${revision ? "Revision" : "Lesson"} — ${lesson.title}`,
      xp,
      score: quizScore ?? undefined,
      meta: revision ? { revision: true } : {},
    });
    if (ok) {
      saveLessonState(key, "completed", 100);
      onCompleted?.();
    }
    setBusy(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
        <LevelBadge level={lesson.level} />
        <span className="inline-flex items-center gap-1"><Clock size={12} /> {lesson.minutes} min</span>
        <span>·</span>
        <span>{lesson.xp} XP</span>
        {completed && (
          <span className="inline-flex items-center gap-1 text-neutral-900 font-medium">
            <CheckCircle2 size={13} /> Completed
          </span>
        )}
      </div>

      {lesson.supervision && (
        <div className="flex gap-2.5 rounded-xl border border-neutral-300 bg-neutral-50 px-4 py-3 text-xs text-neutral-600">
          <ShieldAlert size={16} className="shrink-0 mt-0.5" />
          <span>
            Safety notice: solo practice here covers safe fundamentals only. Striking, partner drills, throws and
            advanced techniques require a qualified instructor and proper supervision.
          </span>
        </div>
      )}

      <p className="text-sm text-neutral-600 leading-relaxed">{lesson.summary}</p>

      {lesson.sections.map((s, i) => (
        <section key={i}>
          <h3 className="text-sm font-semibold tracking-tight text-neutral-900 mb-2">{s.h}</h3>
          {s.body.map((p, j) => (
            <p key={j} className="text-sm text-neutral-600 leading-relaxed mb-2.5">{p}</p>
          ))}
        </section>
      ))}

      <Card className="p-4 bg-neutral-50 border-neutral-100">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-2">Key points</div>
        <ul className="space-y-1.5">
          {lesson.keyPoints.map((k, i) => (
            <li key={i} className="text-sm text-neutral-700 flex gap-2">
              <span className="text-neutral-300 select-none">—</span> {k}
            </li>
          ))}
        </ul>
      </Card>

      {lesson.widget && onOpenWidget && (
        <Button variant="outline" className="w-full" onClick={() => onOpenWidget(lesson.widget!)}>
          Open the practice studio <ArrowRight size={15} />
        </Button>
      )}

      <section>
        <h3 className="text-sm font-semibold tracking-tight mb-3">Check your understanding</h3>
        <Quiz questions={lesson.quiz} onDone={setQuizScore} />
      </section>

      <section className="rounded-xl border border-neutral-200 p-4">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-1.5">Practical assignment</div>
        <p className="text-sm text-neutral-700 mb-3">{lesson.assignment}</p>
        <label className="flex items-center gap-2.5 text-sm cursor-pointer select-none">
          <input
            type="checkbox"
            checked={assignmentDone}
            onChange={(e) => setAssignmentDone(e.target.checked)}
            className="h-4 w-4 accent-neutral-900"
          />
          I completed the assignment
        </label>
      </section>

      {completed ? (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-neutral-700 font-medium">
            <BookOpenCheck size={16} /> You have completed this lesson.
          </div>
          <Button variant="outline" className="w-full" disabled={busy} onClick={() => finish(true)}>
            Log a spaced-repetition revision (+10 XP)
          </Button>
        </div>
      ) : (
        <div>
          <Button className="w-full" size="lg" disabled={!canComplete || busy} onClick={() => finish(false)}>
            Complete lesson · +{lesson.xp + (quizScore != null ? Math.round(quizScore / 10) : 0)} XP
          </Button>
          {!canComplete && (
            <p className="text-xs text-neutral-400 mt-2 text-center">
              Pass the quiz or check off the assignment to complete this lesson.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export function LessonModal({
  category,
  lesson,
  onClose,
  onOpenWidget,
}: {
  category: string;
  lesson: Lesson | null;
  onClose: () => void;
  onOpenWidget?: (widget: string) => void;
}) {
  return (
    <Modal open={lesson != null} onClose={onClose} title={lesson?.title ?? ""} wide>
      {lesson && (
        <LessonBody
          category={category}
          lesson={lesson}
          onOpenWidget={(w) => {
            onClose();
            onOpenWidget?.(w);
          }}
        />
      )}
    </Modal>
  );
}

export function lessonStatusIcon(completed: boolean) {
  return cn("h-5 w-5 rounded-full border flex items-center justify-center shrink-0", completed ? "bg-neutral-900 border-neutral-900 text-white" : "border-neutral-300 text-transparent");
}
