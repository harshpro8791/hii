"use client";

import { useState } from "react";
import type { QuizQ } from "@/lib/types";
import { Button, cn } from "@/components/ui";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";

export function Quiz({ questions, onDone }: { questions: QuizQ[]; onDone?: (score: number) => void }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const allAnswered = questions.every((_, i) => answers[i] != null);
  const correct = questions.filter((q, i) => answers[i] === q.answer).length;
  const score = Math.round((correct / questions.length) * 100);

  function submit() {
    setSubmitted(true);
    onDone?.(score);
  }

  function retry() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <div className="space-y-5">
      {questions.map((q, qi) => (
        <div key={qi}>
          <div className="text-sm font-medium text-neutral-900 mb-2.5">
            {qi + 1}. {q.q}
          </div>
          <div className="space-y-1.5">
            {q.options.map((opt, oi) => {
              const chosen = answers[qi] === oi;
              const isRight = submitted && oi === q.answer;
              const isWrong = submitted && chosen && oi !== q.answer;
              return (
                <button
                  key={oi}
                  disabled={submitted}
                  onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                  className={cn(
                    "w-full text-left rounded-xl border px-3.5 py-2.5 text-sm transition-all cursor-pointer disabled:cursor-default",
                    isRight
                      ? "border-neutral-900 bg-neutral-900 text-white"
                      : isWrong
                        ? "border-red-300 bg-red-50 text-red-700"
                        : chosen
                          ? "border-neutral-900 bg-neutral-50"
                          : "border-neutral-200 hover:border-neutral-400"
                  )}
                >
                  <span className="inline-flex items-center gap-2">
                    {isRight && <CheckCircle2 size={14} />}
                    {isWrong && <XCircle size={14} />}
                    {opt}
                  </span>
                </button>
              );
            })}
          </div>
          {submitted && (
            <div className="mt-2 text-xs text-neutral-500 bg-neutral-50 border border-neutral-100 rounded-lg px-3 py-2">
              {q.explain}
            </div>
          )}
        </div>
      ))}
      {!submitted ? (
        <Button onClick={submit} disabled={!allAnswered} className="w-full">
          Submit answers
        </Button>
      ) : (
        <div className="flex items-center justify-between rounded-xl bg-neutral-950 text-white px-4 py-3">
          <div className="text-sm font-medium">
            Score: {correct}/{questions.length} · {score}%
          </div>
          <button onClick={retry} className="inline-flex items-center gap-1.5 text-xs text-neutral-300 hover:text-white cursor-pointer">
            <RotateCcw size={13} /> Retry
          </button>
        </div>
      )}
    </div>
  );
}
