import type { Lesson, Level } from "@/lib/types";

/* ---------------- PHYSICAL FITNESS ---------------- */

export type Exercise = {
  id: string;
  name: string;
  kind: "strength" | "mobility" | "endurance" | "balance" | "posture";
  sets: Record<Level, string>;
  cue: string;
  safe: string;
};

export const EXERCISES: Exercise[] = [
  { id: "squat", name: "Bodyweight Squat", kind: "strength", sets: { beginner: "2 × 8", intermediate: "3 × 12", advanced: "4 × 15 (tempo 3-1-1)" }, cue: "Chest tall, knees track over toes, sit back to a comfortable depth.", safe: "Stay in a pain-free range; hold a doorframe for support if needed." },
  { id: "pushup", name: "Push-up (scale to incline)", kind: "strength", sets: { beginner: "2 × 5 (wall/knees)", intermediate: "3 × 10", advanced: "4 × 15 (slow lower)" }, cue: "Straight line ear–hip–ankle; elbows ~45° from torso.", safe: "Regress to an incline before form breaks — reps earned, not forced." },
  { id: "lunge", name: "Reverse Lunge", kind: "strength", sets: { beginner: "2 × 5/leg", intermediate: "3 × 8/leg", advanced: "3 × 12/leg" }, cue: "Step back, drop the back knee toward the floor, drive through the front heel.", safe: "Use a wall for balance; small range first." },
  { id: "plank", name: "Forearm Plank", kind: "strength", sets: { beginner: "2 × 15s", intermediate: "3 × 30s", advanced: "3 × 60s" }, cue: "Squeeze glutes, ribs down, breathe — a plank is a moving meditation.", safe: "Stop when the lower back sags; quality seconds only." },
  { id: "glutebridge", name: "Glute Bridge", kind: "strength", sets: { beginner: "2 × 10", intermediate: "3 × 15", advanced: "3 × 12 single-leg" }, cue: "Drive heels, lift hips to a straight line, pause 2s at the top.", safe: "No lower-back arch — the glutes do the work." },
  { id: "rows", name: "Doorframe / Towel Row", kind: "strength", sets: { beginner: "2 × 8", intermediate: "3 × 12", advanced: "3 × 15 slow" }, cue: "Pull shoulder blades together; control the return.", safe: "Test the anchor before loading it." },
  { id: "catcow", name: "Cat–Cow", kind: "mobility", sets: { beginner: "8 slow cycles", intermediate: "10 cycles", advanced: "12 cycles + pause" }, cue: "Move one vertebra at a time; breathe with the motion.", safe: "Small, smooth arcs — never force end range." },
  { id: "hipflexor", name: "Half-kneeling Hip Flexor Stretch", kind: "mobility", sets: { beginner: "20s/side", intermediate: "30s/side", advanced: "40s/side + reach" }, cue: "Tuck the pelvis first, then shift forward slightly.", safe: "Pad the knee; sensation of stretch, never pain." },
  { id: "shoulder", name: "Shoulder Circles + Wall Slides", kind: "mobility", sets: { beginner: "8 each", intermediate: "10 each", advanced: "12 each slow" }, cue: "Ribs down; arms glide the wall without arching.", safe: "Only as high as control allows." },
  { id: "ankle", name: "Ankle Rocks", kind: "mobility", sets: { beginner: "8/side", intermediate: "10/side", advanced: "12/side" }, cue: "Knee travels over toes, heel stays down.", safe: "Hold support; gentle range." },
  { id: "march", name: "Brisk March / Jog in Place", kind: "endurance", sets: { beginner: "2 × 60s", intermediate: "3 × 90s", advanced: "4 × 2min" }, cue: "Tall posture, rhythmic arms, land softly.", safe: "Conversational pace; build duration before intensity." },
  { id: "stepups", name: "Step-ups (low step)", kind: "endurance", sets: { beginner: "2 × 8/leg", intermediate: "3 × 12/leg", advanced: "3 × 15/leg" }, cue: "Full foot on the step, stand tall, lower with control.", safe: "Knee-height or lower; use a rail." },
  { id: "jumpingjacks", name: "Jumping Jacks (or step-jacks)", kind: "endurance", sets: { beginner: "2 × 20s", intermediate: "3 × 40s", advanced: "4 × 60s" }, cue: "Soft knees, quiet landings.", safe: "Step-jacks remove impact entirely." },
  { id: "singleleg", name: "Single-leg Stand", kind: "balance", sets: { beginner: "15s/side near wall", intermediate: "30s/side", advanced: "30s/side eyes closed (safe space)" }, cue: "Fix your gaze on one point; foot grips lightly.", safe: "Always near support; eyes-closed only with a wall beside you." },
  { id: "tandem", name: "Tandem Walk (heel-to-toe)", kind: "balance", sets: { beginner: "2 × 8 steps", intermediate: "3 × 12 steps", advanced: "3 × 12 backwards" }, cue: "Arms out, slow and deliberate.", safe: "Walk beside a wall or counter." },
  { id: "wallangels", name: "Wall Angels", kind: "posture", sets: { beginner: "2 × 6", intermediate: "3 × 8", advanced: "3 × 10 slow" }, cue: "Back of head, ribs, arms stay near the wall.", safe: "Range limited by contact — don't force." },
  { id: "chin", name: "Chin Tucks", kind: "posture", sets: { beginner: "2 × 8", intermediate: "3 × 10", advanced: "3 × 12 with 3s hold" }, cue: "Glide the head straight back — 'make a double chin'.", safe: "Gentle; no tilting." },
];

