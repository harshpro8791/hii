"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Lesson, Level } from "@/lib/types";
import { academyBySlug } from "@/content/academies";
import { useApp } from "@/components/store";
import { Button, Card, Chip, Empty, LevelBadge, PageHeader, Ring, Tabs, cn } from "@/components/ui";
import { LessonModal } from "@/components/lesson";
import { CaseRunner } from "@/components/detective";
import { RoutineView } from "@/components/fitness";
import { GamesGrid, ReactionTest } from "@/components/games";
import { PianoStudio, CalligraphyDesk } from "@/components/creative";
import { LevelExams } from "@/components/exams";
import { PsychologyKnowledge, SubjectKnowledge } from "@/components/knowledge";
import { ScenarioLab } from "@/components/scenarios";
import { TechniqueLibrary } from "@/components/techniques";
import { DrillPlayer } from "@/components/drill-player";
import { SPORTS_DRILLS } from "@/content/moves";
import { levelLocked, unlockedLevel, nextExam, LEVEL_ORDER } from "@/lib/level";
import { Check, Clock, Lock, Play } from "lucide-react";

function SportsDrills() {
  const { state, completeActivity, updateProfile } = useApp();
  const level = (state.user.profile.sportsLevel ?? "beginner") as Level;
  const [started, setStarted] = useState(false);
  const drills = SPORTS_DRILLS[level];
  if (started) {
    return (
      <DrillPlayer
        title={`Sports drill session (${level})`}
        drills={drills}
        restSeconds={15}
        finishXp={35}
        onExit={() => setStarted(false)}
        onFinish={async () => {
          await completeActivity({
            category: "sports",
            refId: "drill-session",
            title: `Sports drill session (${level})`,
            xp: 35,
            meta: { level, drills: drills.length },
          });
        }}
      />
    );
  }
  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <div className="font-semibold tracking-tight">Today's guided drill session</div>
          <p className="text-xs text-neutral-500 mt-0.5">Six drills, timed work/rest intervals, audio cues — press start and follow along. No checkboxes, just training.</p>
        </div>
        <div className="flex items-center gap-2">
          {(["beginner", "intermediate", "advanced"] as Level[]).map((l) => (
            <Chip key={l} active={level === l} onClick={() => updateProfile({ ...state.user.profile, sportsLevel: l })}>{l}</Chip>
          ))}
        </div>
      </div>
      <div className="divide-y divide-neutral-100 border border-neutral-100 rounded-xl mb-5">
        {drills.map((d, i) => (
          <div key={i} className="flex items-center gap-4 px-4 py-3">
            <span className="text-xs text-neutral-300 tabular-nums w-5">{i + 1}</span>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium">{d.name}</div>
              <div className="text-xs text-neutral-400 truncate">{d.instruction}</div>
            </div>
            <span className="text-xs font-semibold tabular-nums shrink-0">{d.seconds}s</span>
          </div>
        ))}
      </div>
      <Button size="lg" onClick={() => setStarted(true)}><Play size={15} /> Start guided session (+35 XP)</Button>
    </Card>
  );
}

