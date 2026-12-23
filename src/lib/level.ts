import type { AppState, Level } from "@/lib/types";

export const LEVEL_ORDER: Level[] = ["beginner", "intermediate", "advanced"];
export const PASS_SCORE = 70;
export const EXAM_XP: Record<Level, number> = { beginner: 80, intermediate: 120, advanced: 180 };

export function examKey(slug: string, level: Level): string {
  return `exam:${slug}:${level}`;
}

export function examPassed(state: AppState, slug: string, level: Level): boolean {
  return state.lessonStates[examKey(slug, level)]?.status === "passed";
}

/** Highest level currently unlocked: pass Beginner exam → Intermediate, pass Intermediate → Advanced. */
export function unlockedLevel(state: AppState, slug: string): Level {
  if (examPassed(state, slug, "intermediate")) return "advanced";
  if (examPassed(state, slug, "beginner")) return "intermediate";
  return "beginner";
}

export function isMaster(state: AppState, slug: string): boolean {
  return examPassed(state, slug, "advanced");
}

export function levelLocked(state: AppState, slug: string, level: Level): boolean {
  return LEVEL_ORDER.indexOf(level) > LEVEL_ORDER.indexOf(unlockedLevel(state, slug));
}

export function nextExam(state: AppState, slug: string): Level | null {
  for (const l of LEVEL_ORDER) {
    if (!examPassed(state, slug, l)) return l;
  }
  return null;
}
