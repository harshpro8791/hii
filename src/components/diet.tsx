"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Button, Card, Chip, PageHeader, Textarea, cn } from "@/components/ui";
import { useApp } from "@/components/store";
import { generateMealPlan, swapMeal } from "@/lib/diet";
import { DIET_DISCLAIMER, NUTRITION_PRINCIPLES } from "@/content/lifestyle";
import type { Meal } from "@/lib/types";
import { Check, Droplets, Pencil, RefreshCw, Shuffle, UtensilsCrossed } from "lucide-react";

export function DietPlanner() {
  const { state, today, saveMealPlan } = useApp();
  const profile = state.user.profile;
  const generated = useMemo(() => generateMealPlan(profile, today), [profile, today]);
  const plan = state.mealPlan?.generatedFor === today ? state.mealPlan : generated;
  const [editing, setEditing] = useState<number | null>(null);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    if (!state.mealPlan || state.mealPlan.generatedFor !== today) {
      saveMealPlan(today, generated);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function update(meals: Meal[], water = plan.water) {
    saveMealPlan(today, { ...plan, meals, water });
  }

  function startEdit(i: number) {
    setEditing(i);
    setDraft(`${plan.meals[i].name}\n${plan.meals[i].items.join("\n")}`);
  }

  function saveEdit(i: number) {
    const lines = draft.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) return;
    const meals = plan.meals.map((m, j) =>
      j === i ? { ...m, name: lines[0], items: lines.slice(1), note: "Edited by you — balanced plate principle still applies." } : m
    );
    update(meals);
    setEditing(null);
  }

  function swap(i: number) {
    const m = plan.meals[i];
    const next = swapMeal(profile, m.slot, m.name, Date.now() % 1000000);
    update(plan.meals.map((x, j) => (j === i ? next : x)));
  }

  const prefs: string[] = [
    profile.diet === "vegetarian" ? "Vegetarian" : profile.diet === "nonvegetarian" ? "Non-vegetarian" : "No preference set",
    `Activity: ${profile.activityLevel ?? "moderate"}`,
    profile.age ? `Age ${profile.age}` : "Age not set",
    ...(profile.allergies ?? []).map((a) => `No ${a}`),
  ];
  if (profile.restrictions) prefs.push(profile.restrictions);

  return (
    <div>
      <PageHeader
        kicker="Lifestyle"
        title="Daily Diet Planner"
        sub="A balanced, affordable daily plan generated from your preferences — never restrictive, never medical advice. Edit anything to match what you actually have."
        right={
          <Button variant="outline" onClick={() => saveMealPlan(today, generateMealPlan(profile, today, Date.now() % 100000))}>
            <RefreshCw size={14} /> Regenerate day
          </Button>
        }
      />

      <div className="flex flex-wrap items-center gap-2 mb-6">
        {prefs.map((p) => <Chip key={p}>{p}</Chip>)}
        {profile.ingredients && <Chip>Pantry: {profile.ingredients.slice(0, 40)}{profile.ingredients.length > 40 ? "…" : ""}</Chip>}
        <Link href="/settings" className="text-xs font-medium underline underline-offset-4 text-neutral-700">Edit preferences</Link>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 stagger">
        {plan.meals.map((m, i) => (
          <Card key={m.slot} className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">{m.slot}</span>
              <div className="flex items-center gap-1">
                <button onClick={() => swap(i)} className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer" title="Swap suggestion">
                  <Shuffle size={14} />
                </button>
                <button onClick={() => (editing === i ? setEditing(null) : startEdit(i))} className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer" title="Edit meal">
                  <Pencil size={14} />
                </button>
              </div>
            </div>
            {editing === i ? (
              <div className="mt-2">
                <Textarea value={draft} onChange={(e) => setDraft(e.target.value)} className="min-h-32 text-sm" />
                <p className="text-[10px] text-neutral-400 mt-1">First line = meal name; following lines = items.</p>
                <div className="flex gap-2 mt-2">
                  <Button size="sm" onClick={() => saveEdit(i)}><Check size={13} /> Save</Button>
                  <Button size="sm" variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
                </div>
              </div>
            ) : (
              <>
                <div className="font-semibold tracking-tight mt-1.5 flex items-center gap-2"><UtensilsCrossed size={14} className="text-neutral-300" /> {m.name}</div>
                <ul className="mt-2.5 space-y-1">
                  {m.items.map((it, j) => (
                    <li key={j} className="text-sm text-neutral-600 flex gap-2"><span className="text-neutral-300">·</span>{it}</li>
                  ))}
                </ul>
                <p className="text-[11px] text-neutral-400 mt-3 border-t border-neutral-100 pt-2.5">{m.note}</p>
              </>
            )}
          </Card>
        ))}
      </div>

      <Card className="p-5 mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-semibold tracking-tight flex items-center gap-2"><Droplets size={15} /> Water reminders</div>
            <p className="text-xs text-neutral-500 mt-0.5">Tap a glass each time you finish one. More in heat or after training.</p>
          </div>
          <div className="text-sm font-semibold tabular-nums">{plan.water}/{plan.waterGoal} glasses</div>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {Array.from({ length: plan.waterGoal }, (_, i) => (
            <button
              key={i}
              onClick={() => update(plan.meals, i < plan.water ? i : i + 1)}
              className={cn(
                "h-11 w-8 rounded-lg border transition-all cursor-pointer flex items-end justify-center pb-1 text-[9px] font-semibold",
                i < plan.water ? "bg-neutral-900 border-neutral-900 text-white" : "border-neutral-300 text-neutral-300 hover:border-neutral-500"
              )}
              title={`Glass ${i + 1}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-4 mt-4">
        <Card className="p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-3">Balanced nutrition principles</div>
          <ul className="space-y-2">
            {NUTRITION_PRINCIPLES.map((p, i) => (
              <li key={i} className="text-sm text-neutral-600 flex gap-2"><span className="text-neutral-300 shrink-0">—</span>{p}</li>
            ))}
          </ul>
        </Card>
        <Card className="p-5 border-neutral-300 bg-neutral-50">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500 mb-2">Important</div>
          <p className="text-sm text-neutral-600 leading-relaxed">{DIET_DISCLAIMER}</p>
          <p className="text-sm text-neutral-600 leading-relaxed mt-3">
            This planner deliberately never suggests crash diets, fasting for weight loss, restrictive eating or
            supplements. Consistent, adequate, enjoyable food is the foundation of every other academy here.
          </p>
        </Card>
      </div>
    </div>
  );
}
