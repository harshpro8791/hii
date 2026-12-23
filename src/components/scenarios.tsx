"use client";

import { useMemo, useState } from "react";
import { PSY_SCENARIOS, type Scenario } from "@/content/scenarios";
import { useApp } from "@/components/store";
import { Button, Card, cn } from "@/components/ui";
import { CheckCircle2, MessageSquareQuote, RotateCcw } from "lucide-react";

function Runner({ scenario, onBack }: { scenario: Scenario; onBack: () => void }) {
  const { completeActivity } = useApp();
  const [step, setStep] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [points, setPoints] = useState(0);
  const [done, setDone] = useState(false);
  const [saved, setSaved] = useState(false);

  const max = scenario.steps.length * 2;
  const pct = Math.round((points / max) * 100);
  const current = scenario.steps[step];

  async function finish(total: number) {
    setDone(true);
    const score = Math.round((total / max) * 100);
    const ok = await completeActivity({
      category: "psychology",
      refId: `scenario-${scenario.id}`,
      title: `Scenario lab — ${scenario.title}`,
      xp: 35,
      score,
      meta: { points: total, max },
    });
    setSaved(ok);
  }

  function choose(i: number) {
    if (chosen != null) return;
    setChosen(i);
    setPoints((p) => p + current.options[i].points);
  }

  function next() {
    const total = points;
    if (step + 1 >= scenario.steps.length) {
      void finish(total);
    } else {
      setStep(step + 1);
      setChosen(null);
    }
  }

  function restart() {
    setStep(0); setChosen(null); setPoints(0); setDone(false); setSaved(false);
  }

  if (done) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="text-lg font-semibold tracking-tight inline-flex items-center gap-2"><CheckCircle2 size={18} /> Scenario complete</div>
          <div className="text-2xl font-semibold tabular-nums">{pct}%</div>
        </div>
        <p className="text-xs text-neutral-400 mt-1">{points}/{max} points · +35 XP {saved ? "saved" : "saving…"} · 2 pts = ideal move, 1 pt = right instinct wrong execution, 0 = the lever worked.</p>
        <div className="mt-4 rounded-xl bg-neutral-50 border border-neutral-100 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-2">Debrief</div>
          <p className="text-sm text-neutral-700 leading-relaxed">{scenario.debrief}</p>
        </div>
        <div className="flex gap-2 mt-4">
          <Button variant="outline" size="sm" onClick={restart}><RotateCcw size={13} /> Run it again</Button>
          <Button size="sm" onClick={onBack}>All scenarios</Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">{scenario.skill}</div>
          <div className="font-semibold tracking-tight">{scenario.title}</div>
        </div>
        <div className="text-xs text-neutral-400">Scene {step + 1}/{scenario.steps.length} · {points} pts</div>
      </div>
      <div className="rounded-xl bg-neutral-950 text-white p-5">
        <MessageSquareQuote size={16} className="text-neutral-500 mb-2" />
        <p className="text-[15px] leading-relaxed font-serif">{current.situation}</p>
      </div>
      <div className="mt-4 space-y-2">
        {current.options.map((o, i) => {
          const isChosen = chosen === i;
          const showResult = chosen != null;
          return (
            <button
              key={i}
              disabled={showResult}
              onClick={() => choose(i)}
              className={cn(
                "w-full text-left rounded-xl border px-4 py-3 text-sm transition-all cursor-pointer disabled:cursor-default",
                showResult && isChosen
                  ? o.points === 2 ? "border-neutral-900 bg-neutral-900 text-white" : o.points === 1 ? "border-neutral-400 bg-neutral-100" : "border-red-300 bg-red-50 text-red-800"
                  : showResult ? "border-neutral-100 text-neutral-400" : "border-neutral-200 hover:border-neutral-500"
              )}
            >
              {o.text}
            </button>
          );
        })}
      </div>
      {chosen != null && (
        <div className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4 page-enter">
          <div className="text-xs font-semibold mb-1">
            {current.options[chosen].points === 2 ? "Ideal move (+2)" : current.options[chosen].points === 1 ? "Partial (+1)" : "The lever worked (+0)"}
          </div>
          <p className="text-sm text-neutral-600 leading-relaxed">{current.options[chosen].feedback}</p>
          <Button size="sm" className="mt-3" onClick={next}>
            {step + 1 >= scenario.steps.length ? "See the debrief" : "Next scene"}
          </Button>
        </div>
      )}
    </Card>
  );
}

export function ScenarioLab() {
  const { state } = useApp();
  const [activeId, setActiveId] = useState<string | null>(null);
  const scores = useMemo(() => {
    const m: Record<string, number> = {};
    for (const a of state.activities) {
      if (a.category === "psychology" && a.refId.startsWith("scenario-") && a.score != null) {
        m[a.refId] = Math.max(m[a.refId] ?? 0, a.score);
      }
    }
    return m;
  }, [state.activities]);
  const active = PSY_SCENARIOS.find((s) => s.id === activeId);
  if (active) return <Runner key={active.id} scenario={active} onBack={() => setActiveId(null)} />;
  return (
    <div>
      <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-xs text-neutral-500 mb-4">
        Real-pressure simulations: someone works a lever on you, you choose the response, the scenario reacts.
        2 points for the ideal move, 1 for the right instinct with flawed execution, 0 when the manipulation lands.
        All scenarios are fictional training material.
      </div>
      <div className="grid sm:grid-cols-2 gap-4 stagger">
        {PSY_SCENARIOS.map((s) => (
          <Card key={s.id} hover className="p-5 flex flex-col">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">{s.skill}</span>
              {scores[`scenario-${s.id}`] != null && (
                <span className="text-xs font-semibold inline-flex items-center gap-1"><CheckCircle2 size={13} /> best {scores[`scenario-${s.id}`]}%</span>
              )}
            </div>
            <div className="font-semibold tracking-tight mt-1.5">{s.title}</div>
            <p className="text-xs text-neutral-500 mt-1 flex-1">{s.intro}</p>
            <Button size="sm" className="mt-4" onClick={() => setActiveId(s.id)}>
              {scores[`scenario-${s.id}`] != null ? "Run again" : "Enter scenario"} · {s.steps.length} scenes
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
