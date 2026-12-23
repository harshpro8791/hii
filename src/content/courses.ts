/** Zero-to-hero guided courses: each step teaches, then makes you DO it. */

export type PianoTask =
  | { type: "find"; targets: string[]; label: string }
  | { type: "sequence"; notes: string[]; label: string }
  | { type: "quiz"; pool: string[]; rounds: number; label: string };

export type PianoStep = { id: string; title: string; instruction: string; task: PianoTask };

export const PIANO_COURSE: PianoStep[] = [
  {
    id: "p1", title: "Sit & find C",
    instruction: "Sit on the front half of your seat, forearms level with the keys, feet grounded. Curve your fingers like holding a small ball. Black keys come in groups of 2 and 3 — C is the white key just LEFT of every 2-black group. Task: play all three C keys (C4, C5, C6).",
    task: { type: "find", targets: ["C4", "C5", "C6"], label: "Play every C on the keyboard" },
  },
  {
    id: "p2", title: "Find F & the map",
    instruction: "F sits just left of every 3-black group. Between C and F live D and E; after F come G, A, B, then the pattern repeats. This 2/3 landmark system means you can name ANY key in two seconds. Task: play all three F keys.",
    task: { type: "find", targets: ["F4", "F5"], label: "Play every F on the keyboard" },
  },
  {
    id: "p3", title: "Five-finger position",
    instruction: "Rest your right hand with thumb (finger 1) on C4 — one finger per white key: 1=C, 2=D, 3=E, 4=F, 5=G. Keep the hand quiet and curved; each finger strikes from its knuckle. Task: play C D E F G in order, one finger each.",
    task: { type: "sequence", notes: ["C4", "D4", "E4", "F4", "G4"], label: "C D E F G — one finger per key" },
  },
  {
    id: "p4", title: "Name that key",
    instruction: "Now prove the map is in your head. The screen will name a note — find and play it without counting up from C every time. Use the black-key landmarks. Wrong presses just cost points; keep going.",
    task: { type: "quiz", pool: ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"], rounds: 6, label: "Play the named note — 6 rounds" },
  },
  {
    id: "p5", title: "C major scale (up)",
    instruction: "The scale is the alphabet of melody. Right hand: 1-2-3 on C D E, then tuck the thumb UNDER to F (1), then 1-2-3-4-5 up to C5. The thumb-under is the one new mechanic — go slowly. Task: play the full ascending scale.",
    task: { type: "sequence", notes: ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"], label: "Ascending C major — thumb tucks under at F" },
  },
  {
    id: "p6", title: "Scale (down) & evenness",
    instruction: "Coming down reverses it: 5-4-3-2-1 then cross finger 3 OVER the thumb to E, then 2-1. Evenness beats speed — turn on the metronome at 70 and give every note one beat. Task: play the descending scale.",
    task: { type: "sequence", notes: ["C5", "B4", "A4", "G4", "F4", "E4", "D4", "C4"], label: "Descending C major — finger 3 crosses over" },
  },
  {
    id: "p7", title: "First melody: Twinkle",
    instruction: "Your first real tune. Notice the leap C→G (a perfect fifth — 5 white keys). Fingering: 1 1 5 5 6 6 5. Let the last G ring for two beats — long notes are where rushing hides. Task: play the phrase.",
    task: { type: "sequence", notes: ["C4", "C4", "G4", "G4", "A4", "A4", "G4"], label: "Twinkle phrase 1 — feel the C→G leap" },
  },
  {
    id: "p8", title: "Chord roots: C F G",
    instruction: "Three chords run most of popular music: C (I), F (IV), G (V). Today just the roots, one per bar with the metronome at 60 — this is the skeleton of accompaniment. Task: play C F G C.",
    task: { type: "sequence", notes: ["C4", "F4", "G4", "C4"], label: "I – IV – V – I roots" },
  },
  {
    id: "p9", title: "Build a triad",
    instruction: "A major triad = root + 4 semitones + 3 more. C major = C E G. Play it as a broken chord (arpeggio) with fingers 1-3-5, then hear how the three notes belong together. Task: arpeggiate C E G, then land back on C.",
    task: { type: "sequence", notes: ["C4", "E4", "G4", "C5"], label: "C major arpeggio: 1-3-5 up to C5" },
  },
  {
    id: "p10", title: "Graduation: Ode to Joy",
    instruction: "Everything combines. Start E with finger 3 so the whole phrase fits ONE hand position. Learn in 2-bar chunks: chunk until clean → chain → raise tempo. The final D holds two beats. Task: play the full opening — your first complete piece.",
    task: { type: "sequence", notes: ["E4", "E4", "F4", "G4", "G4", "F4", "E4", "D4", "C4", "C4", "D4", "E4", "E4", "D4", "D4"], label: "Ode to Joy — full opening phrase" },
  },
];

export type CalliPattern =
  | "downstrokes" | "underturns" | "overturns" | "ovals" | "compound"
  | "ascenders" | "descenders" | "word";

export type CalligraphyStep = {
  id: string;
  title: string;
  instruction: string;
  pattern: CalliPattern;
  word?: string;
  minStrokes: number;
};

export const CALLIGRAPHY_COURSE: CalligraphyStep[] = [
  {
    id: "c1", title: "Posture & the pen",
    instruction: "Both feet down, forearm resting, paper (screen) straight ahead. Tripod grip so light a friend could pull the pen out. We start with the backbone stroke: pull straight DOWN, slowly, from the top line to the baseline. Trace the ghost strokes — even spacing, even pressure.",
    pattern: "downstrokes", minStrokes: 4,
  },
  {
    id: "c2", title: "The underturn (u)",
    instruction: "Down, then curve right at the bottom — this shape builds u, i, t, j. Keep the curve narrow and consistent; the down part does the work, the turn is a release. Trace each ghost u slowly.",
    pattern: "underturns", minStrokes: 4,
  },
  {
    id: "c3", title: "The overturn (n)",
    instruction: "Up-curve then down — the arch that builds n, m, h, r. Start the arch from the baseline, round it at the top line, pull straight down. Watch that your arches stay the same width.",
    pattern: "overturns", minStrokes: 4,
  },
  {
    id: "c4", title: "The oval (o)",
    instruction: "The engine of a, c, d, e, g, o, q — fix this and six letters improve at once. One smooth ellipse, slightly slanted, drawn counter-clockwise from the top right. No corners, no wobble — slow is smooth.",
    pattern: "ovals", minStrokes: 4,
  },
  {
    id: "c5", title: "Compound curve",
    instruction: "Arch + underturn fused: the shape inside h, m, n. Flow from the overturn straight into the underturn without lifting — this is where rhythm is born. Keep the spacing musical: equal gaps.",
    pattern: "compound", minStrokes: 3,
  },
  {
    id: "c6", title: "Ascender loops (l, h, b)",
    instruction: "Loop up to the top line and pull straight down through the baseline region — the tall letters. The loop is narrow (half a letter wide), the downstroke is confident. Trace each ghost loop.",
    pattern: "ascenders", minStrokes: 4,
  },
  {
    id: "c7", title: "Descender loops (g, j, y)",
    instruction: "The mirror image: down through the baseline, loop below, return up. Keep descenders the same depth every time — inconsistent tails are the most common 'messy handwriting' cause.",
    pattern: "descenders", minStrokes: 4,
  },
  {
    id: "c8", title: "Oval family word",
    instruction: "Now assemble. The word 'cage' is almost entirely ovals plus one descender — everything you've drilled. Write it slowly over the ghost, then once more beside it from memory. Squint check: even slant, even height.",
    pattern: "word", word: "cage", minStrokes: 4,
  },
  {
    id: "c9", title: "Arch family word",
    instruction: "'minimum' — the classic drill word: pure arches and underturns in rhythm. This is where consistency shows: count the humps, keep them identical. If it looks like a fence with missing planks, slow down.",
    pattern: "word", word: "minimum", minStrokes: 5,
  },
  {
    id: "c10", title: "Spacing & joins",
    instruction: "'rhythm' mixes families and adds the spacing rule: equal visual AREA between letters, an 'o' width between words. Write the ghost, then write it again to its right — the gap between your two versions should fit an 'o'.",
    pattern: "word", word: "rhythm", minStrokes: 5,
  },
  {
    id: "c11", title: "Slant & style",
    instruction: "Pick a slant (~5–10°) and keep it religiously — consistency of slant reads as 'beautiful handwriting' more than any flourish. Write 'Grace' with every downstroke parallel to the slant guides.",
    pattern: "word", word: "Grace", minStrokes: 4,
  },
  {
    id: "c12", title: "Graduation line",
    instruction: "Your first full practice line in italic style: 'Grace under pressure'. Letter families, loops, spacing, slant — everything at once, slowly. Save the PNG (button below) and date it: this is your benchmark. Compare monthly.",
    pattern: "word", word: "Grace under pressure", minStrokes: 8,
  },
];
