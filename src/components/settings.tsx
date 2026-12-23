"use client";

import { useState } from "react";
import { useApp } from "@/components/store";
import { Button, Card, Field, Input, PageHeader, Select, Textarea } from "@/components/ui";
import { ALLERGENS } from "@/content/lifestyle";
import type { Level, Profile } from "@/lib/types";
import { Download } from "lucide-react";

export function SettingsView() {
  const { state, updateProfile } = useApp();
  const p = state.user.profile;
  const [name, setName] = useState(state.user.name);
  const [age, setAge] = useState(p.age ? String(p.age) : "");
  const [activityLevel, setActivityLevel] = useState(p.activityLevel ?? "moderate");
  const [fitnessLevel, setFitnessLevel] = useState<Level>(p.fitnessLevel ?? "beginner");
  const [sportsLevel, setSportsLevel] = useState<Level>(p.sportsLevel ?? "beginner");
  const [chessLevel, setChessLevel] = useState<Level>(p.chessLevel ?? "beginner");
  const [startHour, setStartHour] = useState(p.startHour ?? 7);
  const [readingTarget, setReadingTarget] = useState(p.readingTarget ?? 20);
  const [diet, setDiet] = useState(p.diet ?? "nonvegetarian");
  const [allergies, setAllergies] = useState<string[]>(p.allergies ?? []);
  const [restrictions, setRestrictions] = useState(p.restrictions ?? "");
  const [ingredients, setIngredients] = useState(p.ingredients ?? "");
  const [goals, setGoals] = useState((p.goals ?? []).join("\n"));
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true);
    const profile: Profile = {
      age: age ? Number(age) : undefined,
      activityLevel: activityLevel as Profile["activityLevel"],
      fitnessLevel,
      sportsLevel,
      chessLevel,
      startHour,
      readingTarget,
      diet: diet as Profile["diet"],
      allergies,
      restrictions,
      ingredients,
      goals: goals.split("\n").map((g) => g.trim()).filter(Boolean),
    };
    await updateProfile(profile, name);
    setBusy(false);
  }

  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "athenaeum-progress.json";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <div>
      <PageHeader
        kicker="System"
        title="Settings & Profile"
        sub="Your levels, schedule and food preferences drive the daily generators — missions, routines, chess difficulty and meal plans all adapt to what you set here."
        right={<Button onClick={save} disabled={busy}>{busy ? "Saving…" : "Save all changes"}</Button>}
      />
      <div className="grid lg:grid-cols-2 gap-4 items-start">
        <Card className="p-5 space-y-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">Profile</div>
          <Field label="Name"><Input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Age" hint="Used for general nutrition guidance.">
              <Input type="number" min={10} max={110} value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g. 24" />
            </Field>
            <Field label="Activity level">
              <Select value={activityLevel} onChange={(e) => setActivityLevel(e.target.value as typeof activityLevel)}>
                <option value="low">Low — mostly seated</option>
                <option value="moderate">Moderate — regular movement</option>
                <option value="high">High — daily training</option>
              </Select>
            </Field>
          </div>
          <Field label="Goals (one per line)">
            <Textarea value={goals} onChange={(e) => setGoals(e.target.value)} placeholder={"Sharper reasoning\nDaily fitness\nChess to 1200"} />
          </Field>
          <Field label="Email"><Input value={state.user.email} disabled /></Field>
        </Card>

        <Card className="p-5 space-y-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">Training levels & schedule</div>
          <div className="grid grid-cols-3 gap-3">
            <Field label="Fitness">
              <Select value={fitnessLevel} onChange={(e) => setFitnessLevel(e.target.value as Level)}>
                <option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option>
              </Select>
            </Field>
            <Field label="Sports">
              <Select value={sportsLevel} onChange={(e) => setSportsLevel(e.target.value as Level)}>
                <option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option>
              </Select>
            </Field>
            <Field label="Chess engine">
              <Select value={chessLevel} onChange={(e) => setChessLevel(e.target.value as Level)}>
                <option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option>
              </Select>
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Day starts at" hint="Mission time slots begin here.">
              <Select value={startHour} onChange={(e) => setStartHour(Number(e.target.value))}>
                {[5, 6, 7, 8, 9, 10, 11, 12].map((h) => <option key={h} value={h}>{h}:00</option>)}
              </Select>
            </Field>
            <Field label="Daily reading target (min)">
              <Input type="number" min={5} max={120} value={readingTarget} onChange={(e) => setReadingTarget(Number(e.target.value))} />
            </Field>
          </div>
          <p className="text-[11px] text-neutral-400">Martial-arts partner work and advanced techniques always require a qualified instructor, regardless of level settings.</p>
        </Card>

        <Card className="p-5 space-y-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">Diet preferences</div>
          <Field label="Preference">
            <Select value={diet} onChange={(e) => setDiet(e.target.value as typeof diet)}>
              <option value="vegetarian">Vegetarian</option>
              <option value="nonvegetarian">Non-vegetarian</option>
            </Select>
          </Field>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">Allergies (excluded from all suggestions)</div>
            <div className="flex flex-wrap gap-2">
              {ALLERGENS.map((a) => (
                <label key={a} className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1.5 text-xs cursor-pointer hover:border-neutral-500">
                  <input
                    type="checkbox"
                    checked={allergies.includes(a)}
                    onChange={(e) => setAllergies((prev) => e.target.checked ? [...prev, a] : prev.filter((x) => x !== a))}
                    className="h-3.5 w-3.5 accent-neutral-900"
                  />
                  {a}
                </label>
              ))}
            </div>
          </div>
          <Field label="Other restrictions" hint="e.g. vegan, gluten-free, lactose-free — parsed by the planner.">
            <Input value={restrictions} onChange={(e) => setRestrictions(e.target.value)} placeholder="vegan, gluten-free…" maxLength={200} />
          </Field>
          <Field label="What's available at home" hint="Comma-separated; matching meals are preferred.">
            <Textarea value={ingredients} onChange={(e) => setIngredients(e.target.value)} placeholder="rice, lentils, eggs, spinach, oats, bananas…" className="min-h-20" />
          </Field>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-2">Your data</div>
            <p className="text-xs text-neutral-500 mb-3">Everything is stored in your account's database: activities, lesson states, notes, bookmarks and meal plans. Export a full JSON copy anytime.</p>
            <Button variant="outline" onClick={exportData}><Download size={14} /> Export my data</Button>
          </Card>
          <Card className="p-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-2">AI coach configuration</div>
            <p className="text-xs text-neutral-500 leading-relaxed">
              The coach runs as a transparent deterministic engine by default. To upgrade it to a language model, set
              <code className="font-mono"> OPENAI_API_KEY</code> (optionally <code className="font-mono">OPENAI_MODEL</code>,
              default gpt-4o-mini) in the server's <code className="font-mono">.env</code> file. The key stays server-side;
              the browser only talks to your own <code className="font-mono">/api/coach</code> endpoint.
            </p>
          </Card>
          <Card className="p-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-2">Your profile</div>
            <p className="text-xs text-neutral-500 leading-relaxed">
              No login, no passwords — your academy opens directly and every completed lesson, game, session and note
              is saved automatically to your personal profile. Change your name above anytime.
            </p>
          </Card>
        </div>
      </div>
      <div className="sticky bottom-4 mt-6 flex justify-end">
        <Button onClick={save} disabled={busy} size="lg" className="shadow-xl">{busy ? "Saving…" : "Save all changes"}</Button>
      </div>
    </div>
  );
}
