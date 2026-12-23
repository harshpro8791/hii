import type { Activity, Mission, Profile, UserInfo } from "@/lib/types";
import type { Stats } from "@/lib/progress";
import { categoryLabel } from "@/lib/progress";

export type CoachContext = {
  user: UserInfo;
  stats: Stats;
  missions: (Mission & { done: boolean })[];
  profile: Profile;
  today: string;
};

const CORE_TRAINING = ["detective", "psychology", "fitness", "sports", "mind", "chess", "creative", "subjects", "reading", "meditation"];

export function weakestAreas(ctx: CoachContext): string[] {
  const ranked = CORE_TRAINING.map((c) => ({
    cat: c,
    xp: ctx.stats.byCategory[c]?.xp ?? 0,
    avg: ctx.stats.byCategory[c]?.avgScore ?? null,
  }));
  ranked.sort((a, b) => a.xp - b.xp);
  return ranked.slice(0, 3).map((r) => r.cat);
}

export function difficultyAdvice(ctx: CoachContext): string {
  const scored = Object.entries(ctx.stats.byCategory).filter(([, s]) => s.avgScore != null);
  if (!scored.length) return "You haven't logged scored activities yet. Start with a brain game and a chess puzzle so I can calibrate difficulty from real performance.";
  const low = scored.filter(([, s]) => (s.avgScore ?? 0) < 60);
  const high = scored.filter(([, s]) => (s.avgScore ?? 0) >= 85 && s.count >= 3);
  const parts: string[] = [];
  if (low.length) parts.push(`Scores below 60% in ${low.map(([c]) => categoryLabel(c)).join(", ")} — I'm keeping those at beginner level and recommend reviewing the last lesson before the next attempt.`);
  if (high.length) parts.push(`You're averaging 85%+ in ${high.map(([c]) => categoryLabel(c)).join(", ")} — step up to the intermediate/advanced lessons there; comfort is the enemy of growth.`);
  if (!parts.length) parts.push("Your scores sit in the productive 60–85% struggle zone — hold the current difficulty and keep the streak alive.");
  return parts.join(" ");
}

export function breakAdvice(ctx: CoachContext): string {
  const t = ctx.stats.todayCount;
  if (t === 0) return "You haven't started today — the best break advice is to begin with the 3-minute breathing session, then one mission. Momentum first.";
  if (t < 4) return "You're early in the day. Work in 25–45 minute blocks with 5-minute movement breaks between them. Hydrate at each break.";
  if (t < 8) return "Solid volume today. Take a real 20–30 minute break now: walk, eat, no screens. Your next block will be measurably better.";
  return "That's a full training day. Stop adding — recovery is where adaptation happens. Do the evening wind-down meditation and protect your sleep tonight.";
}

export function scheduleFor(ctx: CoachContext): string[] {
  const pending = ctx.missions.filter((m) => !m.done);
  if (!pending.length) return ["Every mission for today is complete. Optional: review one past lesson (spaced repetition) or read ahead in the Library. Then rest — that's training too."];
  const lines = pending.slice(0, 6).map((m) => `${m.time} — ${m.title} (~${m.xp} XP)`);
  lines.push("Between blocks: 5-minute movement + water breaks. Adjust times freely in Settings.");
  return lines;
}

export function weeklyReport(ctx: CoachContext): { headline: string; lines: string[] } {
  const s = ctx.stats;
  const delta = s.weekXp - s.prevWeekXp;
  const trend = s.prevWeekXp === 0
    ? "your first tracked week — a baseline is born"
    : delta >= 0
      ? `up ${delta} XP vs the previous week (+${Math.round((delta / Math.max(1, s.prevWeekXp)) * 100)}%)`
      : `down ${-delta} XP vs the previous week — worth a look, not a panic`;
  const activeDays = s.week.filter((d) => d.count > 0).length;
  const best = [...s.week].sort((a, b) => b.xp - a.xp)[0];
  const weak = weakestAreas(ctx);
  const lines = [
    `This week: ${s.weekXp} XP across ${s.week.reduce((n, d) => n + d.count, 0)} activities on ${activeDays}/7 days — ${trend}.`,
    best && best.xp > 0 ? `Strongest day: ${best.label} (${best.xp} XP). Whatever the conditions were that day, repeat them.` : "No activity logged this week yet — today is the perfect restart.",
    `Current streak: ${s.streak} day${s.streak === 1 ? "" : "s"} (best ever: ${s.bestStreak}).`,
    `Attention needed: ${weak.map(categoryLabel).join(", ")} — I've weighted your daily missions to keep these in rotation.`,
    difficultyAdvice(ctx),
    s.streak >= 7 ? "A full week of consistency — this is where identity change starts. Protect the chain." : "Priority for next week: consistency over intensity. One completed mission every single day beats three heroic days and four empty ones.",
  ];
  const headline = activeDays >= 5 ? "A strong, consistent week." : activeDays >= 3 ? "A building week — consistency is forming." : activeDays >= 1 ? "A starting week — the chain has begun." : "A quiet week — let's restart today.";
  return { headline, lines };
}

