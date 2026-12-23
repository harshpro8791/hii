export type Level = "beginner" | "intermediate" | "advanced";

export type QuizQ = {
  q: string;
  options: string[];
  answer: number;
  explain: string;
};

export type Section = { h: string; body: string[] };

export type Lesson = {
  id: string;
  title: string;
  level: Level;
  minutes: number;
  summary: string;
  sections: Section[];
  keyPoints: string[];
  quiz: QuizQ[];
  assignment: string;
  xp: number;
  widget?: string;
  supervision?: boolean;
};

export type AcademyModule = {
  id: string;
  title: string;
  description: string;
  lessons: string[];
};

export type Activity = {
  id: number;
  day: string;
  category: string;
  refId: string;
  title: string;
  xp: number;
  score: number | null;
  meta: Record<string, unknown> | null;
  createdAt: string;
};

export type Profile = {
  age?: number;
  activityLevel?: "low" | "moderate" | "high";
  diet?: "vegetarian" | "nonvegetarian";
  allergies?: string[];
  restrictions?: string;
  ingredients?: string;
  fitnessLevel?: Level;
  sportsLevel?: Level;
  chessLevel?: Level;
  startHour?: number;
  readingTarget?: number;
  goals?: string[];
};

export type UserInfo = {
  id: number;
  name: string;
  email: string;
  profile: Profile;
};

export type Mission = {
  id: string;
  category: string;
  refId: string;
  title: string;
  description: string;
  href: string;
  xp: number;
  time: string;
};

export type NoteRow = { id: number; bookId: string; content: string; createdAt: string };

export type Drill = { name: string; seconds: number; instruction: string; kind?: string };

export type Meal = { slot: string; name: string; items: string[]; note: string };
export type MealPlanData = {
  meals: Meal[];
  water: number;
  waterGoal: number;
  generatedFor: string;
};

export type LessonStateRow = { key: string; status: string; percent: number };

export type AppState = {
  user: UserInfo;
  activities: Activity[];
  lessonStates: Record<string, LessonStateRow>;
  notes: NoteRow[];
  bookmarks: string[];
  mealPlan: MealPlanData | null;
};

export type ActivityInput = {
  category: string;
  refId: string;
  title: string;
  xp: number;
  score?: number;
  meta?: Record<string, unknown>;
  day?: string;
};

export const CATEGORIES = [
  "detective",
  "psychology",
  "fitness",
  "sports",
  "mind",
  "chess",
  "creative",
  "skill",
  "subjects",
  "reading",
  "meditation",
  "diet",
] as const;

export const CATEGORY_LABELS: Record<string, string> = {
  detective: "Detective",
  psychology: "Psychology",
  fitness: "Physical",
  sports: "Sports",
  mind: "Mind",
  chess: "Chess",
  creative: "Creative",
  skill: "Daily Skill",
  subjects: "Subjects",
  reading: "Reading",
  meditation: "Meditation",
  diet: "Nutrition",
};

export function todayKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function addDays(day: string, n: number): string {
  const d = new Date(day + "T12:00:00");
  d.setDate(d.getDate() + n);
  return todayKey(d);
}