export const FITNESS_LESSONS: Lesson[] = [
  {
    id: "fit-foundations",
    title: "Training Fundamentals & Safety",
    level: "beginner",
    minutes: 12,
    xp: 30,
    summary: "Progressive overload, recovery, and the rules that keep training sustainable for decades.",
    sections: [
      { h: "The three laws", body: [
        "One: progressive overload — the body adapts to demand slightly above current capacity, then needs recovery to build. Add a little (a rep, a set, five seconds) when the current dose feels controlled, not when it feels easy or heroic. Two: specificity — you get better at what you actually do; a balanced week touches strength, mobility, endurance, balance and posture. Three: recovery — adaptation happens between sessions, powered by sleep and adequate food. Training without recovery is damage without repair.",
        "Warm up 3–5 minutes (gentle pulse-raiser + joint circles), never train through sharp pain, and stop any exercise when form degrades. Discomfort that fades as you warm up is usually stiffness; sharp, sudden or joint-centered pain is a stop sign. This platform gives general education — for medical conditions, injuries or pregnancy, get individual clearance from a qualified professional.",
      ]},
      { h: "Effort dial", body: [
        "Use RPE (rate of perceived exertion, 1–10). Beginners live at 5–6 ('could do several more reps'), intermediates at 6–8, and only advanced trainees occasionally touch 9. Finishing a session feeling you could do a little more is not failure — it is how consistency is bought. The best program is the one you still do in a year.",
      ]},
    ],
    keyPoints: ["Overload a little, recover a lot.", "Balanced week: strength, mobility, endurance, balance, posture.", "Sharp pain = stop; form failure = set over.", "RPE 5–8 for almost all training; consistency beats intensity."],
    quiz: [
      { q: "Adaptation (getting fitter) happens mainly…", options: ["During recovery between sessions", "During the hardest set", "Only in the gym", "While stretching"], answer: 0, explain: "Training is the stimulus; sleep, food and rest build the adaptation." },
      { q: "A sharp pain in the knee mid-squat means…", options: ["Stop that movement and reassess range/load", "Push through it", "Add weight", "Ignore it if it's brief"], answer: 0, explain: "Sharp or joint pain is a stop sign — regress or substitute, never force." },
    ],
    assignment: "Complete today's generated routine at RPE 5–6 and log it. Note one exercise to progress slightly next week.",
  },
  {
    id: "fit-strength",
    title: "Strength Development",
    level: "intermediate",
    minutes: 14,
    xp: 40,
    summary: "The five movement patterns, tempo work, and honest progression without a gym.",
    sections: [
      { h: "Five patterns", body: [
        "All strength training organizes into patterns: squat, hinge, push, pull, carry/core. A balanced bodyweight week: squats and lunges (squat), glute bridges (hinge), push-ups (push), rows (pull), planks (core). When a pattern gets easy, change leverage (incline → floor → decline push-ups) before adding endless reps — leverage is the bodyweight answer to adding plates.",
        "Tempo is free intensity: a 3-second lowering phase triples time-under-tension and builds control. '3-1-1' means 3s down, 1s pause, 1s up. Most intermediates progress for months on tempo alone.",
      ]},
      { h: "Progression rules", body: [
        "Double progression: pick a rep range (say 8–12). When all sets hit 12 with clean form and RPE ≤ 8, move to the harder variation and drop back to 8. Log every session — memory lies about what you did last week. Rest 60–90s between strength sets; rushing rests turns strength work into sloppy cardio.",
      ]},
    ],
    keyPoints: ["Train patterns: squat, hinge, push, pull, core.", "Leverage and tempo before endless reps.", "Double progression: reps first, then harder variation.", "Log sessions; rest 60–90s."],
    quiz: [
      { q: "Push-ups at 3×12 feel controlled. Best next step?", options: ["A harder leverage (feet elevated / slower tempo), back to ~8 reps", "50 fast reps", "Skip pushing", "Only add sets forever"], answer: 0, explain: "Double progression: increase difficulty, reset reps, climb again." },
      { q: "Which set covers the 'pull' pattern?", options: ["Rows", "Squats", "Planks", "Bridges"], answer: 0, explain: "Rows pull; balancing push and pull protects shoulders and posture." },
    ],
    assignment: "Do one push, one pull and one core exercise with 3-1-1 tempo. Log sets, reps and RPE.",
  },
  {
    id: "fit-mobility",
    title: "Mobility, Flexibility & Posture",
    level: "beginner",
    minutes: 12,
    xp: 30,
    summary: "Flexibility is passive range; mobility is range you control. Build both, and fix the desk-body.",
    sections: [
      { h: "Range you own", body: [
        "Stretching lengthens tolerance; controlled movement through range builds usable mobility. The recipe: after warming up, take each joint through its comfortable range daily (ankle rocks, cat–cow, shoulder slides), then hold gentle stretches 20–40s without bouncing. Strength through long ranges — deep controlled squats, slow lunges — cements the gains.",
        "Posture is not a position to hold but a capacity: the ability to move in and out of positions easily. The desk pattern (forward head, rounded shoulders, tight hip flexors) responds to chin tucks, wall angels and half-kneeling hip stretches — plus standing up every 30–45 minutes, which beats any single 'perfect posture'.",
      ]},
    ],
    keyPoints: ["Mobility = controlled range; flexibility = passive range.", "Daily gentle joint circles + 20–40s stretches after warm-up.", "Posture is capacity, not a frozen position.", "Move every 30–45 minutes — the best posture is the next one."],
    quiz: [
      { q: "The best anti-desk trio is…", options: ["Chin tucks, wall angels, hip-flexor stretch + frequent standing", "More sitting, straighter", "Only stretching the neck", "Heavier weights"], answer: 0, explain: "Counter the specific pattern, and interrupt the static load often." },
      { q: "Mobility differs from flexibility because it includes…", options: ["Strength/control through the range", "Passive length only", "Bouncing", "Pain tolerance"], answer: 0, explain: "Usable range is range you can control, not just reach." },
    ],
    assignment: "Perform the 6-minute mobility circuit (cat–cow, ankle rocks, shoulder slides, hip stretch, chin tucks, wall angels) and log it.",
  },
  {
    id: "fit-endurance",
    title: "Endurance & Athletic Base",
    level: "intermediate",
    minutes: 12,
    xp: 40,
    summary: "Build the engine: conversational base work, intervals when ready, and the 10% rule.",
    sections: [
      { h: "Base before burn", body: [
        "Aerobic base — work at a pace where you can speak in sentences — builds the heart's stroke volume and muscular endurance with minimal recovery cost. Beginners: 10–20 minutes of brisk movement most days. The talk test is your intensity gauge; if you can't talk, slow down. Base feels 'too easy' and works anyway.",
        "When a 20-minute base is comfortable, add one interval day weekly: e.g., 6 × (30s brisk / 90s easy). Increase weekly volume by roughly 10% at most — connective tissue adapts slower than enthusiasm, and overuse injury is patience debt collected with interest.",
      ]},
    ],
    keyPoints: ["Conversational pace builds the base cheaply.", "One interval day per week once base is comfortable.", "≤10% weekly volume increase.", "Talk test beats ego."],
    quiz: [
      { q: "The talk test says base pace is…", options: ["A pace where you can speak in full sentences", "Maximum sprint", "Breathless", "Heart-rate 190"], answer: 0, explain: "Conversational effort ≈ aerobic base zone for most people." },
      { q: "Why cap weekly increases near 10%?", options: ["Tendons/joints adapt slower than muscles and motivation", "Ten is round", "Cardio caps out", "It's a law"], answer: 0, explain: "Overuse injuries come from load outrunning tissue adaptation." },
    ],
    assignment: "Do 15 minutes of conversational-pace movement (march, walk, cycle) and note your ability to talk throughout.",
  },
  {
    id: "ma-fundamentals",
    title: "Martial Arts Fundamentals (Safe Basics)",
    level: "beginner",
    minutes: 14,
    xp: 30,
    supervision: true,
    summary: "Kung fu stances, footwork and balance as solo movement education — partner and striking work belongs under a qualified instructor.",
    sections: [
      { h: "What you can train safely alone", body: [
        "Traditional kung fu basics are balance, structure and coordination drills — excellent movement education. Horse stance (mabu): feet wider than shoulders, toes forward, sit as if on a high stool, spine tall — hold 15–30s, breathe. Bow stance (gongbu): front knee bent over the ankle, back leg straight, weight ~60/40. These build leg endurance and body awareness with essentially zero risk when done gently.",
        "Footwork: advance/retreat steps keeping stance width, never crossing feet; pivot on the balls of the feet. Slow, controlled 'form walking' — linking stance transitions smoothly — is meditation in motion and the heart of beginner training in many traditional schools.",
      ]},
      { h: "The supervision line", body: [
        "Striking power, throws, joint locks, sparring, breaking techniques and any partner drills require a qualified instructor, proper space and progressive supervision — they are explicitly NOT part of solo practice here. Self-defence is primarily awareness, distance, de-escalation and escape; physical technique is the last layer and must be trained live with professionals to be real. This academy teaches the movement foundation and the safety culture, not fighting.",
      ]},
    ],
    keyPoints: ["Solo-safe: stances, footwork, slow form walking, balance.", "Horse stance 15–30s, tall spine, gentle depth.", "Never cross feet in stepping; pivot on balls of feet.", "Striking/partner/advanced work = qualified instructor required."],
    quiz: [
      { q: "Which is appropriate for solo practice here?", options: ["Horse stance and footwork drills", "Full-contact sparring", "Joint locks on a friend", "Board breaking"], answer: 0, explain: "Stances and footwork are safe movement education; contact work needs professional supervision." },
      { q: "The first layer of real self-defence is…", options: ["Awareness, distance and de-escalation", "A secret technique", "Winning fights", "Strength alone"], answer: 0, explain: "Avoidance and escape dominate outcomes; physical skill is the last resort layer." },
    ],
    assignment: "Practice 3 × 20s horse stance and 10 slow advance/retreat steps per side. Log balance quality 1–10.",
  },
  {
    id: "ma-selfdefence",
    title: "Self-Defence Awareness & De-escalation",
    level: "intermediate",
    minutes: 14,
    xp: 40,
    supervision: true,
    summary: "The lawful, evidence-aligned core: awareness habits, verbal boundaries, distance management, escape priority.",
    sections: [
      { h: "Awareness habits", body: [
        "Situational awareness is relaxed attention, not paranoia: note exits when entering a space, keep your head up near transitions (parking lots, doorways, stations), and trust early discomfort — intuition is pattern recognition arriving before words. Predatory approaches often test boundaries first (ignoring a small 'no', closing distance after a step back). Respond to the test: firm voice, clear boundary, move toward people and light.",
        "Distance is time: keep more than arm's reach from an unknown person's hands, angle your body, keep hands free (bags on one shoulder). If someone's behavior escalates, leave early — 'leaving while leaving is easy' is the entire strategy. No possession is worth an injury.",
      ]},
      { h: "Verbal de-escalation & the law", body: [
        "Voice: calm, low, slow, short sentences. Give face-saving exits ('no problem, I'm just leaving'), avoid insults, challenges and staring contests. A loud clear 'BACK OFF' both sets a boundary and recruits witnesses. Legally, self-defence is generally limited to reasonable, necessary force to stop an imminent threat — escape is always the cleanest outcome; laws vary by country, so know yours. Any hands-on technique practice belongs in a licensed self-defence class with trained instructors and safety protocols.",
      ]},
    ],
    keyPoints: ["Relaxed awareness: exits, transitions, early discomfort trusted.", "Boundary tests get responses: voice, distance, movement toward safety.", "Calm short sentences + face-saving exits de-escalate.", "Escape first; force only reasonable/necessary; train hands-on only with professionals."],
    quiz: [
      { q: "A stranger keeps closing distance after you stepped back. Best response?", options: ["Firm boundary + move toward people/exits now", "Wait to see intent", "Match their stance", "Argue"], answer: 0, explain: "Boundary testing is information — act on the pattern early while escape is easy." },
      { q: "De-escalating voice is…", options: ["Calm, low, slow, short sentences with an exit offer", "Loud insults", "Silence and staring", "Rapid pleading"], answer: 0, explain: "Regulated tone lowers arousal; face-saving exits end most encounters." },
    ],
    assignment: "On your next outing, practice the exits habit and the transitions head-up habit. Rehearse 'BACK OFF' and one face-saving exit line aloud at home.",
  },
];

