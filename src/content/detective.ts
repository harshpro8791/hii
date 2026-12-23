import type { Lesson, QuizQ } from "@/lib/types";

export type CaseClue = { id: string; name: string; detail: string; insight: string };
export type CaseSuspect = { id: string; name: string; role: string; statement: string };
export type MysteryCase = {
  id: string;
  title: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  minutes: number;
  briefing: string;
  scene: string[];
  clues: CaseClue[];
  suspects: CaseSuspect[];
  questions: QuizQ[];
  culprit: string;
  solution: string[];
  xp: number;
};

export const DETECTIVE_LESSONS: Lesson[] = [
  {
    id: "det-observation",
    title: "The Art of Observation",
    level: "beginner",
    minutes: 12,
    xp: 30,
    summary: "Seeing is passive; observing is deliberate. Learn the systematic scan that professionals use.",
    sections: [
      {
        h: "Seeing vs observing",
        body: [
          "Your eyes capture far more than your awareness registers. Attention is a spotlight, and untrained it points wherever novelty or emotion drags it. Observation is the discipline of moving that spotlight on purpose — covering a scene completely instead of waiting for something to catch your eye.",
          "Professionals use a systematic scan: sweep left to right, near to far, in overlapping bands, then scan again for a different category (first objects, then people, then traces of movement). Two passes with different questions beat ten unfocused looks.",
        ],
      },
      {
        h: "Describe, don't conclude",
        body: [
          "Train yourself to separate observation from inference. 'He is nervous' is a conclusion. 'He has re-tied his shoelace twice and checked the door three times' is an observation. Conclusions can be wrong; raw observations remain usable even when your first interpretation fails.",
          "Write observations in neutral, measurable language: distances, counts, colors, positions, times. This is exactly how credible field notes and incident reports are built — and it protects you from your own assumptions.",
        ],
      },
    ],
    keyPoints: [
      "Observation is attention moved on purpose, in a system.",
      "Scan in passes: layout, then objects, then people, then traces.",
      "Record neutral descriptions; keep interpretations separate and labeled.",
      "Re-observe after forming a hypothesis — you will see what you missed.",
    ],
    quiz: [
      {
        q: "Which is an observation rather than an inference?",
        options: [
          "'The window latch is open and the sill dust is unbroken.'",
          "'Someone broke in through the window.'",
          "'The butler looks guilty.'",
          "'This room feels wrong.'",
        ],
        answer: 0,
        explain: "It states measurable facts without interpreting them.",
      },
      {
        q: "Why scan a scene in multiple passes?",
        options: [
          "Each pass asks a different question, catching what a single look misses",
          "It looks professional",
          "One pass is always enough",
          "To use up time",
        ],
        answer: 0,
        explain: "Attention is category-limited; changing the question changes what you notice.",
      },
    ],
    assignment: "Choose a familiar room. Scan it in three passes (objects, traces of use, anomalies) and write 10 neutral observations you had never noticed.",
  },
  {
    id: "det-memory",
    title: "Memory for Investigators",
    level: "beginner",
    minutes: 12,
    xp: 30,
    summary: "Eyewitness memory is reconstructive, not a recording. Learn to capture facts before they distort.",
    sections: [
      {
        h: "Memory is reconstruction",
        body: [
          "Every recall rebuilds the memory from fragments plus expectation. Details you 'remember' may have been supplied later by questions, suggestions, or your own assumptions. This is why two honest witnesses can sincerely report different events — and why investigators treat memory as evidence to be corroborated, not truth to be trusted.",
          "Contamination is subtle: asking 'was the car red?' plants redness. Open prompts ('tell me what you saw, from the beginning') preserve accuracy far better than specific questions asked early.",
        ],
      },
      {
        h: "Capture protocols",
        body: [
          "Write immediately. Confidence grows with time while accuracy decays — notes taken within minutes are worth more than vivid recollections a week later. Record exact words where possible, mark uncertainty explicitly ('tall, perhaps 180cm — unsure'), and never fill gaps with guesses.",
          "For your own memory: chunk details into groups (person, vehicle, scene, timeline), attach each to a location using the memory palace method, and rehearse recall once after an hour and once the next day.",
        ],
      },
    ],
    keyPoints: [
      "Recall rebuilds; it does not replay.",
      "Leading questions contaminate memory — use open prompts first.",
      "Immediate written notes beat confident later recollection.",
      "Label uncertainty instead of filling gaps.",
    ],
    quiz: [
      {
        q: "Best first question to a witness?",
        options: [
          "'Tell me everything you saw, from the beginning.'",
          "'Was the suspect wearing a black jacket?'",
          "'You saw the red car, right?'",
          "'Was he about 30 years old?'",
        ],
        answer: 0,
        explain: "Open prompts avoid planting details; specifics come later, carefully.",
      },
      {
        q: "A witness's confidence over time typically…",
        options: ["Rises while accuracy falls", "Falls with accuracy", "Stays perfectly stable", "Predicts accuracy exactly"],
        answer: 0,
        explain: "Rehearsal and feedback inflate confidence; the trace itself decays.",
      },
    ],
    assignment: "Watch a 30-second clip of a busy scene once. Immediately write every detail, mark your uncertain items, then rewatch and score yourself.",
  },
  {
    id: "det-logic",
    title: "Logical Reasoning Foundations",
    level: "beginner",
    minutes: 14,
    xp: 30,
    summary: "Deduction, induction, abduction — the three engines of inference and when each is valid.",
    sections: [
      {
        h: "Three kinds of inference",
        body: [
          "Deduction: from general premises to a necessary conclusion. If all keys on this ring open this door, and this key is on the ring, it opens the door. Valid deduction cannot fail if the premises are true — its power is certainty, its limit is that it adds no new facts.",
          "Induction: from repeated observations to a probable general rule. Every observed swan here is white, so swans here are probably white. Induction creates knowledge but never certainty — one counterexample overturns it.",
          "Abduction: from an observation to the best explanation. The lawn is wet; rain explains it best. This is the detective's actual workhorse — and its danger: 'best explanation I thought of' is not 'best explanation that exists'. Always generate at least three candidate explanations before choosing.",
        ],
      },
      {
        h: "Validity vs truth",
        body: [
          "An argument can be logically valid yet false (true reasoning from false premises), or true yet invalid (right answer, broken reasoning). Check both layers separately: are the premises actually established? Does the conclusion genuinely follow? Most real-world reasoning errors are false premises, not broken logic.",
        ],
      },
    ],
    keyPoints: [
      "Deduction = certainty from premises; induction = probability from patterns; abduction = best explanation.",
      "Abduction is the detective's engine — and requires rival hypotheses.",
      "Check premises and logic separately.",
      "One counterexample kills an inductive rule.",
    ],
    quiz: [
      {
        q: "'The alarm only triggers if a door opens. The alarm triggered. So a door opened.' This is…",
        options: ["Valid deduction", "Induction", "A guess", "Circular reasoning"],
        answer: 0,
        explain: "Given the premise, the conclusion necessarily follows.",
      },
      {
        q: "The main risk of abductive ('best explanation') reasoning is…",
        options: [
          "Settling on the first plausible story instead of the best available one",
          "It is always invalid",
          "It cannot use evidence",
          "It requires mathematics",
        ],
        answer: 0,
        explain: "The fix is deliberate generation of alternative explanations before committing.",
      },
    ],
    assignment: "Find three claims today (news, conversation, ads). Label each inference deductive, inductive or abductive, and note one weakness.",
  },
  {
    id: "det-critical",
    title: "Evidence Analysis & Source Evaluation",
    level: "intermediate",
    minutes: 15,
    xp: 40,
    summary: "Weigh evidence like an analyst: provenance, corroboration, and the discipline of disconfirming tests.",
    sections: [
      {
        h: "The provenance chain",
        body: [
          "Every piece of evidence has a history: who produced it, when, from what access, and who handled it since. A document's meaning changes completely if the author had motive or the copy passed through interested hands. Ask of every item: how do we know this is what it claims to be?",
          "Corroboration multiplies strength only when sources are independent. Three newspapers repeating one press release are one source. Two witnesses who never met agreeing on an unusual detail are genuinely two. Map dependencies before counting confirmations.",
        ],
      },
      {
        h: "Seek disconfirmation",
        body: [
          "The strongest test of a hypothesis is the observation most likely to refute it. If you suspect the ledger was altered after midnight, the printer's timestamp log can kill or support the theory in one move — seek that test before gathering more confirming scraps.",
          "Rate each item: direct vs circumstantial, verifiable vs testimonial, fresh vs stale. A single verifiable timestamp outweighs ten confident impressions. Build conclusions from the strongest items down, not from the most numerous.",
        ],
      },
    ],
    keyPoints: [
      "Trace provenance: origin, access, handling, motive.",
      "Count independent sources, not repetitions.",
      "Design the test most likely to prove you wrong.",
      "Verifiable beats testimonial; direct beats circumstantial.",
    ],
    quiz: [
      {
        q: "Three articles cite the same press release. How many independent sources?",
        options: ["One", "Three", "Four", "Zero"],
        answer: 0,
        explain: "Repetition is not corroboration; independence is what multiplies evidential weight.",
      },
      {
        q: "The most informative next test for a hypothesis is usually the one that…",
        options: ["Could most easily refute it", "Adds another confirming anecdote", "Is cheapest to ignore", "Impresses observers"],
        answer: 0,
        explain: "Disconfirming tests carry more information than accumulating confirmations.",
      },
    ],
    assignment: "Take a claim you believe. Write the single observation that would most undermine it — then honestly check whether that observation exists.",
  },
  {
    id: "det-patterns",
    title: "Pattern Recognition & Anomalies",
    level: "intermediate",
    minutes: 14,
    xp: 40,
    summary: "Establish the baseline, then hunt deviations — the professional's shortcut to what matters.",
    sections: [
      {
        h: "Baselines before anomalies",
        body: [
          "An anomaly is only visible against a baseline. What does this street look like at 3pm normally? What does this ledger's weekly rhythm look like? Investigators who learn the ordinary pattern first can spot the deviation instantly; those who don't are reduced to guessing at significance.",
          "Beware apophenia — the mind's tendency to see patterns in noise. Two coincidences are a coincidence; a pattern needs a mechanism or a base-rate check. Ask: how often would this cluster appear by chance alone? Gamblers, conspiracy theorists and bad analysts all fail this exact question.",
        ],
      },
      {
        h: "Sequence and structure",
        body: [
          "Train on structured sequences: numeric progressions, spatial rotations, rhythmic repetitions. The method is always the same — compute differences, ratios, alternations; test the simplest rule first. In the field, the same discipline applies to timelines: lay events in order and the impossible gap or the rehearsed regularity stands out.",
        ],
      },
    ],
    keyPoints: [
      "Learn the normal rhythm before judging deviations.",
      "A pattern needs a mechanism or base-rate justification.",
      "Simplest rule first: differences, ratios, alternations.",
      "Timelines expose impossible gaps and suspicious regularities.",
    ],
    quiz: [
      {
        q: "2, 6, 12, 20, 30, … next?",
        options: ["42", "40", "36", "44"],
        answer: 0,
        explain: "Differences are 4,6,8,10,12 — so 30+12=42. (n²+n also works.)",
      },
      {
        q: "Why is a baseline essential before calling something suspicious?",
        options: [
          "Significance is deviation from the normal, which must be known first",
          "Baselines look scientific",
          "It slows the investigation",
          "Anomalies don't exist",
        ],
        answer: 0,
        explain: "Without the ordinary pattern, you cannot measure the extraordinary.",
      },
    ],
    assignment: "Pick a routine environment (a commute, a website, a household). Write its 5-point baseline, then note any deviation for two days.",
  },
  {
    id: "det-detail",
    title: "Attention to Detail",
    level: "intermediate",
    minutes: 12,
    xp: 40,
    summary: "Change blindness is universal. Checklists and structured comparison defeat it.",
    sections: [
      {
        h: "Why details vanish",
        body: [
          "Change blindness experiments show people miss large changes in scenes when the change coincides with a blink, a cut, or an attention shift. You are not exempt — nobody is. The professional response is not 'try harder' but external structure: checklists, photographs, and before/after comparisons that don't rely on biological attention.",
          "Inattentional blindness is the sibling failure: focusing on one task makes even absurd events invisible (the famous invisible-gorilla experiments). When stakes are high, assign a second observer whose only job is the periphery.",
        ],
      },
      {
        h: "Structured comparison",
        body: [
          "Compare like with like: same angle, same lighting, same order. Photograph a scene before touching it. Read documents twice with different questions — once for content, once for consistency (dates, fonts, signatures, arithmetic). Most forged or altered documents fail consistency, not content.",
        ],
      },
    ],
    keyPoints: [
      "Change blindness is universal — structure beats effort.",
      "Document scenes before interacting with them.",
      "Second pass, different question: content, then consistency.",
      "Altered records usually fail internal consistency.",
    ],
    quiz: [
      {
        q: "The best defense against change blindness is…",
        options: [
          "External records and structured comparison",
          "Concentrating harder",
          "Faster scanning",
          "Trusting your gut",
        ],
        answer: 0,
        explain: "Biological attention fails predictably; photos and checklists don't.",
      },
      {
        q: "A forged document is most often caught by checking…",
        options: ["Internal consistency (dates, fonts, arithmetic)", "Paper smell", "Word count", "The title"],
        answer: 0,
        explain: "Fabricators focus on content; consistency across details is harder to fake.",
      },
    ],
    assignment: "Play the Observation game in the Mind Academy, then photograph a room, change 5 small things, and test a friend (or yourself after an hour).",
  },
  {
    id: "det-deduction",
    title: "Deduction in Practice",
    level: "advanced",
    minutes: 16,
    xp: 55,
    summary: "The real 'Holmes method': constraint elimination over rival hypotheses — dramatized less, disciplined more.",
    sections: [
      {
        h: "Elimination over inspiration",
        body: [
          "Fiction shows leaps of genius; real deduction is bookkeeping. List every hypothesis the initial facts allow. For each new fact, strike the hypotheses it contradicts. What survives all constraints is your answer — and if nothing survives, one of your 'facts' is wrong, which is itself a discovery.",
          "The famous maxim — when you have eliminated the impossible, whatever remains, however improbable, must be the truth — has a hidden premise: that your list of possibilities was complete. Guard it by generating hypotheses broadly at the start, including boring ones (error, coincidence, mundane motive) before exotic ones.",
        ],
      },
      {
        h: "Worked structure",
        body: [
          "Facts: item missing; window open; sill dust unbroken; door logged twice. Hypotheses: window entry, door removal, never-present, staged scene. Unbroken dust kills window entry. The log kills 'never-present'. Door removal survives — and predicts a carrier and a container, which you now actively seek. Notice the direction: constraints first, then targeted search, never the reverse.",
          "Confidence discipline: assign each surviving hypothesis a rough likelihood and state what evidence would separate the survivors. A conclusion you cannot falsify with any imaginable finding is a story, not a deduction.",
        ],
      },
    ],
    keyPoints: [
      "Enumerate hypotheses early and broadly — include mundane ones.",
      "Each fact eliminates; survivors guide the next search.",
      "If nothing survives, re-audit your 'facts'.",
      "State what would distinguish surviving hypotheses.",
    ],
    quiz: [
      {
        q: "Every hypothesis is eliminated by the facts. The most likely issue is…",
        options: [
          "One assumed 'fact' is wrong or the hypothesis list was incomplete",
          "The case is supernatural",
          "Logic doesn't work",
          "You need more suspects",
        ],
        answer: 0,
        explain: "Contradiction is a signal to audit premises and completeness.",
      },
      {
        q: "The hidden premise in 'whatever remains must be the truth' is…",
        options: [
          "That your possibility list was complete",
          "That the culprit is clever",
          "That evidence is always physical",
          "That motives are obvious",
        ],
        answer: 0,
        explain: "Elimination only works over an exhaustive hypothesis set.",
      },
    ],
    assignment: "Solve 'The Vanished Violin' case file using an explicit hypothesis grid: list 4 hypotheses, mark which clue eliminates each.",
  },
  {
    id: "det-interview",
    title: "Interviewing & Communication",
    level: "advanced",
    minutes: 15,
    xp: 55,
    summary: "Ethical, lawful interviewing: rapport, open questions, and the cognitive interview technique.",
    sections: [
      {
        h: "Rapport is method, not charm",
        body: [
          "People disclose to those who make disclosure safe. Explain your purpose honestly, give control where you can ('take your time, start wherever you like'), and never bluff about evidence. Rapport built on deception collapses the moment it's discovered — and contaminates everything gathered through it.",
          "All practice here is fictional and educational: real interviews with suspects are governed by law (rights, counsel, recording rules) and belong to trained, authorized professionals. The transferable skill for everyone else is ethical information-gathering: listening well, asking cleanly, verifying honestly.",
        ],
      },
      {
        h: "The cognitive interview",
        body: [
          "The evidence-based protocol: (1) free recall with no interruption; (2) context reinstatement — 'take me back to that moment: sounds, light, what you were doing before'; (3) varied retrieval — different order, different senses; (4) only then targeted questions, phrased openly. It reliably increases accurate detail without increasing errors.",
          "Deception cues from pop psychology (gaze aversion, fidgeting) are near-useless — research shows liars and nervous innocents look alike. Judge accounts, not mannerisms: internal consistency, fit with verified facts, and detail that survives follow-up. The account is the evidence; the performance is noise.",
        ],
      },
    ],
    keyPoints: [
      "Honest rapport outperforms pressure and bluffing.",
      "Free recall → context → varied retrieval → open targeted questions.",
      "Mannerism-based lie detection doesn't work; verify accounts instead.",
      "Real suspect interviews are legal procedures for authorized professionals.",
    ],
    quiz: [
      {
        q: "The most reliable deception signal among these is…",
        options: [
          "An account that contradicts verified facts",
          "Looking away",
          "Fidgeting",
          "Speaking quickly",
        ],
        answer: 0,
        explain: "Behavioral 'tells' are unreliable; contradictions with evidence are substantive.",
      },
      {
        q: "In a cognitive interview, targeted questions come…",
        options: ["After free recall and context reinstatement", "First", "Never", "Only in writing"],
        answer: 0,
        explain: "Early specifics contaminate the free account; sequence protects accuracy.",
      },
    ],
    assignment: "Practice a mini cognitive interview: ask someone to describe a recent event with free recall, then context prompts. Count details gained per phase.",
  },
];

