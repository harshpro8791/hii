import type { Activity } from "@/lib/types";
import { todayKey, addDays, CATEGORY_LABELS } from "@/lib/types";

export type CategoryStat = {
  xp: number;
  count: number;
  avgScore: number | null;
  tier: number;
  tierName: string;
  tierPct: number;
};

export type Badge = {
  id: string;
  title: string;
  desc: string;
  earned: boolean;
};

export type Stats = {
  totalXp: number;
  level: number;
  levelInto: number;
  levelNeed: number;
  levelPct: number;
  streak: number;
  bestStreak: number;
  todayXp: number;
  todayCount: number;
  activeDays: number;
  byCategory: Record<string, CategoryStat>;
  overallTier: number;
  overallTierName: string;
  week: { day: string; label: string; xp: number; count: number }[];
  month: { day: string; xp: number; count: number }[];
  weekXp: number;
  prevWeekXp: number;
  badges: Badge[];
};

const TIERS = ["Novice", "Apprentice", "Adept", "Expert", "Master"];
const TIER_XP = [0, 150, 400, 900, 1800];
const CORE = ["detective", "psychology", "fitness", "mind", "chess", "creative", "reading", "meditation"];

export function tierFor(xp: number): { tier: number; name: string; pct: number } {
  let tier = 0;
  for (let i = TIER_XP.length - 1; i >= 0; i--) {
    if (xp >= TIER_XP[i]) {
      tier = i;
      break;
    }
  }
  const lo = TIER_XP[tier];
  const hi = tier < TIER_XP.length - 1 ? TIER_XP[tier + 1] : TIER_XP[tier] * 2;
  const pct = Math.min(100, Math.round(((xp - lo) / (hi - lo)) * 100));
  return { tier, name: TIERS[tier], pct };
}

export function levelFor(xp: number) {
  let level = 1;
  let remaining = xp;
  let need = 150;
  while (remaining >= need) {
    remaining -= need;
    level += 1;
    need = 150 + (level - 1) * 75;
  }
  return { level, into: remaining, need, pct: Math.round((remaining / need) * 100) };
}