/* ---------------- SPORTS ---------------- */

export const SPORTS_LESSONS: Lesson[] = [
  {
    id: "spo-athletic",
    title: "Athletic Development Basics",
    level: "beginner",
    minutes: 12,
    xp: 30,
    summary: "The athletic pyramid: movement quality → strength → speed → skill. Climb it in order.",
    sections: [
      { h: "The pyramid", body: [
        "Athleticism is built in layers: first move well (mobility, balance, clean basic patterns), then get strong, then get fast, then get sport-skilled. Skipping layers is how talented beginners get injured and stuck. A weekly athletic base: 2 strength sessions, 2 movement/skill sessions, 1 speed/agility session, daily light movement.",
        "Speed and agility respond to short, high-quality bursts with full rest — 5–10 second efforts, 60–90s recovery, total quality volume small. Tired speed work trains slowness. Quality first, always.",
      ]},
    ],
    keyPoints: ["Movement → strength → speed → skill, in order.", "Speed work: short bursts, full rest, small volume.", "Fatigued speed practice trains slowness.", "2 strength + 2 skill + 1 speed day is a solid base week."],
    quiz: [
      { q: "Best structure for speed training?", options: ["Short maximal-quality bursts with full recovery", "Long exhausting sprints daily", "Speed while tired builds toughness", "Only endurance"], answer: 0, explain: "Speed adapts to quality; fatigue changes the stimulus to conditioning." },
      { q: "The base of the athletic pyramid is…", options: ["Movement quality", "Max sprints", "Sport tricks", "Heavy singles"], answer: 0, explain: "Clean movement makes strength and speed safe and transferable." },
    ],
    assignment: "Do 6 × 10s fast feet in place with 60s rests, plus 2 × 20s single-leg balance per side. Log quality 1–10.",
  },
  {
    id: "spo-agility",
    title: "Agility, Coordination & Footwork",
    level: "intermediate",
    minutes: 13,
    xp: 40,
    summary: "Ladder-style patterns without a ladder: the coordination drills behind every sport's footwork.",
    sections: [
      { h: "Patterns that transfer", body: [
        "Agility is decelerate–replant–reaccelerate. Drill it with imaginary lines: lateral shuffle touches (5 each way), forward-backward line hops (2 × 15s), and the 4-corner drill — sprint 3 steps to a corner, brake, backpedal to center, next corner. Braking quality is the hidden skill: knees soft, hips back, chest over knees, silent feet.",
        "Coordination builders: opposite arm-leg marches, cross-crawls, ball tosses against a wall with alternating hands, and juggling practice (even 2-ball exchanges train tracking and rhythm). Ten minutes daily compounds into visible court/field awareness within weeks.",
      ]},
    ],
    keyPoints: ["Agility = brake + replant + accelerate; train the brake.", "Silent feet, soft knees, hips back when cutting.", "Daily 10-min coordination snacks compound fast.", "Quality reps at fresh speed."],
    quiz: [
      { q: "The most underrated part of agility is…", options: ["Deceleration (braking) mechanics", "Top speed only", "Shoe brand", "Stretching mid-sprint"], answer: 0, explain: "You can only change direction as well as you can absorb force." },
      { q: "A good braking posture is…", options: ["Soft knees, hips back, chest over knees", "Locked knees, upright", "Heels-first stiff landing", "Eyes down"], answer: 0, explain: "Load through the hips and quads, quietly — protects knees and enables reacceleration." },
    ],
    assignment: "Run the 4-corner drill 4 rounds (30s work / 60s rest) and 2 minutes of wall-toss coordination. Log best round quality.",
  },
  {
    id: "spo-reaction",
    title: "Reaction Time & Anticipation",
    level: "beginner",
    minutes: 11,
    xp: 30,
    summary: "Raw reaction is trainable at the margins — anticipation is trainable enormously. Learn both.",
    sections: [
      { h: "Two different skills", body: [
        "Simple reaction (one signal, one response) improves modestly with practice, sleep and warm-up — typical visual reaction is 200–300ms. Choice reaction (several signals/responses) improves more. But experts' real edge is anticipation: reading early cues (hip angle, shoulder turn, ball toss) so they 'react' before the obvious event. Pattern exposure — watching and predicting thousands of repetitions — builds it.",
        "Train simple reaction in the Reaction Lab (measure, don't guess). Train anticipation by predicting: pause sports footage and call the next move; watch a passer's hips, not the ball. Prediction with feedback is the fastest anticipation builder known.",
      ]},
    ],
    keyPoints: ["Simple reaction ~200–300ms; margins trainable.", "Anticipation (cue reading) is the expert's real advantage.", "Sleep and warm-up measurably affect reaction.", "Predict-and-check on footage builds anticipation."],
    quiz: [
      { q: "Elite players seem 'faster' mainly because they…", options: ["Anticipate from early cues", "Have 100ms reflexes", "Guess randomly", "Are younger"], answer: 0, explain: "Cue-reading lets them start before the obvious event — trainable through prediction practice." },
      { q: "A honest way to track reaction is…", options: ["Repeated timed trials, averaged, same conditions", "One lucky attempt", "Feelings", "Comparing to pros"], answer: 0, explain: "Averages across trials under consistent conditions — exactly what the Reaction Lab logs." },
    ],
    assignment: "Complete 2 Reaction Lab sessions (5 attempts each) at different times of day. Compare averages and note the sleep/caffeine context.",
  },
  {
    id: "spo-focus",
    title: "Concentration Under Pressure",
    level: "intermediate",
    minutes: 12,
    xp: 40,
    summary: "Attention routines, cue words and the reset breath — the mental skills coaches actually teach.",
    sections: [
      { h: "Routines and cues", body: [
        "Pre-performance routines (a fixed 5–10s sequence before a serve, shot or lift) anchor attention to the controllable: bounce, breathe, cue word, go. The routine's job is occupying the channel that anxiety would otherwise fill. One cue word per skill ('smooth', 'explode', 'tall') directs attention to a process, not an outcome — 'don't miss' aims the mind at missing.",
        "Between efforts, use a physical reset: one long exhale (out longer than in), release shoulder tension, eyes to a neutral point. Mistakes get a 3-second rule — acknowledge, extract one lesson, next job. Pressure narrows attention; routines and exhales widen it back to useful.",
      ]},
    ],
    keyPoints: ["Fixed pre-performance routine occupies the anxiety channel.", "Process cue words, never outcome negations.", "Long exhale + shoulder release = physical reset.", "3-second mistake rule: acknowledge, learn, next job."],
    quiz: [
      { q: "Which cue word is well-designed?", options: ["'Smooth' (process)", "'Don't choke'", "'Win'", "'Everyone is watching'"], answer: 0, explain: "Process cues direct action; negations and outcomes aim attention at threat." },
      { q: "A pre-performance routine primarily…", options: ["Anchors attention to controllables", "Looks professional", "Delays the game", "Superstition"], answer: 0, explain: "It occupies working memory so anxiety can't take the channel." },
    ],
    assignment: "Design a 3-step routine + one cue word for a skill you practice. Use it on every rep of today's drill and log focus 1–10.",
  },
  {
    id: "spo-tracking",
    title: "Performance Tracking & Progressive Challenges",
    level: "advanced",
    minutes: 12,
    xp: 55,
    summary: "Measure what matters, trend it honestly, and let data set your next challenge.",
    sections: [
      { h: "The dashboard mindset", body: [
        "Pick one metric per quality: reaction average (ms), plank seconds, 4-corner rounds quality, sprint feel/RPE. Measure under similar conditions (time of day, warm-up), log every attempt, and read weekly averages — single sessions are noise. This platform logs your Reaction Lab results automatically; compare weekly means, not bests.",
        "Progressive challenges: when a weekly average beats your prior best week, raise the standard one notch (target ms −10, plank +10s). Plateaus of 2–3 weeks are normal — change the stimulus (rest more, vary the drill) before adding volume. Data serves the training, not the reverse.",
      ]},
    ],
    keyPoints: ["One metric per quality; consistent conditions.", "Weekly averages over single sessions.", "Raise standards one notch per beaten week.", "Plateau 2–3 weeks → change stimulus, not just volume."],
    quiz: [
      { q: "The honest unit of progress is…", options: ["Weekly averages under consistent conditions", "Your single best ever", "How it felt once", "Someone else's numbers"], answer: 0, explain: "Averages filter noise; consistency makes comparisons meaningful." },
      { q: "A 3-week plateau suggests…", options: ["Vary stimulus or recovery before piling on volume", "Quit", "Double everything", "Ignore it forever"], answer: 0, explain: "Adaptation stalls when stimulus/recovery balance stalls — adjust the balance." },
    ],
    assignment: "Choose your two tracked metrics for this month, record baselines this week, and set the first 'one notch' targets.",
  },
];