export function coachReply(message: string, ctx: CoachContext): string[] {
  const m = message.toLowerCase();
  const s = ctx.stats;
  const has = (...words: string[]) => words.some((w) => m.includes(w));

  if (has("report", "week", "summary", "performance")) {
    const r = weeklyReport(ctx);
    return [r.headline, ...r.lines];
  }
  if (has("schedule", "plan", "today", "day")) {
    return [`Here is your plan for ${ctx.today}, built from your pending missions:`, ...scheduleFor(ctx)];
  }
  if (has("improve", "weak", "focus", "recommend", "should")) {
    const weak = weakestAreas(ctx);
    return [
      `Based on your actual XP distribution, the three areas with the least training are ${weak.map(categoryLabel).join(", ")}.`,
      `Concrete next steps: open ${categoryLabel(weak[0])} and complete its next unstarted lesson; then one scored exercise (game or puzzle) so I can calibrate.`,
      difficultyAdvice(ctx),
    ];
  }
  if (has("break", "rest", "tired", "recover", "sleep")) {
    return [breakAdvice(ctx)];
  }
  if (has("difficulty", "hard", "easy", "level", "adjust")) {
    return [difficultyAdvice(ctx)];
  }
  if (has("streak", "consisten", "motivat", "discipline")) {
    return [
      `Streak: ${s.streak} day(s), best ${s.bestStreak}. Total: ${s.totalXp} XP, level ${s.level}, ${s.activeDays} active days overall.`,
      s.streak > 0 ? "The rule that protects streaks: on bad days, do the minimum viable mission — one 3-minute meditation counts. Never zero twice." : "Restart mechanics: today, complete just one mission. The chain matters more than the size of the link.",
      "Motivation follows action more reliably than action follows motivation. Start the smallest mission; let momentum argue with your mood.",
    ];
  }
  if (has("mission", "task", "assign", "next")) {
    const pending = ctx.missions.filter((x) => !x.done);
    if (!pending.length) return ["All of today's missions are complete — genuinely well done. Optional stretch: a chess game vs the engine or a library chapter."];
    return [`${pending.length} mission(s) remaining today:`, ...pending.map((p) => `• ${p.title} — ${p.description}`)];
  }
  if (has("time", "manage", "busy", "procrast")) {
    return [
      "Time protocol: your missions already have time slots (Settings → schedule start). Treat each as a calendar appointment, not a suggestion.",
      "For procrastination: shrink the entry — commit to 2 minutes of the task only. Starting dissolves most of the anticipatory pain (this is the Learning How to Learn finding).",
      breakAdvice(ctx),
    ];
  }
  if (has("diet", "food", "eat", "meal", "water")) {
    return [
      "Your Diet page generates a balanced plan from your preferences — protein + grain + vegetables at each main meal, snacks to bridge, 8 glasses of water tracked.",
      "I never recommend restrictive eating: adequate, consistent food is what powers this training load. Edit any suggestion to what you actually have at home.",
      "For anything medical — allergies, conditions, deficiencies — a qualified clinician, not an app, is the right authority.",
    ];
  }
  if (has("hello", "hi", "hey", "help", "what can")) {
    return [
      `Hello ${ctx.user.name.split(" ")[0]}. I'm your coach — I analyze your real activity data, not vibes.`,
      "Ask me: 'plan my day', 'what should I improve?', 'weekly report', 'adjust difficulty', 'suggest a break', or 'how is my streak?'.",
      `Right now: ${s.todayCount} activities today, ${s.streak}-day streak, level ${s.level}. ${ctx.missions.filter((x) => !x.done).length} missions pending.`,
    ];
  }
  return [
    `Here's your current state: level ${s.level} (${s.totalXp} XP), ${s.streak}-day streak, ${ctx.missions.filter((x) => !x.done).length}/${ctx.missions.length} missions pending today.`,
    ...scheduleFor(ctx).slice(0, 3),
    "Ask about: schedule, weak areas, difficulty, breaks, streaks, or the weekly report.",
  ];
}

export function buildContextPayload(ctx: CoachContext) {
  return {
    name: ctx.user.name,
    today: ctx.today,
    level: ctx.stats.level,
    totalXp: ctx.stats.totalXp,
    streak: ctx.stats.streak,
    todayActivities: ctx.stats.todayCount,
    weekXp: ctx.stats.weekXp,
    categoryXp: Object.fromEntries(Object.entries(ctx.stats.byCategory).map(([k, v]) => [k, v.xp])),
    averageScores: Object.fromEntries(Object.entries(ctx.stats.byCategory).filter(([, v]) => v.avgScore != null).map(([k, v]) => [k, v.avgScore])),
    pendingMissions: ctx.missions.filter((m) => !m.done).map((m) => m.title),
    profile: {
      fitnessLevel: ctx.profile.fitnessLevel,
      activityLevel: ctx.profile.activityLevel,
      goals: ctx.profile.goals,
    },
  };
}

export type { Activity };
