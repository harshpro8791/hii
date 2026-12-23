import type { Activity, Mission, Profile } from "@/lib/types";
import { DAILY_SKILLS, type DailySkill } from "@/content/skills";
import { DETECTIVE_LESSONS, CASES } from "@/content/detective";
import { PSYCHOLOGY_LESSONS } from "@/content/psychology";
import { MIND_GAMES } from "@/content/training";
import { CHESS_PUZZLES } from "@/content/chess";
import { MEDITATION_SESSIONS } from "@/content/lifestyle";
import { LIBRARY } from "@/content/library";

export function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle<T>(arr: T[], seed: number): T[] {
  const rng = mulberry32(seed);
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)];
}

/** Assign one new skill per day; never repeats a completed skill until the pool is exhausted. */
export function getDailySkill(userId: number, day: string, activities: Activity[]): DailySkill {
  // Today's assignment stays stable once completed.
  const todayDone = activities.find((a) => a.category === "skill" && a.day === day);
  if (todayDone) {
    const done = DAILY_SKILLS.find((s) => s.id === todayDone.refId);
    if (done) return done;
  }
  const completed = new Set(
    activities.filter((a) => a.category === "skill").map((a) => a.refId)
  );
  const ordered = seededShuffle(DAILY_SKILLS, hashString(`skills:${userId}`));
  const dayIndex = hashString(`skillday:${day}`) % ordered.length;
  const rotated = [...ordered.slice(dayIndex), ...ordered.slice(0, dayIndex)];
  const fresh = rotated.find((s) => !completed.has(s.id));
  return fresh ?? rotated[0];
}

export function getDailySkillById(id: string): DailySkill | undefined {
  return DAILY_SKILLS.find((s) => s.id === id);
}

function fmtTime(hour: number, minute: number): string {
  const h24 = hour % 24;
  const ampm = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(minute).padStart(2, "0")} ${ampm}`;
}

/** Deterministic daily mission set — one drill from each faculty. */
export function getMissions(
  userId: number,
  day: string,
  profile: Profile,
  reroll = 0,
  activities: Activity[] = []
): Mission[] {
  const rng = mulberry32(hashString(`missions:${userId}:${day}:${reroll}`));
  const startHour = profile.startHour ?? 7;
  const detLesson = pick(DETECTIVE_LESSONS, rng);
  const detCase = pick(CASES, rng);
  const useCase = rng() > 0.6;
  const psy = pick(PSYCHOLOGY_LESSONS, rng);
  const game = pick(MIND_GAMES, rng);
  const puzzle = pick(CHESS_PUZZLES, rng);
  const med = pick(MEDITATION_SESSIONS, rng);
  const book = pick(LIBRARY.filter((b) => b.kind === "book"), rng);
  const creativePiano = rng() > 0.5;
  const skill = getDailySkill(userId, day, activities);
  const readingTarget = profile.readingTarget ?? 20;

  const defs: Omit<Mission, "time" | "id">[] = [
    {
      category: "meditation",
      refId: med.id,
      title: `Meditation — ${med.title}`,
      description: `${med.minutes} minutes of guided practice. Start the day with a settled mind.`,
      href: `/meditation?session=${med.id}`,
      xp: 20 + med.minutes * 2,
    },
    {
      category: "fitness",
      refId: "daily-routine",
      title: "Physical training routine",
      description: `Complete today's ${profile.fitnessLevel ?? "beginner"} strength, mobility and endurance routine.`,
      href: "/academy/fitness?tab=routine",
      xp: 40,
    },
    {
      category: "detective",
      refId: useCase ? detCase.id : detLesson.id,
      title: useCase ? `Case file — ${detCase.title}` : `Detective lesson — ${detLesson.title}`,
      description: useCase
        ? "Examine the evidence, question the suspects and close the case."
        : detLesson.summary,
      href: useCase ? `/academy/detective?tab=cases&case=${detCase.id}` : `/academy/detective?lesson=${detLesson.id}`,
      xp: useCase ? 60 : detLesson.xp,
    },
    {
      category: "skill",
      refId: skill.id,
      title: `New skill — ${skill.title}`,
      description: "Today's assigned skill: read the lesson, do the assignment, pass the quiz.",
      href: "/daily-skill",
      xp: 50,
    },
    {
      category: "mind",
      refId: game.id,
      title: `Brain game — ${game.title}`,
      description: game.description,
      href: `/academy/mind?tab=games&game=${game.id}`,
      xp: 25,
    },
    {
      category: "psychology",
      refId: psy.id,
      title: `Psychology — ${psy.title}`,
      description: psy.summary,
      href: `/academy/psychology?lesson=${psy.id}`,
      xp: psy.xp,
    },
    {
      category: "chess",
      refId: puzzle.id,
      title: `Chess puzzle — ${puzzle.title}`,
      description: puzzle.goal,
      href: `/chess?tab=puzzles&puzzle=${puzzle.id}`,
      xp: 35,
    },
    {
      category: "creative",
      refId: creativePiano ? "piano-practice" : "calligraphy-practice",
      title: creativePiano ? "Piano practice" : "Calligraphy practice",
      description: creativePiano
        ? "Play today's sequence on the practice keyboard."
        : "Trace and write today's practice word on the calligraphy desk.",
      href: creativePiano ? "/academy/creative?tab=piano" : "/academy/creative?tab=calligraphy",
      xp: 30,
    },
    {
      category: "reading",
      refId: "reading-session",
      title: `Read ${readingTarget} minutes`,
      description: `Suggested: “${book.title}” by ${book.author}. Log your session from the library reader.`,
      href: `/library?book=${book.id}`,
      xp: 25,
    },
    {
      category: "sports",
      refId: "reaction-test",
      title: "Reaction lab — 5 attempts",
      description: "Measure and train your reaction time. Beat your personal average.",
      href: "/academy/sports?tab=reaction",
      xp: 25,
    },
  ];

  return defs.map((d, i) => {
    const slotMinutes = startHour * 60 + i * 55;
    return {
      ...d,
      id: `${day}:${d.category}:${d.refId}`,
      time: fmtTime(Math.floor(slotMinutes / 60), slotMinutes % 60),
    };
  });
}

export function isMissionDone(m: Mission, activities: Activity[], day: string): boolean {
  return activities.some(
    (a) => a.day === day && a.category === m.category && a.refId === m.refId
  );
}

export function dailyWord(day: string): string {
  const words = [
    "Discipline", "Focus", "Balance", "Clarity", "Patience", "Courage", "Precision",
    "Stillness", "Mastery", "Resolve", "Grace", "Insight", "Rhythm", "Order",
  ];
  return words[hashString(`word:${day}`) % words.length];
}