/* ---------------- MIND ---------------- */

export type MindGame = {
  id: string;
  title: string;
  description: string;
  skill: string;
  minutes: number;
};

export const MIND_GAMES: MindGame[] = [
  { id: "sequence", title: "Sequence Memory", description: "Watch a growing sequence of tiles flash, then repeat it. Trains working memory and sustained attention.", skill: "Working memory", minutes: 4 },
  { id: "pairs", title: "Symbol Pairs", description: "Classic concentration: flip cards to match all symbol pairs in as few moves as possible.", skill: "Spatial memory", minutes: 4 },
  { id: "math", title: "Mental Math Sprint", description: "60 seconds of arithmetic at adaptive difficulty. Speed and accuracy under time pressure.", skill: "Mental mathematics", minutes: 2 },
  { id: "stroop", title: "Stroop Challenge", description: "Name the ink color, not the word. The classic interference test for focus and inhibition.", skill: "Concentration", minutes: 2 },
  { id: "pattern", title: "Pattern Logic", description: "Find the rule and pick the next element of each sequence. Pure fluid reasoning.", skill: "Pattern recognition", minutes: 4 },
  { id: "observation", title: "Observation Flash", description: "Study a grid for a few seconds, then answer what was there — or what changed.", skill: "Observation", minutes: 3 },
];