export function AcademyView({ slug }: { slug: string }) {
  const config = academyBySlug(slug);
  const params = useSearchParams();
  const { state, stats, toast } = useApp();
  const [tab, setTab] = useState(() => {
    const t = params.get("tab");
    return t && config?.tabs.some((x) => x.id === t) ? t : "curriculum";
  });
  const [levelFilter, setLevelFilter] = useState<Level | "all">("all");
  const [openLesson, setOpenLesson] = useState<Lesson | null>(() => {
    const id = params.get("lesson");
    return config?.lessons.find((l) => l.id === id) ?? null;
  });

  const catStat = config ? stats.byCategory[config.category] : undefined;
  const completedCount = useMemo(() => {
    if (!config) return 0;
    return config.lessons.filter((l) => state.lessonStates[`${config.category}:${l.id}`]?.status === "completed").length;
  }, [config, state.lessonStates]);

  if (!config) {
    return <Empty title="Academy not found" sub="Choose a faculty from the sidebar." />;
  }

  const widgetTab = (w: string) => {
    if (w === "piano" || w === "calligraphy" || w === "games") setTab(w);
    else if (w === "routine") setTab("routine");
    else if (w === "reaction") setTab("reaction");
    else if (w === "cases") setTab("cases");
  };

  return (
    <div>
      <PageHeader
        kicker="Faculty"
        title={config.title}
        sub={config.tagline}
        right={
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm font-semibold">{catStat?.tierName ?? "Novice"}</div>
              <div className="text-xs text-neutral-400">{catStat?.xp ?? 0} XP · {completedCount}/{config.lessons.length} lessons</div>
            </div>
            <Ring value={catStat?.tierPct ?? 0} size={64} stroke={5}>
              <span className="text-[10px] font-bold uppercase">{(catStat?.tierName ?? "N").slice(0, 3)}</span>
            </Ring>
          </div>
        }
      />

      <Tabs tabs={config.tabs} active={tab} onChange={setTab} />

      <div className="mt-6">
        {tab === "curriculum" && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3">
              <div className="text-xs text-neutral-600">
                Unlocked level: <b className="capitalize">{unlockedLevel(state, config.slug)}</b>
                {nextExam(state, config.slug)
                  ? ` — pass the ${nextExam(state, config.slug)} exam to unlock ${nextExam(state, config.slug) === "advanced" ? "Master certification" : "the next level's lessons"}.`
                  : " — all levels unlocked. Master certified."}
              </div>
              <Button size="sm" variant="outline" onClick={() => setTab("exams")}>Level up →</Button>
            </div>
            <div className="flex flex-wrap gap-2 mb-5">
              {(["all", "beginner", "intermediate", "advanced"] as const).map((l) => (
                <Chip key={l} active={levelFilter === l} onClick={() => setLevelFilter(l)}>
                  {l === "all" ? "All levels" : l}
                </Chip>
              ))}
            </div>
            <div className="space-y-8">
              {config.modules.map((mod, mi) => {
                const lessons = mod.lessons
                  .map((id) => config.lessons.find((l) => l.id === id))
                  .filter((l): l is Lesson => !!l && (levelFilter === "all" || l.level === levelFilter));
                if (!lessons.length) return null;
                return (
                  <section key={mod.id}>
                    <div className="flex items-baseline gap-3 mb-1">
                      <span className="text-xs font-semibold text-neutral-300 tabular-nums">{String(mi + 1).padStart(2, "0")}</span>
                      <h2 className="text-lg font-semibold tracking-tight">{mod.title}</h2>
                    </div>
                    <p className="text-xs text-neutral-400 mb-3 ml-7">{mod.description}</p>
                    <Card className="divide-y divide-neutral-100 ml-0 sm:ml-7">
                      {lessons.map((l) => {
                        const done = state.lessonStates[`${config.category}:${l.id}`]?.status === "completed";
                        const locked = levelLocked(state, config.slug, l.level) && !done;
                        const gateExam = LEVEL_ORDER[Math.max(0, LEVEL_ORDER.indexOf(l.level) - 1)];
                        return (
                          <button
                            key={l.id}
                            onClick={() => {
                              if (locked) {
                                toast(`Locked — pass the ${gateExam} exam in Level Up to open ${l.level} lessons.`);
                                setTab("exams");
                              } else setOpenLesson(l);
                            }}
                            className={cn("w-full flex items-center gap-4 p-4 text-left hover:bg-neutral-50 transition-colors cursor-pointer", locked && "opacity-55")}
                          >
                            <span className={cn("h-6 w-6 rounded-full border flex items-center justify-center shrink-0", done ? "bg-neutral-900 border-neutral-900 text-white" : locked ? "border-neutral-300 text-neutral-400" : "border-neutral-300 text-transparent")}>
                              {locked ? <Lock size={11} /> : <Check size={13} />}
                            </span>
                            <span className="flex-1 min-w-0">
                              <span className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-semibold">{l.title}</span>
                                <LevelBadge level={l.level} />
                                {l.supervision && <span className="text-[10px] uppercase tracking-wider text-neutral-400 border border-neutral-200 rounded-full px-2 py-0.5">safety notes</span>}
                              </span>
                              <span className="block text-xs text-neutral-500 mt-0.5 line-clamp-1">{l.summary}</span>
                            </span>
                            <span className="hidden sm:flex items-center gap-1 text-xs text-neutral-400 shrink-0">
                              <Clock size={12} /> {l.minutes}m · {l.xp} XP
                            </span>
                          </button>
                        );
                      })}
                    </Card>
                  </section>
                );
              })}
            </div>
          </div>
        )}

        {tab === "cases" && <CaseRunner initialCase={params.get("case") ?? undefined} />}
        {tab === "routine" && <RoutineView />}
        {tab === "games" && <GamesGrid initialGame={params.get("game") ?? undefined} />}
        {tab === "piano" && <PianoStudio />}
        {tab === "calligraphy" && <CalligraphyDesk />}
        {tab === "drills" && <SportsDrills />}
        {tab === "techniques" && <TechniqueLibrary onGoExams={() => setTab("exams")} />}
        {tab === "knowledge" && (config.slug === "psychology" ? <PsychologyKnowledge /> : <SubjectKnowledge />)}
        {tab === "scenarios" && <ScenarioLab />}
        {tab === "exams" && <LevelExams slug={config.slug} category={config.category} />}
        {tab === "reaction" && (
          <Card className="p-5 sm:p-6">
            <div className="font-semibold tracking-tight mb-1">Reaction Lab</div>
            <p className="text-xs text-neutral-500 mb-2">Five attempts per session. Results are averaged and logged to your sports progress — beat your weekly average, not a single lucky click.</p>
            <ReactionTest />
          </Card>
        )}
      </div>

      <LessonModal
        category={config.category}
        lesson={openLesson}
        onClose={() => setOpenLesson(null)}
        onOpenWidget={widgetTab}
      />
    </div>
  );
}
