import type { Lesson } from "@/lib/types";

export const PSYCHOLOGY_LESSONS: Lesson[] = [
  {
    id: "psy-foundations",
    title: "Foundations of Human Psychology",
    level: "beginner",
    minutes: 12,
    xp: 30,
    summary: "The major lenses — biological, cognitive, behavioral, social — and why behavior is always multiply caused.",
    sections: [
      {
        h: "Four lenses on one person",
        body: [
          "Every behavior can be examined through at least four lenses: biological (brain, hormones, sleep, health), cognitive (beliefs, attention, interpretation), behavioral (learned associations, rewards, punishments), and social (roles, norms, relationships, incentives). None alone is complete. The amateur picks one lens and calls it 'the cause'; the student checks all four.",
          "Example — someone snaps at you: biology (slept four hours), cognition (interpreted your question as criticism), behavior (snapping has ended conversations before — it works), social (status pressure in front of a boss). Four contributing causes, zero mind-reading required.",
        ],
      },
      {
        h: "Behavior is adaptive, not random",
        body: [
          "Most puzzling behavior is solving a problem you cannot see. The class clown buys belonging; the perfectionist buys safety from criticism; the people-pleaser buys peace. Ask 'what does this behavior get them?' before judging it — the answer usually explains the pattern and predicts what would change it.",
          "This is a lens for understanding and compassion, not for excusing harm. Explanation and accountability coexist: understanding why someone manipulates helps you defend against it — it does not make it acceptable.",
        ],
      },
    ],
    keyPoints: [
      "Check four lenses: biological, cognitive, behavioral, social.",
      "Ask what problem the behavior solves for the person.",
      "Multiple causes are the rule, single causes the exception.",
      "Understanding is for protection and compassion, not absolution.",
    ],
    quiz: [
      {
        q: "A colleague is suddenly irritable. The most psychologically sound first move is…",
        options: [
          "Consider several possible causes across lenses before concluding",
          "Decide they dislike you",
          "Mirror their irritability",
          "Diagnose them publicly",
        ],
        answer: 0,
        explain: "Single-cause conclusions (especially about yourself) are the classic attribution error.",
      },
      {
        q: "'What does this behavior get them?' is useful because…",
        options: [
          "Behavior usually persists because it pays off somehow",
          "All behavior is selfish",
          "It lets you judge faster",
          "Payoffs are always money",
        ],
        answer: 0,
        explain: "Function explains persistence — belonging, safety, control and peace are common payoffs.",
      },
    ],
    assignment: "Pick one puzzling behavior you saw this week. Write one plausible cause per lens (bio/cognitive/behavioral/social) — four total.",
  },
  {
    id: "psy-behavioral",
    title: "Behavioral Psychology: How Habits Are Built",
    level: "beginner",
    minutes: 13,
    xp: 30,
    summary: "Conditioning, reinforcement schedules, and the mechanics behind every habit you have — and every app on your phone.",
    sections: [
      {
        h: "Cue, routine, reward",
        body: [
          "Operant conditioning: behavior that is reinforced repeats. The loop is cue → routine → reward. Phone buzzes (cue), you check (routine), novelty arrives (reward). The loop strengthens every cycle until the cue alone triggers urge. This is not weakness; it is the learning system working exactly as designed — on you.",
          "Variable-ratio reinforcement — rewards arriving unpredictably — produces the most persistent behavior known. Slot machines and social feeds both use it: because the next pull might pay, extinction is agonizingly slow. Recognizing the schedule is the first step to escaping it.",
        ],
      },
      {
        h: "Engineering your own loops",
        body: [
          "The same mechanics build good habits: make the cue obvious (shoes by the door), the routine easy (two-minute start), the reward immediate (check the box, feel the streak). To break a loop, attack the cue first — friction is more reliable than willpower. Removing the app from the home screen beats resolving to 'use it less'.",
          "Shaping: reinforce successive approximations. You don't wait for a perfect hour of study to reward yourself; you reward showing up, then ten minutes, then twenty. Every trainer and every good teacher uses shaping — now you can use it on yourself.",
        ],
      },
    ],
    keyPoints: [
      "Reinforced behavior repeats: cue → routine → reward.",
      "Variable rewards create the stickiest loops — feeds and slots share a schedule.",
      "Change cues and friction before relying on willpower.",
      "Shape habits by rewarding approximations, not perfection.",
    ],
    quiz: [
      {
        q: "Why are social feeds so hard to put down?",
        options: [
          "Variable-ratio reinforcement — unpredictable rewards resist extinction",
          "Weak character",
          "Blue light",
          "They are educational",
        ],
        answer: 0,
        explain: "The 'maybe this next scroll pays' schedule is the most persistence-producing pattern known.",
      },
      {
        q: "The most reliable lever for breaking a habit loop is…",
        options: ["Changing the cue and adding friction", "More guilt", "Louder resolutions", "Punishing yourself"],
        answer: 0,
        explain: "Cues run the loop automatically; redesigning them beats fighting the urge downstream.",
      },
    ],
    assignment: "Map one habit you want and one you don't as cue→routine→reward. Change exactly one cue today and log the effect tonight.",
  },
  {
    id: "psy-cognitive",
    title: "Cognitive Psychology: Attention & Memory",
    level: "beginner",
    minutes: 13,
    xp: 30,
    summary: "Working memory is tiny, attention is a bottleneck, and memory is reconstruction — know your machinery.",
    sections: [
      {
        h: "The bottleneck",
        body: [
          "Working memory holds roughly four chunks at once; attention processes one demanding stream at a time. 'Multitasking' is rapid switching with a tax at every switch. Design your environment around the bottleneck: one task visible, notifications off, external lists holding everything else so the four slots stay free for thinking.",
          "Chunking expands effective capacity: 1-9-8-4-2-0-2-6 is eight items; '1984' and '2026' are two. Expertise is largely better chunks — chess masters don't see 25 pieces, they see five meaningful structures. This is why patterns matter more than raw effort in every academy here.",
        ],
      },
      {
        h: "Memory is reconstruction",
        body: [
          "Encoding is selective (you store what you attend to), storage decays and interferes, retrieval rebuilds with current expectations filling gaps. Confidence is not accuracy. The misinformation effect — post-event suggestions altering what people sincerely remember — is one of psychology's most important findings for law, journalism and daily gossip alike.",
          "Practical consequences: write things down immediately, distrust vivid-but-unrecorded recollections (including your own), and use retrieval practice plus spacing to strengthen traces — the exact methods this platform's quizzes and revision reminders implement.",
        ],
      },
    ],
    keyPoints: [
      "~4 working-memory chunks; one attention stream; switching is taxed.",
      "Expertise = better chunks, not bigger memory.",
      "Recall rebuilds with expectations — confidence ≠ accuracy.",
      "Record immediately; strengthen with retrieval and spacing.",
    ],
    quiz: [
      {
        q: "Chess masters recall real positions better than novices mainly because…",
        options: [
          "They chunk pieces into meaningful learned structures",
          "They have photographically superior eyes",
          "They guess more",
          "They are younger",
        ],
        answer: 0,
        explain: "With random (meaningless) positions the advantage largely vanishes — it's chunks, not hardware.",
      },
      {
        q: "The misinformation effect shows that…",
        options: [
          "Post-event suggestions can alter sincere memories",
          "Memory is a video recording",
          "Lying is contagious",
          "Only children are suggestible",
        ],
        answer: 0,
        explain: "Retrieval rebuilds; suggested details can be woven in and experienced as real.",
      },
    ],
    assignment: "Do a chunking experiment: memorize 12 random digits, then 12 digits grouped as three dates. Compare recall after 10 minutes.",
  },
  {
    id: "psy-eq",
    title: "Emotional Intelligence",
    level: "intermediate",
    minutes: 14,
    xp: 40,
    summary: "Perceive, name, understand, regulate — the four-branch model of emotional skill, trainable at any age.",
    sections: [
      {
        h: "Name it to tame it",
        body: [
          "Emotional granularity — distinguishing 'irritated', 'anxious', 'disappointed', 'embarrassed' instead of a global 'bad' — measurably improves regulation. Affect labeling (putting feelings into precise words) reduces amygdala reactivity in imaging studies: naming is regulating. Keep the vocabulary specific; 'stressed' is usually a blanket hiding three different problems with three different fixes.",
          "Emotions are data, not commands. Anger signals a boundary crossed; anxiety signals a perceived threat to something you value; envy signals an unacknowledged goal. Read the signal, verify it against facts, then choose the response. The gap between feeling and acting is where emotional intelligence lives.",
        ],
      },
      {
        h: "Regulation that works",
        body: [
          "Reappraisal — changing the interpretation ('they're overwhelmed, not attacking me') — reliably lowers distress and preserves relationships. Suppression (hiding the feeling while boiling) raises physiological load and leaks out later. Expression in the right dose, to the right person, at the right time is a skill, not an explosion.",
          "For others: validate before problem-solving. 'That sounds genuinely frustrating' costs one sentence and unlocks cooperation; jumping to fixes reads as dismissal. You can validate a feeling without agreeing with the interpretation — a distinction that saves arguments.",
        ],
      },
    ],
    keyPoints: [
      "Granular naming reduces emotional intensity (affect labeling).",
      "Emotions are signals to read, not orders to obey.",
      "Reappraisal beats suppression.",
      "Validate feelings before offering fixes.",
    ],
    quiz: [
      {
        q: "The most evidence-supported way to lower acute distress in the moment is…",
        options: [
          "Label the emotion precisely and reappraise the situation",
          "Suppress all expression",
          "Vent immediately at whoever is near",
          "Ignore it until it passes",
        ],
        answer: 0,
        explain: "Labeling plus reinterpretation lowers reactivity; suppression raises load and leaks.",
      },
      {
        q: "A friend describes a problem. The best first response is usually…",
        options: [
          "Validate the feeling, then explore",
          "Offer three solutions",
          "Explain why it's not a big deal",
          "Change the subject",
        ],
        answer: 0,
        explain: "Feeling heard precedes openness to solutions; premature fixes read as dismissal.",
      },
    ],
    assignment: "For one day, replace every 'stressed/bad/fine' with a precise emotion word, in writing, three times. Note what each signal pointed at.",
  },
  {
    id: "psy-body-language",
    title: "Body Language: Reading Without Over-Reading",
    level: "intermediate",
    minutes: 14,
    xp: 40,
    summary: "What nonverbal behavior actually tells you — clusters, baselines and context — and what pop psychology gets wrong.",
    sections: [
      {
        h: "Baselines, clusters, context",
        body: [
          "No gesture has a fixed dictionary meaning. Crossed arms may mean cold, habit, comfort or defensiveness. The professional method: establish the person's baseline (how do they sit, gesture, speak when relaxed?), then look for clusters of deviations timed to specific topics. One cue is noise; three cues changing together when money is mentioned is a lead — a lead to ask a good question, not a verdict.",
          "Context dominates: fidgeting in an interrogation-like conversation is normal for innocents too. Comfort/discomfort is the most reliable broad read — people lean toward what they like, distance from what they don't, and self-soothe (neck touches, sleeve smoothing) under stress. Stress indicates arousal, never its cause.",
        ],
      },
      {
        h: "The lie-detection myth",
        body: [
          "Decades of research: humans detect lies from behavior at barely above chance (~54%), and 'tells' like gaze aversion don't survive testing — trained liars control them, anxious truth-tellers display them. Confident 'body language experts' claiming 90% detection are selling theater.",
          "What works is content: inconsistencies, contradictions with verified facts, implausible detail, and accounts that degrade under open follow-up questions. Use nonverbal shifts to choose where to ask more — never to conclude deception. This protects you both from liars and from wrongly accusing the nervous-but-honest.",
        ],
      },
    ],
    keyPoints: [
      "Baseline first; clusters of change second; single gestures never.",
      "Comfort/discomfort is readable; its cause is not.",
      "Behavioral lie detection ≈ chance; content verification works.",
      "Nonverbal cues aim your questions, not your verdicts.",
    ],
    quiz: [
      {
        q: "Someone crosses their arms while you talk. The sound conclusion is…",
        options: [
          "Nothing yet — check baseline, context and other cues",
          "They are defensive",
          "They are lying",
          "They dislike you",
        ],
        answer: 0,
        explain: "Single gestures are ambiguous; only clustered deviations from baseline carry signal.",
      },
      {
        q: "The most reliable deception indicator among these is…",
        options: [
          "Statements contradicting independently verified facts",
          "Looking up and to the left",
          "Touching the nose",
          "Crossed legs",
        ],
        answer: 0,
        explain: "Content beats mannerisms — the research is unambiguous.",
      },
    ],
    assignment: "In one conversation, note the person's relaxed baseline, then any cluster shifts and their timing. Write what you'd ask — not what you'd conclude.",
  },
  {
    id: "psy-social",
    title: "Social Intelligence & Group Dynamics",
    level: "intermediate",
    minutes: 14,
    xp: 40,
    summary: "Norms, roles, status and conformity — the invisible architecture that runs every room you enter.",
    sections: [
      {
        h: "The room has rules",
        body: [
          "Every group develops norms (unwritten rules), roles (who jokes, who decides, who mediates) and status hierarchies (whose opinion moves the room). Entering a new group, read before you act: who do people look at after a joke lands? Who can interrupt whom? Those two observations map the hierarchy faster than any org chart.",
          "Conformity is powerful and mostly invisible from inside. Asch's experiments: people denied clear perceptual facts to match a unanimous group. Normative influence (wanting acceptance) and informational influence (assuming the group knows better) both pull. The defense is one ally or one pre-committed principle — dissent is survivable when it isn't solitary.",
        ],
      },
      {
        h: "Building social capital ethically",
        body: [
          "Reciprocity, consistency and genuine interest are the engine of durable relationships: give first without ledger-keeping, remember specifics, follow through on small promises. The research on liking is unglamorous — proximity, repeated exposure, similarity and being genuinely listened to beat any 'trick'.",
          "Groupthink is the failure mode of cohesive groups: dissent gets read as disloyalty, and confident consensus replaces thinking. Counter it structurally — assign a devil's advocate, collect views independently before discussion, and let the least senior speak first. These are the same protections good investigation teams use against tunnel vision.",
        ],
      },
    ],
    keyPoints: [
      "Read norms, roles and status before acting in a new group.",
      "Unanimity distorts judgment; one ally restores independence.",
      "Social capital: give first, remember specifics, keep small promises.",
      "Fight groupthink structurally: independent views before discussion.",
    ],
    quiz: [
      {
        q: "In Asch-style conformity, the strongest antidote is…",
        options: ["A single dissenting ally", "A louder voice", "More group members", "Longer discussion"],
        answer: 0,
        explain: "Breaking unanimity collapses conformity pressure dramatically.",
      },
      {
        q: "Best way to surface honest views in a hierarchical meeting?",
        options: [
          "Collect independent input before open discussion; least senior first",
          "Let the boss speak first",
          "Vote immediately",
          "Ask 'everyone agrees, right?'",
        ],
        answer: 0,
        explain: "Early senior opinions anchor the room; independence preserves information.",
      },
    ],
    assignment: "Map one group you belong to: 3 norms, 3 roles, and the top of the attention hierarchy. Verify with two observations this week.",
  },
  {
    id: "psy-biases",
    title: "Psychological Biases: Your Own Blind Spots",
    level: "intermediate",
    minutes: 15,
    xp: 40,
    summary: "The big six biases that distort everyday judgment — and the structural defenses that actually reduce them.",
    sections: [
      {
        h: "The big six",
        body: [
          "Confirmation bias: seeking and weighting evidence that agrees with you. Anchoring: the first number heard drags all later estimates. Availability: vivid or recent examples feel more probable than they are. Fundamental attribution error: others' behavior is 'their character', yours is 'the situation'. Sunk cost: past investment justifies future waste. Halo effect: one good trait halo-judges the rest.",
          "Knowing bias names does almost nothing — the bias blind spot (seeing bias in others, not yourself) is itself a bias. What works is structure: pre-commit to criteria before evaluating, seek disconfirming evidence deliberately, estimate independently before hearing others, and ask 'would I accept this reasoning if it supported the opposite conclusion?'",
        ],
      },
      {
        h: "Structural defenses",
        body: [
          "For decisions: write expected outcomes before acting (decision journal), run pre-mortems, and set kill criteria in advance ('if X by date Y, we stop') so sunk cost can't renegotiate. For judging people: structured criteria applied to everyone, behavior over impressions, and a deliberate second look at first impressions.",
          "For information diet: actively follow one credible source that disagrees with you. The goal is not 'balance' between truth and falsehood — it is exposure to your own failure modes while they're still cheap to fix.",
        ],
      },
    ],
    keyPoints: [
      "Big six: confirmation, anchoring, availability, attribution, sunk cost, halo.",
      "Awareness alone fails; structure works.",
      "Pre-commit criteria; seek disconfirmation; decide independently first.",
      "Test reasoning by symmetry: would it pass for the opposite conclusion?",
    ],
    quiz: [
      {
        q: "You keep a failing project alive because of years invested. Which bias?",
        options: ["Sunk cost", "Anchoring", "Halo effect", "Availability"],
        answer: 0,
        explain: "Rational choice looks forward at costs/benefits; sunk cost smuggles the unrecoverable past in.",
      },
      {
        q: "The most effective debiasing approach is…",
        options: [
          "Structural changes: pre-committed criteria, disconfirmation, independent estimates",
          "Memorizing bias names",
          "Being smarter",
          "Trusting your gut harder",
        ],
        answer: 0,
        explain: "Biases run automatically; process design intercepts them where willpower can't.",
      },
    ],
    assignment: "Audit one current commitment with kill criteria: write 'I will stop if ___ by ___'. Then find one piece of disconfirming evidence for a belief you hold.",
  },
  {
    id: "psy-dark-awareness",
    title: "Dark Psychology Awareness",
    level: "advanced",
    minutes: 16,
    xp: 55,
    summary: "Recognize exploitative patterns — gaslighting, love-bombing, triangulation, coercive control — strictly for defense.",
    sections: [
      {
        h: "Why study the dark side",
        body: [
          "This lesson exists for recognition and self-protection only. Understanding manipulation patterns is like learning what phishing emails look like: the knowledge defends you and the people you care about. Nothing here is a playbook — deploying these patterns against people is abuse, full stop, and the lesson's goal is that you can name it when you see it.",
          "Exploitative personalities (high narcissistic/psychopathic traits) are a minority, but their impact is outsized in relationships, workplaces and fraud. The pattern to memorize is not a diagnosis — you cannot diagnose people — but a trajectory: intense idealization → boundary testing → devaluation → control, with your confusion increasing at every stage.",
        ],
      },
      {
        h: "The named patterns",
        body: [
          "Gaslighting: systematic denial of your perception ('that never happened', 'you're too sensitive') until you outsource reality to the manipulator. Defense: contemporaneous records — a journal defeats memory-rewriting. Love-bombing: overwhelming early affection/attention that buys obligation and speed; defense: time — genuine bonds tolerate slow pace, manipulation cannot. Triangulation: manufacturing rivalry or using third parties ('everyone agrees you're the problem') to destabilize; defense: verify claims directly with the named parties.",
          "Coercive control: gradual isolation from friends/family, monitoring, financial dependence, punishment via withdrawal. The common thread of all four: your independent reality-testing, relationships and options shrink while the other's control grows. That direction of travel is the alarm — regardless of charm, apologies or explanations.",
        ],
      },
    ],
    keyPoints: [
      "Defense-only knowledge: naming patterns protects you and others.",
      "Trajectory: idealize → test boundaries → devalue → control.",
      "Gaslighting defense = written records; love-bombing defense = time.",
      "Watch direction of travel: your independence shrinking is the alarm.",
    ],
    quiz: [
      {
        q: "A partner repeatedly insists events you documented never happened. This pattern is…",
        options: ["Gaslighting — counter with contemporaneous records and outside perspective", "Normal forgetfulness", "A memory disorder in you", "Romantic intensity"],
        answer: 0,
        explain: "Systematic reality-denial aims to make you outsource perception; records anchor it.",
      },
      {
        q: "The common signature of all coercive patterns is…",
        options: [
          "Your independent options, relationships and reality-testing shrink over time",
          "Raised voices",
          "Obvious cruelty from day one",
          "Financial gifts",
        ],
        answer: 0,
        explain: "Control grows as your independence shrinks — the trajectory, not any single act, is diagnostic.",
      },
    ],
    assignment: "Write your three 'reality anchors': a journal habit, one trusted person you check perceptions with, and one non-negotiable boundary. These are your standing defenses.",
  },
  {
    id: "psy-manipulation",
    title: "Manipulation Recognition & Resistance",
    level: "advanced",
    minutes: 16,
    xp: 55,
    summary: "The six pressure levers — urgency, obligation, authority, scarcity, social proof, fear — and the counter-move for each.",
    sections: [
      {
        h: "Pressure has a fingerprint",
        body: [
          "Nearly all manipulation compresses your decision time or inflates your emotional load so you act before you think. The levers: artificial urgency ('today only'), manufactured obligation ('after all I've done'), borrowed authority ('experts agree'), scarcity ('two left'), social proof ('everyone's doing it'), and fear/guilt ('if you cared, you would'). Legitimate requests survive scrutiny and delay; manipulation degrades under both.",
          "The universal counter is the pause: 'I don't decide under time pressure. I'll get back to you.' Watch the response — respect for your pause is the single most informative test available. Manipulators escalate pressure precisely when you slow down, because slowness is their only real enemy.",
        ],
      },
      {
        h: "Counter-moves and scripts",
        body: [
          "Urgency → verify independently ('I'll call the bank myself'). Obligation → separate gratitude from compliance ('I appreciate the past; that doesn't decide this'). Authority → check the credential and the consensus, not the costume. Scarcity → ask 'scarce compared to what, verified how?' Social proof → 'who exactly, and do they have my interests?' Guilt → name it ('I notice the framing assumes caring means agreeing').",
          "Boundary scripts, pre-rehearsed so they survive adrenaline: 'No is a complete sentence.' 'I'm not discussing this while being pressured.' 'That doesn't work for me.' Broken-record technique: calmly repeat your position without new justifications — every fresh excuse you offer is a new handle to grab. And document patterns; single incidents argue, patterns decide.",
        ],
      },
    ],
    keyPoints: [
      "Manipulation = compressed time + inflated emotion.",
      "The pause is the universal counter; the reaction to it is the test.",
      "Each lever has a specific counter-move — rehearse them.",
      "Repeat your boundary without feeding new handles (broken record).",
    ],
    quiz: [
      {
        q: "'After everything I've done for you…' deploys which lever?",
        options: ["Manufactured obligation", "Scarcity", "Authority", "Social proof"],
        answer: 0,
        explain: "Past gifts are converted into present debt — separate gratitude from compliance.",
      },
      {
        q: "The most informative single test of a request's legitimacy is…",
        options: [
          "How the requester responds to your pause and independent verification",
          "How confident they sound",
          "How many people they cite",
          "How fast they talk",
        ],
        answer: 0,
        explain: "Legitimate requests tolerate delay and checking; manipulation attacks both.",
      },
      {
        q: "Why offer no new justifications when repeating a refusal?",
        options: [
          "Each new reason is a new handle for pressure to grab",
          "Reasons are rude",
          "It saves breath",
          "Silence is illegal",
        ],
        answer: 0,
        explain: "Broken-record works because argument needs handles — stop supplying them.",
      },
    ],
    assignment: "Rehearse aloud three boundary scripts until fluent. Then identify one pressure lever used on you this week and write its counter-move.",
  },
  {
    id: "psy-persuasion",
    title: "Persuasion Ethics & Deceptive Behavior",
    level: "advanced",
    minutes: 15,
    xp: 55,
    summary: "Ethical influence vs manipulation — the consent test — plus how deceptive accounts actually fail.",
    sections: [
      {
        h: "The consent line",
        body: [
          "Persuasion and manipulation use overlapping tools; the difference is structural. Ethical influence survives full disclosure: if the person could see exactly what you're doing and why, would they still endorse the process? 'I'll show you the evidence and let you decide' passes. 'I'll make you feel guilty so you can't say no' fails. Test every influence attempt — ads, sales, your own requests — against that question.",
          "Ethical persuasion toolkit: honest evidence, genuine mutual benefit, transparent incentives, easy exits, and time to decide. Cialdini's principles (reciprocity, commitment, social proof, authority, liking, scarcity) describe real human tendencies — using them to inform honest choices is craft; fabricating them (fake reviews, invented deadlines) is fraud wearing psychology's clothes.",
        ],
      },
      {
        h: "How deceptive accounts fail",
        body: [
          "Deception research (Vrij and others): lying is often more cognitively demanding, so accounts trend simpler, more rehearsed, and thinner on checkable detail. The productive moves are open-ended prompts, unexpected-but-fair questions ('what did the room sound like?'), and asking for the story in a different order — fabrications strain where memories flex. None of this is a gotcha machine; it is structured verification.",
          "Your protective posture: verify claims at their source, weight behavior over time above words in the moment, and remember the base rate — most people are mostly honest, so the goal is calibrated trust, not paranoia. Trust with verification beats both gullibility and cynicism.",
        ],
      },
    ],
    keyPoints: [
      "Consent test: would the process survive full disclosure?",
      "Fabricated social proof/scarcity = fraud, not persuasion.",
      "Deceptive accounts strain under open, unexpected, verifiable questions.",
      "Calibrated trust: verify sources, watch patterns, avoid paranoia.",
    ],
    quiz: [
      {
        q: "Which influence attempt passes the consent test?",
        options: [
          "'Here's the evidence and the trade-offs — take a day to decide'",
          "'Everyone signed already, you're the last'",
          "'This offer dies in 10 minutes' (invented)",
          "'If you trusted me you wouldn't ask questions'",
        ],
        answer: 0,
        explain: "It survives disclosure: evidence, transparency and an easy exit.",
      },
      {
        q: "A good verification question for a doubtful account is…",
        options: [
          "An open, unexpected, checkable detail ('what sounds were there?')",
          "'You're lying, aren't you?'",
          "'Were you wearing red?' (leading)",
          "A polygraph demand",
        ],
        answer: 0,
        explain: "Open + unexpected + verifiable strains fabrication without contaminating honest memory.",
      },
    ],
    assignment: "Run the consent test on three influence attempts you encounter today (ads count). Then draft one honest persuasive request of your own that passes it.",
  },
];