export const MIND_LESSONS: Lesson[] = [
  {
    id: "mind-memory",
    title: "Memory Systems That Work",
    level: "beginner",
    minutes: 13,
    xp: 30,
    summary: "Chunking, the method of loci, and retrieval spacing — the three pillars behind every memory feat.",
    sections: [
      { h: "The pillars", body: [
        "Chunking compresses (phone numbers become three groups); the method of loci places items as vivid images along a familiar route (see the Daily Skill lesson for a full build); retrieval + spacing strengthens traces by effortful recall at expanding intervals. Combine all three: chunk the material, place chunks in a palace, walk the palace on days 1, 3, 7, 21.",
        "Games train the underlying attention and working memory that these systems run on — Sequence Memory and Symbol Pairs are your daily reps. Systems for content, games for capacity.",
      ]},
    ],
    keyPoints: ["Chunk → place → retrieve on a spacing schedule.", "Vivid, absurd, moving images stick.", "Games train capacity; systems encode content.", "Effortful recall is the strengthening event."],
    quiz: [
      { q: "The strengthening event in memory training is…", options: ["Effortful retrieval", "Re-reading", "Highlighting", "Passive listening"], answer: 0, explain: "The struggle to recall is what consolidates — the testing effect." },
      { q: "Best image for remembering 'milk' at your front door?", options: ["A sour milk waterfall soaking your shoes", "The word 'milk' on a label", "A calm white wall", "A small carton"], answer: 0, explain: "Exaggerated, multi-sensory, active images recruit the most encoding." },
    ],
    assignment: "Score 6+ rounds in Sequence Memory, then build a 5-stop palace for tomorrow's top-5 tasks.",
  },
  {
    id: "mind-focus",
    title: "Concentration & Deep Focus",
    level: "beginner",
    minutes: 12,
    xp: 30,
    summary: "Focus is a trainable loop: aim, notice drift, return — without self-criticism. Build the loop daily.",
    sections: [
      { h: "The rep that builds focus", body: [
        "Every time you notice your mind has drifted and gently return it to the target, you complete one 'rep' of attention training. The drift is not failure — the return is the exercise. This is exactly what breath meditation trains, and why meditators show measurable attention gains: thousands of honest reps.",
        "Environment multiplies the loop: one visible task, phone in another room (its mere presence measurably drains capacity), a defined start/end (25 minutes), and a capture list for intrusive to-dos so they can be dismissed without fear of losing them. The Stroop game trains the inhibition side — suppressing the automatic response to serve the chosen one.",
      ]},
    ],
    keyPoints: ["Notice drift → return = one attention rep.", "Phone presence alone costs capacity — remove it.", "Defined blocks + capture list protect the loop.", "Stroop trains response inhibition."],
    quiz: [
      { q: "During focus work, noticing drift means…", options: ["You just completed the training rep by returning", "You failed", "You should stop", "Meditation isn't working"], answer: 0, explain: "The return is the exercise; drift is the weight." },
      { q: "The phone's mere presence…", options: ["Measurably reduces available cognitive capacity", "Has no effect if silent", "Improves focus", "Only matters when ringing"], answer: 0, explain: "'Brain drain' studies show capacity costs even face-down and silent." },
    ],
    assignment: "One 25-minute single-task block: phone in another room, capture list beside you. Count your returns, not your drifts.",
  },
  {
    id: "mind-patience",
    title: "Patience & Impulse Control",
    level: "intermediate",
    minutes: 12,
    xp: 40,
    summary: "Delay tolerance is a skill: surf the urge, shrink the wait, and pre-commit before temptation.",
    sections: [
      { h: "Urge surfing", body: [
        "Urges are waves: they rise, peak and fall in minutes if not fed. 'Urge surfing' means observing the wave's physical shape (where is it in the body? rising or falling?) instead of acting or fighting. Ten minutes of surfing teaches your nervous system that urges pass without obedience — the core of every impulse-control program.",
        "Structure beats resistance: pre-commit when calm (app timers, snack out of reach, 'I decide tomorrow' rule for purchases), add friction to impulses and remove it from intentions. Delay discounting — rewards shrinking with distance — is universal; the fix is making the long-term vivid (write the future payoff) and the short-term slower.",
      ]},
    ],
    keyPoints: ["Urges crest and fall in minutes — surf, don't fight.", "Pre-commit while calm; friction is policy, not willpower.", "Make long-term payoffs vivid and near-term impulses slow.", "The 10-minute rule converts most urges into data."],
    quiz: [
      { q: "Urge surfing means…", options: ["Observing the urge's rise and fall without acting", "Suppressing thoughts hard", "Giving in quickly", "Distraction forever"], answer: 0, explain: "Watch the wave; learn experientially that it passes on its own." },
      { q: "The best time to set impulse rules is…", options: ["When calm, before temptation", "Mid-urge", "After giving in", "Never"], answer: 0, explain: "Calm-you writes policy for tempted-you — pre-commitment is the whole game." },
    ],
    assignment: "Surf one real urge today for 10 minutes (note body location, intensity 1–10 every 2 min). Log the wave's shape.",
  },
  {
    id: "mind-math",
    title: "Mental Mathematics Techniques",
    level: "intermediate",
    minutes: 13,
    xp: 40,
    summary: "Left-to-right calculation, friendly numbers and estimation — the actual methods of mental math performers.",
    sections: [
      { h: "Think left to right", body: [
        "School math works right-to-left on paper; mental math works left-to-right because the big digits matter first: 47+38 → 40+30=70, 7+8=15, total 85. Multiplication decomposes: 16×24 → 16×20=320, 16×4=64, total 384. Near-round numbers compensate: 39×6 → 40×6−6=234. Squares near 50: 48² → 2500−2×50×2+4 = 2304 (or (50−2)² expansion).",
        "Estimation is the underrated half: round boldly, compute, then state the error direction ('about 2,400, slightly under'). Fermi questions ('how many piano tuners in this city?') build the judgment of magnitudes that checks every exact answer. The Sprint game drills speed; these techniques give it method.",
      ]},
    ],
    keyPoints: ["Left-to-right for addition/subtraction.", "Decompose multiplication; compensate near round numbers.", "Estimate first, refine second, state error direction.", "Magnitude sense checks every result."],
    quiz: [
      { q: "Mentally: 47 + 38 =", options: ["85", "75", "95", "815"], answer: 0, explain: "40+30=70; 7+8=15; 70+15=85 — left to right." },
      { q: "39 × 6 is fastest as…", options: ["40×6 − 6 = 234", "39+39+39+39+39+39", "9×6 then 3×6", "Guessing"], answer: 0, explain: "Compensation: round up, multiply, subtract the excess." },
    ],
    assignment: "Score 12+ in the Math Sprint using left-to-right and compensation. Write the two tricks you used.",
  },
  {
    id: "mind-logic",
    title: "Logical Reasoning & Problem Solving",
    level: "advanced",
    minutes: 14,
    xp: 55,
    summary: "Constraint grids, working backward, and invariants — the three power tools of structured problems.",
    sections: [
      { h: "Power tools", body: [
        "Constraint grids: for who-owns-what puzzles, tabulate options and cross out impossibilities until one cell survives per row — the same elimination engine as detective deduction. Working backward: start from the goal state and reverse legal steps (maze solving, planning, proofs). Invariants: find what cannot change (parity, sums, totals) — many 'impossible' tasks are proved impossible in one line by an invariant.",
        "Transfer habit: when stuck, name the tool you're using, then deliberately switch. Most stuckness is one tool applied past its usefulness. The Pattern Logic game trains rule induction — finding the generator behind a sequence — which is the same muscle as finding the mechanism behind data.",
      ]},
    ],
    keyPoints: ["Grids eliminate; survivors are the answer.", "Work backward from the goal when forward branches explode.", "Invariants prove impossibility and guide search.", "Stuck? Name the tool, then switch tools."],
    quiz: [
      { q: "A puzzle asks if a knight can tour and return after odd moves on a chessboard. The killer tool is…", options: ["An invariant (color parity)", "Brute force", "Guessing", "A bigger grid"], answer: 0, explain: "Each move flips color; odd moves end on the opposite color — return impossible. One invariant, done." },
      { q: "When forward search explodes, try…", options: ["Working backward from the goal", "More forward branching", "Random moves", "Giving up"], answer: 0, explain: "Reverse steps from a defined end-state often collapse the search space." },
    ],
    assignment: "Solve 6/8 in Pattern Logic, then solve one real scheduling problem this week by working backward from the deadline.",
  },
  {
    id: "mind-mindfulness",
    title: "Mindfulness Foundations",
    level: "beginner",
    minutes: 11,
    xp: 30,
    summary: "Present-moment attention with acceptance — what it is, what it isn't, and the daily minimum dose.",
    sections: [
      { h: "Definition and dose", body: [
        "Mindfulness is knowing what you're experiencing while you're experiencing it, without immediately judging or fixing. It is not blank-mind trance, not relaxation (though relaxation often follows), and not spiritual obligation — it is attention training with a gentle attitude. The research-supported minimum is small: 5–10 focused minutes daily shows attention and stress-marker changes within weeks.",
        "The anchor method: choose one anchor (breath at the nostrils, feet on floor, ambient sound). Rest attention there; when you notice wandering, note 'thinking' softly and return. That's the entire practice. The Meditation Academy's guided sessions implement exactly this loop with timers and voice guidance.",
      ]},
    ],
    keyPoints: ["Know experience as it happens, gently.", "Anchor → drift → note → return: the whole loop.", "5–10 minutes daily is a real dose.", "Not trance, not forced relaxation, not belief."],
    quiz: [
      { q: "In anchor practice, the 'rep' is…", options: ["Noticing wandering and returning", "Never wandering", "Breathing faster", "Achieving blankness"], answer: 0, explain: "The noticing-and-returning cycle is the training stimulus." },
      { q: "A research-supported daily dose is roughly…", options: ["5–10 minutes", "3 hours", "Once a month", "Only weekends"], answer: 0, explain: "Consistent short practice beats rare marathons." },
    ],
    assignment: "Complete one 5-minute guided session in the Meditation Academy today. Note drifts and returns without grading yourself.",
  },
];

/* ---------------- Routine generator ---------------- */

export type RoutineItem = { exercise: Exercise; dose: string };

export function buildRoutine(level: Level, seed: number): RoutineItem[] {
  const rng = (n: number) => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed % n;
  };
  const byKind = (kind: Exercise["kind"]) => EXERCISES.filter((e) => e.kind === kind);
  const choose = (kind: Exercise["kind"], n: number): RoutineItem[] => {
    const pool = [...byKind(kind)];
    const out: RoutineItem[] = [];
    for (let i = 0; i < n && pool.length; i++) {
      const idx = rng(pool.length);
      const ex = pool.splice(idx, 1)[0];
      out.push({ exercise: ex, dose: ex.sets[level] });
    }
    return out;
  };
  return [
    ...choose("strength", level === "advanced" ? 4 : 3),
    ...choose("mobility", 2),
    ...choose("endurance", 1),
    ...choose("balance", 1),
    ...choose("posture", 1),
  ];
}

export function gameById(id: string): MindGame | undefined {
  return MIND_GAMES.find((g) => g.id === id);
}
