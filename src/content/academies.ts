import type { Lesson, AcademyModule } from "@/lib/types";
import { DETECTIVE_LESSONS } from "@/content/detective";
import { PSYCHOLOGY_LESSONS } from "@/content/psychology";
import { FITNESS_LESSONS, SPORTS_LESSONS, MIND_LESSONS } from "@/content/training";
import { CREATIVE_LESSONS } from "@/content/creative";
import { SUBJECT_LESSONS } from "@/content/subjects";

export type AcademyTab = { id: string; label: string };

export type AcademyConfig = {
  slug: string;
  title: string;
  short: string;
  tagline: string;
  category: string;
  modules: AcademyModule[];
  lessons: Lesson[];
  tabs: AcademyTab[];
};

export const ACADEMIES: AcademyConfig[] = [
  {
    slug: "detective",
    title: "Detective Training Academy",
    short: "Detective",
    tagline: "Observation, deduction and evidence analysis — fictional cases, real cognitive skills.",
    category: "detective",
    lessons: DETECTIVE_LESSONS,
    tabs: [
      { id: "curriculum", label: "Curriculum" },
      { id: "cases", label: "Case Files" },
      { id: "exams", label: "Level Up" },
    ],
    modules: [
      { id: "det-m1", title: "Foundations", description: "Observation, memory and the three engines of inference.", lessons: ["det-observation", "det-memory", "det-logic"] },
      { id: "det-m2", title: "Analysis", description: "Evidence weighting, patterns and the details everyone misses.", lessons: ["det-critical", "det-patterns", "det-detail"] },
      { id: "det-m3", title: "Field Skills", description: "Applied deduction and ethical interviewing.", lessons: ["det-deduction", "det-interview"] },
    ],
  },
  {
    slug: "psychology",
    title: "Psychology & Human Behaviour",
    short: "Psychology",
    tagline: "Understand people, master yourself, and become impossible to manipulate.",
    category: "psychology",
    lessons: PSYCHOLOGY_LESSONS,
    tabs: [
      { id: "curriculum", label: "Curriculum" },
      { id: "knowledge", label: "Knowledge Bank" },
      { id: "scenarios", label: "Scenario Lab" },
      { id: "exams", label: "Level Up" },
    ],
    modules: [
      { id: "psy-m1", title: "The Machinery", description: "How minds work: foundations, behavior, cognition.", lessons: ["psy-foundations", "psy-behavioral", "psy-cognitive"] },
      { id: "psy-m2", title: "Reading People", description: "Emotions, nonverbal behavior and group dynamics.", lessons: ["psy-eq", "psy-body-language", "psy-social"] },
      { id: "psy-m3", title: "Defense & Ethics", description: "Biases, dark-pattern awareness, manipulation resistance, ethical persuasion.", lessons: ["psy-biases", "psy-dark-awareness", "psy-manipulation", "psy-persuasion"] },
    ],
  },
  {
    slug: "fitness",
    title: "Physical & Martial Arts Academy",
    short: "Physical",
    tagline: "Strength, mobility, endurance and safe martial fundamentals — built to last decades.",
    category: "fitness",
    lessons: FITNESS_LESSONS,
    tabs: [
      { id: "curriculum", label: "Curriculum" },
      { id: "routine", label: "Today's Routine" },
      { id: "techniques", label: "Technique Library" },
      { id: "exams", label: "Level Up" },
    ],
    modules: [
      { id: "fit-m1", title: "Foundation", description: "Safety, fundamentals and the mobility/posture base.", lessons: ["fit-foundations", "fit-mobility"] },
      { id: "fit-m2", title: "Development", description: "Strength patterns and the endurance engine.", lessons: ["fit-strength", "fit-endurance"] },
      { id: "fit-m3", title: "Martial Arts", description: "Safe solo fundamentals and self-defence awareness. Partner work requires a qualified instructor.", lessons: ["ma-fundamentals", "ma-selfdefence"] },
    ],
  },
  {
    slug: "sports",
    title: "Sports Training Academy",
    short: "Sports",
    tagline: "Speed, agility, reaction and concentration — the athletic layer above fitness.",
    category: "sports",
    lessons: SPORTS_LESSONS,
    tabs: [
      { id: "curriculum", label: "Curriculum" },
      { id: "drills", label: "Drill Player" },
      { id: "reaction", label: "Reaction Lab" },
      { id: "exams", label: "Level Up" },
    ],
    modules: [
      { id: "spo-m1", title: "Athletic Base", description: "The pyramid and the footwork that transfers to every sport.", lessons: ["spo-athletic", "spo-agility"] },
      { id: "spo-m2", title: "Speed of Mind", description: "Reaction, anticipation and focus under pressure.", lessons: ["spo-reaction", "spo-focus"] },
      { id: "spo-m3", title: "Performance", description: "Measurement-driven progressive challenges.", lessons: ["spo-tracking"] },
    ],
  },
  {
    slug: "mind",
    title: "Mind Training Academy",
    short: "Mind",
    tagline: "Memory, focus, patience and reasoning — six interactive games and the science behind them.",
    category: "mind",
    lessons: MIND_LESSONS,
    tabs: [
      { id: "curriculum", label: "Curriculum" },
      { id: "games", label: "Brain Games" },
      { id: "exams", label: "Level Up" },
    ],
    modules: [
      { id: "mind-m1", title: "Capacity", description: "Memory systems and the focus loop.", lessons: ["mind-memory", "mind-focus"] },
      { id: "mind-m2", title: "Control", description: "Patience, impulse control and mindfulness.", lessons: ["mind-patience", "mind-mindfulness"] },
      { id: "mind-m3", title: "Reasoning", description: "Mental mathematics and structured logic.", lessons: ["mind-math", "mind-logic"] },
    ],
  },
  {
    slug: "creative",
    title: "Creative Skills Academy",
    short: "Creative",
    tagline: "Calligraphy and piano — two crafts, daily practice, measurable progress.",
    category: "creative",
    lessons: CREATIVE_LESSONS,
    tabs: [
      { id: "curriculum", label: "Curriculum" },
      { id: "piano", label: "Piano Studio" },
      { id: "calligraphy", label: "Calligraphy Desk" },
      { id: "exams", label: "Level Up" },
    ],
    modules: [
      { id: "cal-m", title: "Calligraphy", description: "From grip and strokes to letter families and formal hands.", lessons: ["cal-tools", "cal-strokes", "cal-letterforms", "cal-styles"] },
      { id: "piano-m", title: "Piano", description: "From keyboard geography to your first complete piece.", lessons: ["piano-geography", "piano-notes-rhythm", "piano-scales", "piano-chords", "piano-melody"] },
    ],
  },
  {
    slug: "subjects",
    title: "All-Subject Mastery",
    short: "Subjects",
    tagline: "Science, philosophy, finance, technology, communication and learning science — structured chapters.",
    category: "subjects",
    lessons: SUBJECT_LESSONS,
    tabs: [
      { id: "curriculum", label: "Curriculum" },
      { id: "knowledge", label: "Knowledge Bank" },
      { id: "exams", label: "Level Up" },
    ],
    modules: [
      { id: "sub-sci", title: "Science", description: "The method and the laws that run the world.", lessons: ["sub-sci-method", "sub-sci-energy"] },
      { id: "sub-phi", title: "Philosophy", description: "Stoic practice and ethical judgment.", lessons: ["sub-phi-stoic", "sub-phi-ethics"] },
      { id: "sub-fin", title: "Finance", description: "Budgeting engines and compounding.", lessons: ["sub-fin-budget", "sub-fin-compound"] },
      { id: "sub-tech", title: "Technology", description: "The internet and AI literacy.", lessons: ["sub-tech-internet", "sub-tech-data"] },
      { id: "sub-com", title: "Communication", description: "Listening and feedback as trainable skills.", lessons: ["sub-com-listen", "sub-com-feedback"] },
      { id: "sub-learn", title: "Learning Science", description: "Memory, forgetting and transfer.", lessons: ["sub-learn-spacing", "sub-learn-transfer"] },
    ],
  },
];

export function academyBySlug(slug: string): AcademyConfig | undefined {
  return ACADEMIES.find((a) => a.slug === slug);
}

export function lessonByKey(category: string, id: string): Lesson | undefined {
  const academy = ACADEMIES.find((a) => a.category === category);
  return academy?.lessons.find((l) => l.id === id);
}

export function allLessons(): { category: string; lesson: Lesson }[] {
  return ACADEMIES.flatMap((a) => a.lessons.map((l) => ({ category: a.category, lesson: l })));
}