export function computeStats(activities: Activity[], today = todayKey()): Stats {
  const totalXp = activities.reduce((s, a) => s + a.xp, 0);
  const lvl = levelFor(totalXp);
  const days = new Map<string, { xp: number; count: number }>();
  for (const a of activities) {
    const d = days.get(a.day) ?? { xp: 0, count: 0 };
    d.xp += a.xp;
    d.count += 1;
    days.set(a.day, d);
  }

  // Streak: consecutive active days ending today or yesterday.
  let streak = 0;
  let cursor = days.has(today) ? today : addDays(today, -1);
  while (days.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  // Best streak across history.
  const sortedDays = [...days.keys()].sort();
  let bestStreak = 0;
  let run = 0;
  let prev = "";
  for (const d of sortedDays) {
    run = prev && addDays(prev, 1) === d ? run + 1 : 1;
    bestStreak = Math.max(bestStreak, run);
    prev = d;
  }

  const byCategory: Record<string, CategoryStat> = {};
  for (const a of activities) {
    const c = byCategory[a.category] ?? {
      xp: 0,
      count: 0,
      avgScore: null,
      tier: 0,
      tierName: "Novice",
      tierPct: 0,
    };
    c.xp += a.xp;
    c.count += 1;
    byCategory[a.category] = c;
  }
  for (const [cat, c] of Object.entries(byCategory)) {
    const scored = activities.filter((a) => a.category === cat && a.score != null);
    c.avgScore = scored.length
      ? Math.round(scored.reduce((s, a) => s + (a.score ?? 0), 0) / scored.length)
      : null;
    const t = tierFor(c.xp);
    c.tier = t.tier;
    c.tierName = t.name;
    c.tierPct = t.pct;
  }

  const coreTiers = CORE.map((c) => byCategory[c]?.tier ?? 0);
  const overallTier = Math.round(coreTiers.reduce((s, t) => s + t, 0) / coreTiers.length);

  const week: Stats["week"] = [];
  for (let i = 6; i >= 0; i--) {
    const day = addDays(today, -i);
    const d = days.get(day) ?? { xp: 0, count: 0 };
    const label = new Date(day + "T12:00:00").toLocaleDateString("en-US", { weekday: "short" });
    week.push({ day, label, ...d });
  }
  const month: Stats["month"] = [];
  for (let i = 29; i >= 0; i--) {
    const day = addDays(today, -i);
    const d = days.get(day) ?? { xp: 0, count: 0 };
    month.push({ day, ...d });
  }
  const weekXp = week.reduce((s, d) => s + d.xp, 0);
  let prevWeekXp = 0;
  for (let i = 13; i >= 7; i--) prevWeekXp += days.get(addDays(today, -i))?.xp ?? 0;

  const todayStats = days.get(today) ?? { xp: 0, count: 0 };
  const count = (cat: string) => activities.filter((a) => a.category === cat).length;
  const solvedCases = activities.filter(
    (a) => a.category === "detective" && a.refId.startsWith("case-") && (a.score ?? 0) >= 70
  ).length;
  const puzzles = activities.filter(
    (a) => a.category === "chess" && a.refId.startsWith("puzzle-")
  ).length;
  const fastReaction = activities.some(
    (a) => a.category === "sports" && typeof a.meta?.avgMs === "number" && (a.meta.avgMs as number) < 300
  );
  const booksFinished = Object.values(
    activities.reduce<Record<string, number>>((acc, a) => {
      if (a.category === "reading" && typeof a.meta?.progress === "number") {
        acc[String(a.meta.bookId)] = Math.max(acc[String(a.meta.bookId)] ?? 0, a.meta.progress as number);
      }
      return acc;
    }, {})
  ).filter((p) => p >= 100).length;

  const badges: Badge[] = [
    { id: "first-step", title: "First Step", desc: "Complete your first activity", earned: activities.length >= 1 },
    { id: "ten-actions", title: "Committed", desc: "Complete 10 activities", earned: activities.length >= 10 },
    { id: "fifty-actions", title: "Dedicated", desc: "Complete 50 activities", earned: activities.length >= 50 },
    { id: "streak-3", title: "Momentum", desc: "Reach a 3-day streak", earned: bestStreak >= 3 },
    { id: "streak-7", title: "One Week Strong", desc: "Reach a 7-day streak", earned: bestStreak >= 7 },
    { id: "streak-30", title: "Iron Discipline", desc: "Reach a 30-day streak", earned: bestStreak >= 30 },
    { id: "xp-1000", title: "Scholar", desc: "Earn 1,000 XP", earned: totalXp >= 1000 },
    { id: "xp-5000", title: "Polymath", desc: "Earn 5,000 XP", earned: totalXp >= 5000 },
    { id: "case-solved", title: "Case Closed", desc: "Solve a detective case with 70%+ accuracy", earned: solvedCases >= 1 },
    { id: "detective-3", title: "Consulting Detective", desc: "Solve 3 cases with 70%+ accuracy", earned: solvedCases >= 3 },
    { id: "chess-5", title: "Tactician", desc: "Solve 5 chess puzzles", earned: puzzles >= 5 },
    { id: "meditate-10", title: "Still Water", desc: "Complete 10 meditation sessions", earned: count("meditation") >= 10 },
    { id: "reflex", title: "Lightning Reflexes", desc: "Average under 300ms in the reaction lab", earned: fastReaction },
    { id: "reader", title: "Bookworm", desc: "Finish reading a book", earned: booksFinished >= 1 },
    { id: "balanced", title: "Balanced Day", desc: "Train mind, body and creativity in one day", earned: (() => {
      for (const d of days.keys()) {
        const cats = new Set(activities.filter((a) => a.day === d).map((a) => a.category));
        if (cats.has("mind") && cats.has("fitness") && cats.has("creative")) return true;
      }
      return false;
    })() },
    { id: "night-owl", title: "Well Rounded", desc: "Record activity in 8 different disciplines", earned: Object.keys(byCategory).length >= 8 },
  ];

  return {
    totalXp,
    level: lvl.level,
    levelInto: lvl.into,
    levelNeed: lvl.need,
    levelPct: lvl.pct,
    streak,
    bestStreak,
    todayXp: todayStats.xp,
    todayCount: todayStats.count,
    activeDays: days.size,
    byCategory,
    overallTier,
    overallTierName: TIERS[Math.min(overallTier, TIERS.length - 1)],
    week,
    month,
    weekXp,
    prevWeekXp,
    badges,
  };
}

export function categoryLabel(cat: string): string {
  return CATEGORY_LABELS[cat] ?? cat;
}