import type { Lesson } from "@/lib/types";

export type PianoExercise = {
  id: string;
  title: string;
  notes: string[];
  bpm: number;
  description: string;
};

export const PIANO_EXERCISES: PianoExercise[] = [
  { id: "ex-scale-c", title: "C Major Scale", notes: ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"], bpm: 70, description: "Eight notes, no black keys — the alphabet of Western music. Play evenly, one note per beat." },
  { id: "ex-twinkle", title: "Twinkle, Twinkle (phrase 1)", notes: ["C4", "C4", "G4", "G4", "A4", "A4", "G4"], bpm: 80, description: "The classic first melody. Notice the leap C→G — a perfect fifth." },
  { id: "ex-ode", title: "Ode to Joy (opening)", notes: ["E4", "E4", "F4", "G4", "G4", "F4", "E4", "D4", "C4", "C4", "D4", "E4", "E4", "D4", "D4"], bpm: 90, description: "Beethoven's theme — mostly steps, one small pattern repeated. A milestone piece." },
  { id: "ex-chords", title: "Chord Roots: C – F – G", notes: ["C4", "F4", "G4", "C4"], bpm: 60, description: "The three pillars of countless songs (I–IV–V). Play each root, then try adding the chord shown in the lesson." },
  { id: "ex-five-finger", title: "Five-finger Pattern", notes: ["C4", "D4", "E4", "F4", "G4", "F4", "E4", "D4", "C4"], bpm: 75, description: "Up and back without moving your hand — one finger per key. The foundation of technique." },
];

export const CREATIVE_LESSONS: Lesson[] = [
  {
    id: "cal-tools",
    title: "Tools, Posture & Grip",
    level: "beginner",
    minutes: 11,
    xp: 30,
    widget: "calligraphy",
    summary: "The unglamorous 20% that produces 80% of beautiful handwriting: setup, posture, and a relaxed grip.",
    sections: [
      { h: "Setup", body: [
        "Any smooth pen works to start (a 0.7 gel pen or soft pencil); formal calligraphy later adds broad-edge or pointed nibs. Paper with guide lines matters more than the pen — ruled or grid paper trains consistency. Sit with both feet down, forearm resting on the table, paper angled ~30° for your writing hand.",
        "Grip: tripod (thumb + index pinching lightly, middle finger supporting), pressure so light a friend could pull the pen out. Death-grip produces shaky lines and fatigue; speed comes from relaxation. Move from the forearm and shoulder for long strokes, fingers only for small shapes.",
      ]},
      { h: "The practice loop", body: [
        "Ten focused minutes daily beats two hours weekly: warm up with strokes, drill one letter family, write one real word slowly, compare against the model, note ONE fix for tomorrow. The Calligraphy Desk tab gives you guide lines, a ghost model and a canvas — use it daily.",
      ]},
    ],
    keyPoints: ["Light tripod grip; forearm rests; paper angled.", "Guide lines train consistency better than any pen.", "Move from forearm for long strokes.", "10 minutes daily + one fix per session."],
    quiz: [
      { q: "The most common cause of shaky, tiring handwriting is…", options: ["Excessive grip pressure", "Cheap paper", "Wrong ink color", "Writing too slowly"], answer: 0, explain: "Tension kills flow — the pen should sit almost weightlessly in the tripod." },
      { q: "Long, sweeping strokes should come mainly from…", options: ["Forearm/shoulder movement", "Finger wiggling", "Wrist twisting only", "Moving the paper"], answer: 0, explain: "Big muscles draw smooth arcs; fingers handle small shapes." },
    ],
    assignment: "Do a 10-minute desk session: 2 minutes of warm-up strokes, then trace today's word slowly. Note one fix for tomorrow.",
  },
  {
    id: "cal-strokes",
    title: "The Eight Basic Strokes",
    level: "beginner",
    minutes: 12,
    xp: 30,
    widget: "calligraphy",
    summary: "Every letter is assembled from a small stroke alphabet. Master the parts and the wholes follow.",
    sections: [
      { h: "The stroke alphabet", body: [
        "The core set: downstroke (pull straight down — the backbone of letters), underturn (down, curve right at the bottom: u), overturn (up-curve then down: n), compound curve (n + u fused), oval (the o/c/e engine — draw it as one smooth ellipse, slightly slanted), ascender loop (l, h, b), descender loop (g, j, y), and the horizontal connective.",
        "Drill each stroke in rows of ten, slow and even, watching three things: consistent slant (pick ~5–10° and keep it), consistent height (respect the guide lines), and even spacing. Letters are strokes plus spacing — when handwriting looks 'off', it's almost always one of these three, not talent.",
      ]},
    ],
    keyPoints: ["Letters = a small alphabet of strokes.", "Ovals and downstrokes build most lowercase letters.", "Consistency of slant, height, spacing = 'good handwriting'.", "Rows of ten, slowly, with one focus per row."],
    quiz: [
      { q: "The letter 'u' is essentially…", options: ["An underturn (down, curve right)", "Two ovals", "A loop", "A horizontal"], answer: 0, explain: "Recognizing stroke composition turns 26 letters into ~8 practiced parts." },
      { q: "Handwriting looks inconsistent mostly because of…", options: ["Varying slant, height or spacing", "Bad pens", "Lack of talent", "Paper color"], answer: 0, explain: "The three consistency variables are trainable independently of 'artistry'." },
    ],
    assignment: "On the desk canvas: one row each of downstrokes, overturns, underturns and ovals. Then write 'minimum' — it's all strokes 2 and 3.",
  },
  {
    id: "cal-letterforms",
    title: "Letter Families & Spacing",
    level: "intermediate",
    minutes: 13,
    xp: 40,
    widget: "calligraphy",
    summary: "Train letters in families (ovals, arches, loops) and learn the spacing rule nobody teaches.",
    sections: [
      { h: "Families", body: [
        "Oval family: a, c, d, e, g, o, q — all share the ellipse engine; fix the oval and six letters improve together. Arch family: h, m, n, r — the overturn plus a downstroke. Loop family: b, f, h, k, l (upper), g, j, p, q, y (lower). Diagonal family: k, v, w, x, z. Practice one family per session; the transfer within families is dramatic.",
        "Spacing: the space between letters should look equal in AREA, not distance — 'i i' needs more gap than 'm m'. The classic test: an 'o' should fit between words. Rhythm check: write a line, squint at it; dark clumps or rivers of white reveal spacing errors instantly.",
      ]},
    ],
    keyPoints: ["Train families, not alphabetical order.", "One improved oval fixes six letters.", "Equal visual area between letters; an 'o' between words.", "Squint test reveals rhythm errors."],
    quiz: [
      { q: "Improving your 'o' directly improves…", options: ["a, c, d, e, g, q — the oval family", "Only 'o'", "k and x", "Nothing else"], answer: 0, explain: "Shared stroke engines mean family-wide transfer." },
      { q: "Word spacing rule of thumb:", options: ["An 'o' should fit between words", "Two fingers always", "No space", "Random gaps"], answer: 0, explain: "Proportional to your letter size — the 'o' test scales automatically." },
    ],
    assignment: "Pick your weakest family. Desk session: 3 rows of the family's core stroke, 2 rows of its letters, then today's word using them.",
  },
  {
    id: "cal-styles",
    title: "Calligraphy Styles: Italic & Beyond",
    level: "advanced",
    minutes: 14,
    xp: 55,
    widget: "calligraphy",
    summary: "A tour of the great hands — italic, copperplate, blackletter — and how to start the most practical one.",
    sections: [
      { h: "The map of hands", body: [
        "Italic (chancery): 15th-century Renaissance hand, slight slant, oval-based, written with a broad-edge nib — the most practical beautiful hand and the best first formal style. Copperplate: 18th-century pointed-pen script with thick-thin contrast from pressure — elegant, slower, needs a flexible nib. Blackletter: the dense medieval texture — angular, rhythmic, built from short vertical strokes. Modern brush lettering: the casual descendant, forgiving and expressive.",
        "Start italic: pen angle ~45°, slant ~5–10°, x-height 5 pen-widths. Its branching arches (n from the stem, not a separate stroke) give it speed. Copy a model alphabet letter-by-letter, then words, then a quoted line — the Library's public-domain quotes are perfect practice texts.",
      ]},
      { h: "Daily practice architecture", body: [
        "Warm-up strokes (2 min) → one letter or join (4 min) → one word (2 min) → one line of real text (4 min) → compare & note one fix (1 min). Keep every sheet dated; monthly flip-throughs are the most motivating progress chart in existence.",
      ]},
    ],
    keyPoints: ["Italic first: practical, oval-based, broad-edge.", "Copperplate = pressure contrast; blackletter = vertical rhythm.", "x-height measured in pen-widths keeps proportion.", "Date every sheet; review monthly."],
    quiz: [
      { q: "The best first formal calligraphy hand is usually…", options: ["Italic — practical and structurally forgiving", "Copperplate — pressure control is advanced", "Blackletter — dense texture", "Any gothic style"], answer: 0, explain: "Italic's oval base transfers from ordinary handwriting and needs modest tools." },
      { q: "Thick-thin contrast in copperplate comes from…", options: ["Nib flex under pressure on downstrokes", "Two pens", "Ink type", "Paper texture"], answer: 0, explain: "Pointed nibs spread on pressured downstrokes — the defining mechanism." },
    ],
    assignment: "Write one public-domain quote line in your best italic on the desk (ghost mode on). Save it as your week's benchmark.",
  },
  {
    id: "piano-geography",
    title: "Keyboard Geography & Posture",
    level: "beginner",
    minutes: 12,
    xp: 30,
    widget: "piano",
    summary: "Find any note in two seconds using the black-key landmarks, and set up hands that won't fight you.",
    sections: [
      { h: "The landmark system", body: [
        "Black keys come in groups of 2 and 3 — the map of the whole keyboard. C sits immediately LEFT of the 2-black group; F sits left of the 3-black group. From C, the white keys run C D E F G A B, then repeat. Middle C (C4) is near the keyboard's center. Every octave repeats the pattern — learn one octave, you've learned all.",
        "Posture: bench height so forearms are level with the keys, feet grounded, sit on the front half. Hand shape: hold an imaginary tennis ball — curved fingers, relaxed wrist level with the knuckles, thumb playing on its side tip. Finger numbers: thumb 1 → pinky 5; five-finger position puts one finger per white key.",
      ]},
    ],
    keyPoints: ["2-black group → C to its left; 3-black group → F.", "C D E F G A B repeats every octave.", "Curved fingers, level wrist, thumb on its tip.", "Fingers numbered 1 (thumb) to 5 (pinky)."],
    quiz: [
      { q: "How do you find C instantly?", options: ["White key just left of the two-black-key group", "The middle key always", "Right of the three-black group", "It's black"], answer: 0, explain: "The 2-black landmark anchors C in every octave." },
      { q: "Correct hand shape resembles…", options: ["Holding a small ball — curved, relaxed", "Flat stiff fingers", "A fist", "Pointing index only"], answer: 0, explain: "Curvature gives each finger an independent, controlled strike." },
    ],
    assignment: "On the Piano Studio keyboard: find and play every C, then every F, across both octaves. Then play the five-finger pattern exercise.",
  },
  {
    id: "piano-notes-rhythm",
    title: "Notes, Beats & Rhythm",
    level: "beginner",
    minutes: 13,
    xp: 30,
    widget: "piano",
    summary: "Pitch is which key; rhythm is when and how long. Learn the note-value tree and practice with a pulse.",
    sections: [
      { h: "The value tree", body: [
        "A whole note lasts 4 beats, half 2, quarter 1, eighth ½, sixteenth ¼ — each level halves. In 4/4 time a bar holds four quarter beats: count '1 2 3 4' steadily; that count IS the music's skeleton. Beginners rush long notes and drag easy ones — the metronome (toggle it in the Studio) is the honest friend who fixes both.",
        "Practice rhythm away from keys first: clap a pattern (quarter quarter half | four quarters) against the metronome, then play it on one key, then on the scale. Separating rhythm from pitch halves the difficulty of every new piece — professionals rehearse this way constantly.",
      ]},
    ],
    keyPoints: ["Whole 4 → half 2 → quarter 1 → eighth ½.", "4/4 = four steady quarter beats per bar.", "Metronome on; long notes are where rushing hides.", "Clap rhythm first, then add pitch."],
    quiz: [
      { q: "How many eighth notes fill a 4/4 bar?", options: ["8", "4", "2", "16"], answer: 0, explain: "4 beats ÷ ½ beat = 8 eighths." },
      { q: "The most efficient way to learn a tricky passage:", options: ["Clap/say the rhythm alone, then add notes", "Full speed immediately", "Skip the hard bar", "Only listen to it"], answer: 0, explain: "Isolating dimensions (rhythm vs pitch) is the standard rehearsal technique." },
    ],
    assignment: "Metronome at 70: play the C scale as quarters, then as halves (2 beats per note), then mixed. Log where you rushed.",
  },
  {
    id: "piano-scales",
    title: "Scales & the Major Pattern",
    level: "intermediate",
    minutes: 14,
    xp: 40,
    widget: "piano",
    summary: "One interval pattern generates every major scale — and unlocks keys, melodies and improvisation.",
    sections: [
      { h: "W-W-H-W-W-W-H", body: [
        "Every major scale follows whole-whole-half-whole-whole-whole-half steps (W = 2 keys including blacks, H = 1). From C it's all white keys; from G you need F#; from F you need Bb — the pattern, not memorization, tells you. Scales are melody vocabulary: most tunes are scale fragments with rhythm attached.",
        "Technique: the thumb-under move. C scale right hand: fingers 1-2-3 (C D E), thumb tucks under to F (1), then 1-2-3-4-5 (F G A B C). Slow and even beats fast and lumpy — the metronome at 60–70 with one note per beat, both directions. Add G major (one sharp) next; the pattern stays identical.",
      ]},
    ],
    keyPoints: ["Major = W W H W W W H from any start.", "C: all white; G: F#; F: Bb — pattern-derived.", "Thumb-under at the 3→1 crossing.", "Evenness before speed, always."],
    quiz: [
      { q: "The major scale interval pattern is…", options: ["W W H W W W H", "All whole steps", "H H W H H W H", "Random"], answer: 0, explain: "This one pattern generates all twelve major scales." },
      { q: "G major contains which black key?", options: ["F#", "Bb", "C#", "None"], answer: 0, explain: "Apply W-W-H-W-W-W-H from G: the 7th step must be F# to keep the half-step to G." },
    ],
    assignment: "Play the C scale exercise at 70bpm both directions, twice cleanly. Then derive G major on paper and find its F# on the keyboard.",
  },
  {
    id: "piano-chords",
    title: "Chords: Playing Three Notes at Once",
    level: "intermediate",
    minutes: 14,
    xp: 40,
    widget: "piano",
    summary: "Major and minor triads, the I–IV–V engine of popular music, and your first accompaniment.",
    sections: [
      { h: "Triads", body: [
        "A major triad = root + 4 semitones + 3 more (C–E–G). Minor lowers the middle note one semitone (C–Eb–G) — same shape, different mood. In C major the three primary chords are C (I), F (IV), G (V): thousands of songs are just these three in different orders. Left hand plays the chord, right hand plays the melody — that's accompaniment.",
        "Practice the chord-root exercise, then hold each full triad: C(C4 E4 G4), F(F4 A4 C5), G(G4 B4 D5). Change chords on beat 1 with the metronome at 60: C | F | G | C. Smooth changes come from minimal finger travel — keep common tones, move others by step.",
      ]},
    ],
    keyPoints: ["Major triad: root +4 +3 semitones; minor flattens the middle.", "I–IV–V (C F G in C) powers most popular music.", "Left hand chords, right hand melody.", "Minimize motion between chord shapes."],
    quiz: [
      { q: "C major triad notes:", options: ["C E G", "C D E", "C F G", "C Eb G"], answer: 0, explain: "Root, major third (4 semitones), fifth (3 more)." },
      { q: "Turning C major into C minor requires…", options: ["Lowering E to Eb", "Raising G", "Adding D", "Removing C"], answer: 0, explain: "The third defines the mood — flatten it for minor." },
    ],
    assignment: "Metronome 60: play C–F–G–C triads, one bar each, four clean cycles. Then play Twinkle's melody over a held C chord.",
  },
  {
    id: "piano-melody",
    title: "Your First Piece: Ode to Joy",
    level: "advanced",
    minutes: 15,
    xp: 55,
    widget: "piano",
    summary: "Assemble everything — geography, rhythm, scale, fingering — into a real performance milestone.",
    sections: [
      { h: "Assembly method", body: [
        "The opening: E E F G | G F E D | C C D E | E. D D(held). Fingering: start E with finger 3, so the whole phrase fits one hand position — no shifts needed. Learn in 2-bar chunks: chunk until clean at 60, chain chunks, then raise tempo ~5bpm per clean full run. This chunk-chain-tempo loop is how every piece is learned, from Twinkle to Chopin.",
        "Performance layer: shape the phrase — slightly stronger first beat, gentle lift at the phrase end, steady pulse underneath. Record yourself on your phone; the recording hears what your playing brain can't. The Studio's practice mode checks your note sequence; your ear checks the music.",
      ]},
    ],
    keyPoints: ["One hand position covers the whole phrase (start finger 3).", "Chunk → chain → tempo: the universal learning loop.", "+5bpm only after a clean full run.", "Record to hear what playing-brain misses."],
    quiz: [
      { q: "The universal piece-learning loop is…", options: ["Chunk until clean → chain chunks → raise tempo gradually", "Full speed from the start", "Random bars", "Memorize by listening only"], answer: 0, explain: "Isolated clean chunks assemble into fluent wholes — at any level." },
      { q: "Why start Ode to Joy's E with finger 3?", options: ["It keeps the whole phrase in one hand position", "Tradition only", "3 is strongest", "It doesn't matter"], answer: 0, explain: "Fingering is planning: the right start removes all shifts." },
    ],
    assignment: "Pass the Ode to Joy practice sequence in the Studio at least once. Then record yourself playing it and note one musical fix.",
  },
];

export const CALLIGRAPHY_WORDS = [
  "Discipline", "Focus", "Balance", "Clarity", "Patience", "Courage",
  "Precision", "Stillness", "Mastery", "Resolve", "Grace", "Insight",
];