export const CASES: MysteryCase[] = [
  {
    id: "case-violin",
    title: "The Vanished Violin",
    difficulty: "beginner",
    minutes: 15,
    xp: 60,
    briefing:
      "The Aldergate Music School's prize violin disappeared from its locked display cabinet between 6:10 and 6:30 PM during a rehearsal break. The music room's window was found open. Three people were in the building. Examine the evidence, weigh the statements, and identify who took the violin — and how.",
    scene: [
      "The display cabinet lock is undamaged and was opened with a key; three keys exist.",
      "The window overlooking the alley stands open, latch released from inside.",
      "A faint trail of rosin dust runs across the floor from the cabinet.",
      "Rehearsal ended at 6:10; the missing violin was noticed at 6:30.",
    ],
    clues: [
      {
        id: "c1",
        name: "The rosin trail",
        detail: "A dusting of rosin powder runs from the cabinet toward the main door — and stops at the door. Nothing near the window.",
        insight: "Whoever carried the violin walked to the door, not the window. The trail is a direction arrow.",
      },
      {
        id: "c2",
        name: "The window sill",
        detail: "The latch is open, but the sill's uniform dust layer is completely unbroken — no hand, fabric or shoe marks.",
        insight: "Nobody climbed through. The open window was staged from inside to suggest a break-in.",
      },
      {
        id: "c3",
        name: "The sign-out log",
        detail: "The caretaker's key was signed out to the front office safe at 5:00 PM and returned at 8:00 PM — logged by two staff.",
        insight: "The caretaker could not have opened the cabinet during the window. An alibi in writing.",
      },
      {
        id: "c4",
        name: "The cello case",
        detail: "The accompanist left at 6:40 carrying her cello case. The sign-out guard noted it was 'unusually heavy — she set it down twice'. Her cello was already logged into the school's storage locker at 6:05.",
        insight: "A case without its cello, suddenly heavy, leaving after the theft. Containers matter.",
      },
      {
        id: "c5",
        name: "The student's practice log",
        detail: "The student rival, Iris, was in the practice room 6:00–6:35; the room's booking system and two classmates confirm continuous playing.",
        insight: "Motive without opportunity is not evidence. Iris had motive but a solid alibi.",
      },
    ],
    suspects: [
      {
        id: "mara",
        name: "Mara Voss",
        role: "Accompanist",
        statement: "I packed up after rehearsal and left around 6:40. The window was already open when I passed the music room — a burglar, obviously. My cello is at home, I carry it every day.",
      },
      {
        id: "hale",
        name: "Mr. Hale",
        role: "Caretaker",
        statement: "My key was in the office safe all evening — check the log. I was fixing the boiler in the basement from six until seven.",
      },
      {
        id: "iris",
        name: "Iris Chen",
        role: "Student",
        statement: "Yes, I wanted that violin for the competition — everyone knew it. But I was practicing in Room 2 the whole break. Ask anyone.",
      },
    ],
    questions: [
      {
        q: "What does the unbroken dust on the window sill establish?",
        options: [
          "No one entered or exited through the window — it was staged",
          "The burglar was very careful",
          "The window was never opened",
          "The dust is fake",
        ],
        answer: 0,
        explain: "An open latch with untouched sill dust means the 'break-in' was arranged from inside.",
      },
      {
        q: "Which pair of facts most strongly narrows the suspect list?",
        options: [
          "The key log (caretaker's alibi) and the practice-room confirmation (Iris's alibi)",
          "Iris's motive and the open window",
          "Mara's statement and the rehearsal time",
          "The rosin and the rain",
        ],
        answer: 0,
        explain: "Verified alibis eliminate two of three key-holders regardless of motive or manner.",
      },
      {
        q: "Mara says her cello is 'at home, I carry it every day.' What contradicts this?",
        options: [
          "The cello was logged into school storage at 6:05, yet her case left heavy at 6:40",
          "Nothing — it's consistent",
          "The guard's handwriting",
          "Cellos are light",
        ],
        answer: 0,
        explain: "An empty case should be light. The storage log turns her own statement into evidence against her.",
      },
    ],
    culprit: "mara",
    solution: [
      "The rosin trail runs cabinet → door, so the violin left by the door in someone's hands.",
      "The staged window (unbroken sill dust) was misdirection — an inside job dressed as a burglary.",
      "Key logs eliminate Hale; the practice-room record eliminates Iris. Only Mara had access and opportunity.",
      "Her cello was in storage, yet her 'cello' case left heavy ten minutes after the theft — the container.",
      "Her statement volunteered an untrue detail (cello at home) that the storage log disproves. Confronted with the logs, Mara admitted taking the violin to pawn against a debt; it was recovered intact.",
      "Method note: constraints eliminated hypotheses; the survivors predicted a container, which the sign-out log confirmed. Elimination first, targeted search second.",
    ],
  },
  {
    id: "case-ledger",
    title: "The Midnight Ledger",
    difficulty: "intermediate",
    minutes: 20,
    xp: 75,
    briefing:
      "A small accounting firm discovers its petty-cash ledger was altered to hide a €900 shortage. The office badge system shows one entry after hours. Digital records, a coffee receipt and three alibis are available. Determine who altered the ledger — and prove it with independent, verifiable records rather than impressions.",
    scene: [
      "The alteration changes a '€1,900' balance to '€1,000' in the printed ledger, reprinted on office paper.",
      "The office requires badge entry; the log shows one after-hours entry: 11:47 PM, badge #4.",
      "Badge #4 belongs to the junior clerk, Daniel.",
      "The ledger binder sits in an unlocked cabinet — anyone inside could reach it.",
    ],
    clues: [
      {
        id: "c1",
        name: "Badge entry log",
        detail: "11:47 PM entry on badge #4 (Daniel). Exit 12:19 AM. No other entries between 7 PM and 6 AM. Badge events are written by the door controller, not editable from office computers.",
        insight: "A tamper-resistant, independent record placing Daniel inside during the alteration window.",
      },
      {
        id: "c2",
        name: "Printer queue log",
        detail: "The ledger page was reprinted at 11:58 PM from the reception workstation, user session 'daniel.k'. The IT server keeps its own copy of print events.",
        insight: "Second independent system, same person, eleven minutes after entry. The mechanism of the alteration.",
      },
      {
        id: "c3",
        name: "The coffee receipt",
        detail: "A café across the street: one flat white, paid by card at 11:52 PM. The card belongs to Daniel. The café's camera shows him alone, crossing toward the office at 11:55.",
        insight: "Third independent source. It also defeats the 'my badge was cloned' defense — the person, not just the badge, was there.",
      },
      {
        id: "c4",
        name: "The manager's call",
        detail: "The office manager, Priya, was on a recorded client video call 11:00 PM–12:30 AM from home; the meeting platform's server log confirms.",
        insight: "A verifiable alibi from a system she cannot edit. She is eliminated despite having ledger access.",
      },
      {
        id: "c5",
        name: "The cleaner's route sheet",
        detail: "The night cleaner, Rosa, works Tue/Thu only. The alteration was Wednesday. Her agency's GPS van log confirms she was across town that night.",
        insight: "Schedule plus independent GPS — eliminated twice over. Opportunity requires presence.",
      },
    ],
    suspects: [
      {
        id: "daniel",
        name: "Daniel Reyes",
        role: "Junior clerk",
        statement: "I was home by ten. Someone must have cloned my badge — it happens, I read about it. I don't even like coffee.",
      },
      {
        id: "priya",
        name: "Priya Nair",
        role: "Office manager",
        statement: "I was on a client call from home the entire window — it's recorded, check the platform. Yes, I know the ledger cabinet; everyone does.",
      },
      {
        id: "rosa",
        name: "Rosa Ortiz",
        role: "Night cleaner",
        statement: "I don't work Wednesdays. Check the agency route sheet — the van has GPS, it'll show you where I was.",
      },
    ],
    questions: [
      {
        q: "Why is the badge log stronger evidence than a witness's impression?",
        options: [
          "It's machine-generated, timestamped, and not editable from office computers",
          "It is newer",
          "Witnesses always lie",
          "Badges never fail",
        ],
        answer: 0,
        explain: "Provenance: independent system, no motive, no editing path — high evidential weight.",
      },
      {
        q: "Daniel claims badge cloning. Which evidence defeats that defense most directly?",
        options: [
          "The café camera and his own card payment showing him physically nearby at 11:52",
          "The badge log alone",
          "His denial about coffee",
          "The printer paper type",
        ],
        answer: 0,
        explain: "Cloning explains a badge event, not the person on camera paying with his own card minutes earlier.",
      },
      {
        q: "How many independent systems place Daniel at the scene?",
        options: ["Three — door controller, print server, café records", "One — the badge", "Two — badge and printer", "None"],
        answer: 0,
        explain: "Independent provenance is what makes corroboration multiply rather than echo.",
      },
      {
        q: "What principle eliminated Rosa most cleanly?",
        options: [
          "Opportunity requires presence — verified absence removes a suspect regardless of access",
          "Cleaners are trustworthy",
          "She had no motive",
          "Her statement was confident",
        ],
        answer: 0,
        explain: "Access without presence is not opportunity; the GPS log settles presence.",
      },
    ],
    culprit: "daniel",
    solution: [
      "Three independent systems converge: badge entry 11:47, print job 11:58 under his session, café camera + card at 11:52–11:55.",
      "The cloning defense fails because physical presence — not just badge presence — is documented.",
      "Priya's platform-verified call and Rosa's GPS-verified route eliminate the other two with records neither could edit.",
      "The reprint mechanism (11:58, reception workstation) matches the physical alteration exactly.",
      "Daniel admitted covering a personal 'loan' from petty cash; the firm recovered the funds and fixed its real failure — an unlocked cabinet and shared sessions.",
      "Method note: count independent sources, prefer verifiable records over impressions, and test the suspect's own defense against the strongest disconfirming item.",
    ],
  },
  {
    id: "case-gallery",
    title: "The Gallery Cipher",
    difficulty: "advanced",
    minutes: 25,
    xp: 90,
    briefing:
      "The Halden Gallery's small landscape painting was swapped for a forgery, discovered during Monday's humidity audit. A cipher note was left in the frame — seemingly pointing at a rival collector. Examine the physical evidence, decode the note, and determine who executed the swap. Beware: the most conspicuous clue may be a performance.",
    scene: [
      "The swap happened between Friday's closing and Monday's audit; the gallery was alarmed all weekend with no forced-entry alerts.",
      "The frame held a handwritten note: 'WKUHH ORFNHU VWDWLRQ'.",
      "The gallery's climate sensor log shows a 4-minute humidity spike Saturday 2:14 AM — consistent with the case being opened.",
      "Four people could disarm the case alarm: the curator, the restorer, the head guard, and the owner.",
    ],
    clues: [
      {
        id: "c1",
        name: "The cipher note",
        detail: "'WKUHH ORFNHU VWDWLRQ' is a Caesar shift of 3: decoding gives 'THREE LOCKER STATION' — the train station lockers, where the rival collector keeps a storage unit.",
        insight: "A clue this convenient deserves suspicion. Note who could plant a pointer: anyone with frame access.",
      },
      {
        id: "c2",
        name: "The forgery's canvas",
        detail: "Lab check: machine-woven canvas with optical brighteners — manufactured after 1955. The original is an 1890 hand-woven canvas. The forgery is competent but modern.",
        insight: "The forger had real painting skill and expected the swap to pass casual inspection — a professional's work.",
      },
      {
        id: "c3",
        name: "The alarm log",
        detail: "The case alarm was disarmed Saturday 2:11 AM with the restorer's service code, re-armed 2:19 AM. Service codes are personal and logged by the alarm company's own servers.",
        insight: "Independent record: the restorer's code opened the case exactly around the humidity spike.",
      },
      {
        id: "c4",
        name: "The restorer's alibi",
        detail: "The restorer, Elias, says he was 'asleep at home, alone'. His phone's location history — which he offered voluntarily to 'clear his name' — shows his device at the gallery 1:40–3:00 AM.",
        insight: "Self-offered evidence that contradicts the offerer is unusually strong: he chose the record.",
      },
      {
        id: "c5",
        name: "The insurance rider",
        detail: "Three weeks ago, Elias quietly recommended doubling the painting's insured value, citing 'market movement'. The paperwork went through the owner, who trusted his judgment.",
        insight: "Motive architecture: a higher insured value inflates the payout of a 'loss' — and points to premeditation.",
      },
      {
        id: "c6",
        name: "The rival's movements",
        detail: "The rival collector, Mr. Brandt, was documented at an auction in another city Friday through Sunday — catalog, hotel and card records. He has no alarm code.",
        insight: "The note's target has verified absence and no access. The pointer points away from its author.",
      },
    ],
    suspects: [
      {
        id: "elias",
        name: "Elias Thorn",
        role: "Restorer",
        statement: "I was asleep at home — alone, unfortunately. That note proves Brandt did it; everyone knows he wanted this painting. Check my phone if you like, I've nothing to hide.",
      },
      {
        id: "curator",
        name: "Dr. Amara Sole",
        role: "Curator",
        statement: "I was at my sister's wedding all weekend — two hundred witnesses and the photographs to prove it. I flagged the forgery myself during the audit; the canvas weave was wrong.",
      },
      {
        id: "guard",
        name: "Viktor Hale",
        role: "Head guard",
        statement: "My shift ended Friday at eight. The weekend rota has me off — check the roster. I never touch the art; that's not my job.",
      },
      {
        id: "brandt",
        name: "Mr. Brandt",
        role: "Rival collector (named by the note)",
        statement: "I was at the Ferrand auction all weekend — it's in the catalog, my hotel and card records will confirm. I don't even have a code for that case.",
      },
    ],
    questions: [
      {
        q: "Decode 'WKUHH ORFNHU VWDWLRQ' (Caesar shift 3).",
        options: ["THREE LOCKER STATION", "THROW LOCKED STUDIO", "THREE LOCKED STAIRS", "THERE LURKS A STRANGER"],
        answer: 0,
        explain: "Shift each letter back three: W→T, K→H, U→R, H→E… 'THREE LOCKER STATION'.",
      },
      {
        q: "Why should the cipher note be treated as weak evidence against Brandt?",
        options: [
          "It's an unverified pointer anyone with frame access could plant — and Brandt has verified absence and no alarm code",
          "Ciphers are always fake",
          "Handwriting is unreliable",
          "Brandt is rich",
        ],
        answer: 0,
        explain: "Provenance and opportunity both fail; conspicuous clues are often performances.",
      },
      {
        q: "Which combination most decisively identifies the executor?",
        options: [
          "Alarm-company log (his code, 2:11 AM) + his own phone location + forgery skill + insurance motive",
          "The cipher note + his nervous manner",
          "The humidity spike alone",
          "The curator's accusation",
        ],
        answer: 0,
        explain: "Access, presence, capability and motive — four independent pillars converging on one person.",
      },
      {
        q: "The insurance rider matters because it shows…",
        options: [
          "Premeditation and a financial mechanism, weeks before the swap",
          "Elias cared about art value",
          "The owner was careless",
          "Insurance is a scam",
        ],
        answer: 0,
        explain: "Timing plus mechanism converts a suspicion into a motive structure.",
      },
    ],
    culprit: "elias",
    solution: [
      "The note decoded to 'THREE LOCKER STATION' — pointing at Brandt, who had verified absence and no alarm access. A planted pointer.",
      "The alarm company's independent log records Elias's personal service code disarming the case at 2:11 AM, bracketing the 2:14 humidity spike.",
      "Elias's own voluntarily-offered phone location places him at the gallery 1:40–3:00 AM, contradicting his 'asleep at home' account.",
      "The forgery required professional skill — Elias is the only suspect with both the skill and routine handling access.",
      "The insurance rider he initiated tripled the payout structure weeks earlier: premeditation with a financial mechanism.",
      "Confronted with the convergence, Elias confessed: the original was recovered from his workshop. The note was theater; the logs were truth.",
      "Method note: weight evidence by provenance, treat conspicuous clues as potential misdirection, and let independently-logged access and presence — not performances — carry the conclusion.",
    ],
  },
];

export function caseById(id: string): MysteryCase | undefined {
  return CASES.find((c) => c.id === id);
}
