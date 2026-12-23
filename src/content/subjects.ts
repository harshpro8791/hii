import type { Lesson } from "@/lib/types";

export const SUBJECT_LESSONS: Lesson[] = [
  {
    id: "sub-sci-method",
    title: "Science: The Method & Its Guardrails",
    level: "beginner",
    minutes: 13,
    xp: 30,
    summary: "Hypotheses, controls, replication and peer review — how knowledge earns its confidence.",
    sections: [
      { h: "The machinery", body: [
        "Science is organized skepticism: propose a falsifiable hypothesis, predict, test under controlled conditions, publish so others can attack it. Peer review is a first filter, not a truth stamp; replication is the real one. A single study is a data point — a replicated effect across independent teams is knowledge.",
        "Guardrails to recognize: control groups (what happens without the treatment), blinding (expectations can't leak into measurement), pre-registration (predictions locked before data), and effect sizes (a 'significant' result can still be tiny). Headlines routinely strip all four; your job is to ask for them back.",
      ]},
    ],
    keyPoints: ["Falsifiable prediction before data.", "Controls + blinding isolate the cause.", "Replication, not publication, is the truth filter.", "Ask for effect size, not just significance."],
    quiz: [
      { q: "A single published study is best treated as…", options: ["A data point awaiting replication", "Settled truth", "Definitely false", "An opinion"], answer: 0, explain: "Confidence accrues through independent replication, not one publication." },
      { q: "Pre-registration prevents…", options: ["Quietly changing predictions after seeing data", "Slow research", "Peer review", "Statistics"], answer: 0, explain: "Locking predictions first removes the freedom that manufactures false positives." },
    ],
    assignment: "Find one science headline. Identify: the claim, whether a control existed, the sample size, and one missing guardrail.",
  },
  {
    id: "sub-sci-energy",
    title: "Science: Energy, Entropy & Everyday Physics",
    level: "intermediate",
    minutes: 14,
    xp: 40,
    summary: "The two laws that explain engines, refrigerators, life and why your room gets messy.",
    sections: [
      { h: "Two laws, everything else", body: [
        "First law: energy is conserved — it changes form (chemical → kinetic → heat) but never appears or vanishes. Every 'free energy' machine dies on this law. Second law: in any real process, total entropy (dispersal of energy) increases — heat flows hot→cold, order needs work, and no engine converts heat to work perfectly.",
        "Life obeys both: organisms maintain local order by exporting entropy (eating low-entropy food, radiating heat). Your room, your notes and your habits disorder spontaneously; maintenance is the work input the second law demands. Physics is not metaphor here — it is the actual accounting.",
      ]},
    ],
    keyPoints: ["Energy changes form, never quantity.", "Entropy of the whole always rises in real processes.", "Local order is legal — paid for by work and exported heat.", "Maintenance is physics, not personal failure."],
    quiz: [
      { q: "A fridge cools its inside. Total entropy…", options: ["Still rises — the coils dump more disorder outside", "Decreases overall", "Is unchanged", "Becomes zero"], answer: 0, explain: "Local order inside is bought with greater disorder expelled outside." },
      { q: "'Free energy' machines fail because…", options: ["Energy cannot be created (first law)", "Engineers lack skill", "Magnets are weak", "Governments suppress them"], answer: 0, explain: "Conservation is the most tested law in physics — no exceptions found." },
    ],
    assignment: "Trace one energy chain in your home (e.g., battery → light → heat) and identify where the energy ends up.",
  },
  {
    id: "sub-phi-stoic",
    title: "Philosophy: Stoicism as Operating System",
    level: "beginner",
    minutes: 13,
    xp: 30,
    summary: "The control dichotomy, negative visualization, and amor fati — ancient tools with modern evidence behind them.",
    sections: [
      { h: "The core protocol", body: [
        "Epictetus's dichotomy: some things are up to us (judgments, intentions, actions), most are not (outcomes, reputation, weather, other people). Suffering multiplies when we invest identity in the second category. The practice: for every worry, split it into 'my part' and 'not my part', act on the first, release the second.",
        "Negative visualization: briefly imagining loss (of comfort, plans, even people) inoculates against shock and renews appreciation — a controlled dose, not rumination. Amor fati: treat what happens as material to work with. Modern CBT's cognitive restructuring descends directly from these moves; the Stoics were the first cognitive therapists.",
      ]},
    ],
    keyPoints: ["Split every worry: my part / not my part.", "Rehearse difficulty in controlled doses.", "Obstacle = material; the impediment advances action.", "CBT is Stoicism with a lab notebook."],
    quiz: [
      { q: "Which is 'up to you' in the Stoic sense?", options: ["Your judgment and next action", "The exam's difficulty", "Other people's opinions", "The traffic"], answer: 0, explain: "Invest in the controllable column; the rest is material, not identity." },
      { q: "Negative visualization is…", options: ["Brief, controlled rehearsal of loss to build resilience and gratitude", "Constant catastrophizing", "Pessimism as lifestyle", "Avoiding plans"], answer: 0, explain: "Dose and control distinguish it from rumination." },
    ],
    assignment: "Take your biggest current worry. Write two columns (my part / not my part), one action for column one, and read Meditations Book II in the Library.",
  },
  {
    id: "sub-phi-ethics",
    title: "Philosophy: Three Ways to Judge Right",
    level: "intermediate",
    minutes: 14,
    xp: 40,
    summary: "Consequences, duties, character — the three ethical lenses and how to use all three without paralysis.",
    sections: [
      { h: "The lenses", body: [
        "Consequentialism asks: what outcomes does this produce, for everyone affected? Deontology asks: what duty or rule does this honor or violate — would it be acceptable as a universal rule? Virtue ethics asks: what would a person of good character do, and what does this action make me?",
        "They disagree productively: lying to protect someone passes consequences, strains duty, and depends on character. The mature method is triangulation — run all three, note where they conflict, and treat conflict as a signal that the case needs more facts or a creative third option. One lens alone is ideology; three lenses is judgment.",
      ]},
    ],
    keyPoints: ["Consequences / duties / character — run all three.", "Conflict between lenses flags hard cases needing more thought.", "Universalizability: would everyone doing this be acceptable?", "Character is built by the marginal decision, not the dramatic one."],
    quiz: [
      { q: "'Would this be acceptable if everyone did it?' is the test of…", options: ["Deontology (universalizable duty)", "Consequentialism", "Virtue ethics", "Egoism"], answer: 0, explain: "Kant's universalizability check is the duty lens's sharpest tool." },
      { q: "The three lenses disagree on a case. Best move?", options: ["Treat it as a signal to gather facts and seek creative options", "Pick your favorite lens forever", "Flip a coin", "Ignore ethics"], answer: 0, explain: "Conflict is information — hard cases deserve more work, not less." },
    ],
    assignment: "Take one real recent decision. Write one paragraph per lens, then a verdict you'd defend publicly.",
  },
  {
    id: "sub-fin-budget",
    title: "Finance: Budgeting & the Savings Engine",
    level: "beginner",
    minutes: 13,
    xp: 30,
    summary: "The 50/30/20 frame, pay-yourself-first, and the honest month of tracking that changes everything.",
    sections: [
      { h: "The frame", body: [
        "50/30/20 is a starting scaffold: ~50% of income to needs, ~30% to wants, ~20% to saving and debt repayment. Adjust to reality (housing markets exist), but keep the third bucket non-negotiable — it is your future's salary. Pay yourself first: automate the transfer on payday; willpower at month-end always loses.",
        "Track one honest month, every expense, no judgment. Almost everyone finds a 10–20% leak — subscriptions, delivery fees, impulse micro-buys. The tracking itself changes behavior (the measurement effect); the data then lets you cut deliberately instead of guiltily.",
      ]},
    ],
    keyPoints: ["50/30/20 as scaffold, not scripture.", "Automate savings on payday — pay yourself first.", "One honest tracked month reveals the leaks.", "Cut deliberately from data, not from guilt."],
    quiz: [
      { q: "'Pay yourself first' means…", options: ["Automate saving before discretionary spending", "Buy yourself a gift monthly", "Spend first, save leftovers", "Avoid all wants"], answer: 0, explain: "The savings transfer happens on payday; the remainder is spendable without guilt." },
      { q: "The main value of tracking every expense for a month is…", options: ["Data reveals leaks and measurement itself improves behavior", "Tax deductions only", "It impresses friends", "Bank requirement"], answer: 0, explain: "You can't optimize what you've never measured — and measuring changes you." },
    ],
    assignment: "Set up (or sketch) your 50/30/20 split with real numbers, and start a one-month expense log today.",
  },
  {
    id: "sub-fin-compound",
    title: "Finance: Compounding & Risk",
    level: "intermediate",
    minutes: 14,
    xp: 40,
    summary: "Exponential growth, diversification, and the risk/return relationship nobody can cheat.",
    sections: [
      { h: "The eighth wonder", body: [
        "Compounding: returns earn returns. €100/month at 7% for 30 years ≈ €122,000 — most of it growth, not deposits. Time is the dominant variable: starting at 25 vs 35 roughly halves the final pot for the same monthly amount. The Rule of 72 (72 ÷ rate ≈ doubling years) makes the math instant.",
        "Risk and return are welded together: anything promising high returns with 'no risk' is fraud or misunderstanding. Diversification (many uncorrelated holdings, e.g., broad index funds) removes single-company risk but never market risk. Time in the market beats timing the market because the best days cluster near the worst — miss ten of them and decades of returns evaporate.",
      ]},
    ],
    keyPoints: ["Compounding's dominant input is time — start early.", "Rule of 72 for instant doubling estimates.", "High return + no risk = fraud signature.", "Diversify broadly; stay invested; ignore the noise."],
    quiz: [
      { q: "Same monthly amount, starting 10 years earlier, ends roughly…", options: ["Dramatically larger — time dominates compounding", "Slightly larger", "Identical", "Smaller"], answer: 0, explain: "Exponentials back-load their fireworks; the early decade does the heaviest lifting." },
      { q: "'Guaranteed 30% returns, zero risk' is…", options: ["A fraud signature — risk and return are inseparable", "A great deal", "Normal in bull markets", "Bank standard"], answer: 0, explain: "The claim violates the most basic relationship in finance." },
    ],
    assignment: "Compute your own Rule-of-72 doubling time and one 30-year projection at 7%. Note: education, not personalized advice.",
  },
  {
    id: "sub-tech-internet",
    title: "Technology: How the Internet Actually Works",
    level: "beginner",
    minutes: 13,
    xp: 30,
    summary: "Packets, DNS, servers, encryption — the five-minute mental model behind every click.",
    sections: [
      { h: "The journey of a click", body: [
        "You type a name; DNS (the internet's phone book) resolves it to an IP address. Your request splits into packets that hop across routers to a server, which assembles them and responds — this academy's own pages travel exactly that road. TCP reassembles and re-requests lost packets; HTTPS wraps the whole exchange in encryption so intermediaries see addresses, not content.",
        "The stack mental model: physical links → IP (addressing) → TCP (reliable delivery) → TLS (encryption) → HTTP (the web's language) → the app. Every internet mystery ('why is it slow?', 'is it safe?') becomes tractable when you ask which layer is failing or protecting you.",
      ]},
    ],
    keyPoints: ["DNS translates names to addresses.", "Packets + routers; TCP reassembles reliably.", "HTTPS encrypts content, not destinations.", "Debug by layers: which one is failing?"],
    quiz: [
      { q: "DNS's job is…", options: ["Translating domain names into IP addresses", "Encrypting traffic", "Storing websites", "Blocking ads"], answer: 0, explain: "It's the phone book — names in, addresses out." },
      { q: "On HTTPS, your network provider can still see…", options: ["Which site you visit (destination), not the content", "Everything you type", "Nothing at all", "Your passwords"], answer: 0, explain: "Encryption hides content; addressing metadata remains visible — know the limit." },
    ],
    assignment: "Run one traceroute (or read about one) to a favorite site and count the hops. Identify DNS, TCP and TLS in your browser's dev-tools network tab.",
  },
  {
    id: "sub-tech-data",
    title: "Technology: Data, Algorithms & AI Literacy",
    level: "intermediate",
    minutes: 14,
    xp: 40,
    summary: "What algorithms are, what machine learning actually does, and how to read AI claims without hype.",
    sections: [
      { h: "From recipes to learning", body: [
        "An algorithm is a precise recipe: input → steps → output. Machine learning flips it: give examples of inputs and desired outputs, and let optimization find the recipe (a model). Modern AI systems are enormous pattern-compressors trained on data — powerful, but their errors are pattern-errors: confident, fluent, and sometimes wrong in ways humans rarely are.",
        "Literacy checklist for any AI claim: what data was it trained on (and whose is missing)? What is it optimized to do (engage you? be accurate?)? What are its failure modes? Where does a human check the output? This platform's own coach is transparent about exactly this: a deterministic engine over your real data, with an optional language-model upgrade you configure yourself.",
      ]},
    ],
    keyPoints: ["Algorithm = recipe; ML = recipe found from examples.", "AI errors are confident pattern-errors — verify outputs.", "Ask: training data, objective, failure modes, human check.", "Optimization targets (engagement vs accuracy) shape everything."],
    quiz: [
      { q: "Machine learning differs from classic programming because…", options: ["The steps are learned from examples rather than hand-written", "It never makes errors", "It needs no data", "It's always conscious"], answer: 0, explain: "Optimization over examples finds the recipe — with all the biases of those examples." },
      { q: "A feed algorithm optimized for engagement will tend to…", options: ["Show what keeps you watching, not what's true or good for you", "Prioritize accuracy", "Randomize content", "Ignore your behavior"], answer: 0, explain: "Systems deliver their objective — know the objective, predict the behavior." },
    ],
    assignment: "Pick one app you use daily. Write: its likely optimization target, its data source, and one failure mode you've personally seen.",
  },
  {
    id: "sub-com-listen",
    title: "Communication: Listening as a Skill",
    level: "beginner",
    minutes: 12,
    xp: 30,
    summary: "The four listening levels and the paraphrase habit that upgrades every relationship.",
    sections: [
      { h: "Four levels", body: [
        "Level 1: downloading (hearing what confirms what you already think). Level 2: factual (noticing new data, including disagreement). Level 3: empathic (sensing the feeling and perspective behind the words). Level 4: generative (listening so well that new ideas emerge between you). Most conversations never leave level 1; the upgrade is deliberate.",
        "The mechanical upgrade: paraphrase before responding ('so the issue is X because Y — right?'), ask one open question before giving one opinion, and tolerate two seconds of silence — people's second sentences carry their real point. These are trainable reps, exactly like the Detective Academy's cognitive interview, applied to daily life.",
      ]},
    ],
    keyPoints: ["Four levels: downloading → factual → empathic → generative.", "Paraphrase before responding.", "One open question before one opinion.", "Silence invites the second, truer sentence."],
    quiz: [
      { q: "Hearing only what confirms your view is…", options: ["Level 1 — downloading", "Empathic listening", "Generative listening", "Active listening"], answer: 0, explain: "The default level; recognizing it in yourself is the first rep." },
      { q: "Why wait two seconds before replying?", options: ["People's real point often arrives in the second sentence", "It's polite theater", "To seem busy", "Silence is awkward"], answer: 0, explain: "The pause is an invitation — most substance hides behind the first sentence." },
    ],
    assignment: "In your next three conversations: paraphrase once, ask one open question before any opinion, and allow one 2-second silence. Log what changed.",
  },
  {
    id: "sub-com-feedback",
    title: "Communication: Giving & Receiving Feedback",
    level: "intermediate",
    minutes: 13,
    xp: 40,
    summary: "Situation-Behavior-Impact, the wrong-spotting reflex, and turning criticism into data.",
    sections: [
      { h: "Giving: SBI", body: [
        "Feedback fails when it attacks identity ('you're careless') instead of describing reality. SBI: Situation (Tuesday's review), Behavior (the figures were unverified), Impact (we presented a wrong number and lost trust). Specific, observable, consequential — and followed by a genuine question: 'what got in the way?'",
        "Receiving: the first reflex is wrong-spotting — finding the 10% inaccurate to dismiss the 90% useful. Counter it mechanically: thank, paraphrase ('so the impact was X'), separate the signal from the delivery, then decide what to do. You can reject tone and still keep data. Feedback is the cheapest coaching in existence; don't pay for pride with it.",
      ]},
    ],
    keyPoints: ["SBI: situation, behavior, impact — never identity.", "Ask 'what got in the way?' after impact.", "Wrong-spotting kills learning — separate signal from delivery.", "Paraphrase feedback before judging it."],
    quiz: [
      { q: "Which is well-formed feedback?", options: ["'In Tuesday's review, the unverified figure cost us trust — what got in the way?'", "'You're careless'", "'Everyone thinks you're sloppy'", "'Do better'"], answer: 0, explain: "Situation, observable behavior, impact, open question — no identity attack." },
      { q: "Wrong-spotting is…", options: ["Dismissing useful feedback because part of it is inaccurate", "Being wrong", "Spotting others' errors", "A proofreading method"], answer: 0, explain: "The 10% flaw becomes an excuse to discard the 90% signal — name it and disarm it." },
    ],
    assignment: "Write one SBI feedback you owe someone (deliver it if appropriate). Then recall recent criticism of you and extract its signal, ignoring delivery.",
  },
  {
    id: "sub-learn-spacing",
    title: "Learning Science: Memory & Forgetting",
    level: "beginner",
    minutes: 13,
    xp: 30,
    summary: "The forgetting curve, desirable difficulties, and why effortful study feels worse but works better.",
    sections: [
      { h: "The curve and the counter", body: [
        "Ebbinghaus measured it: without review, most new material fades within days, fastest at first. Spaced review at expanding intervals (1, 3, 7, 21 days) flattens the curve — each successful retrieval buys a longer interval. The platform's revision reminders implement this; your job is to actually retrieve before re-reading.",
        "Desirable difficulties: conditions that slow acquisition often improve retention — spacing, interleaving, testing, varied contexts. Fluency (re-reading smoothly) feels like learning and mostly isn't; effort (struggling to recall) feels like failure and mostly is learning. Calibrate your study feelings accordingly: trust the struggle, distrust the glide.",
      ]},
    ],
    keyPoints: ["Forgetting is fastest immediately — review early, then expand.", "Retrieval buys longer intervals than re-reading.", "Desirable difficulties: slow now, durable later.", "Fluency ≠ learning; effort ≈ learning."],
    quiz: [
      { q: "Which session builds more durable memory?", options: ["Struggling to recall with the book closed, then checking", "Smooth re-reading of highlights", "Watching a video twice", "Copying notes neatly"], answer: 0, explain: "Retrieval effort is the strengthening event; fluency is mostly illusion." },
      { q: "The forgetting curve is steepest…", options: ["Right after learning", "After a year", "It's flat", "Before learning"], answer: 0, explain: "Most loss happens in the first days — hence the early first review." },
    ],
    assignment: "Schedule reviews (1/3/7/21 days) for your three most recent completed lessons. Do today's due retrievals closed-book.",
  },
  {
    id: "sub-learn-transfer",
    title: "Learning Science: Practice That Transfers",
    level: "advanced",
    minutes: 14,
    xp: 55,
    summary: "Deliberate practice, interleaving, and the transfer problem — why gym-strength doesn't automatically become skill.",
    sections: [
      { h: "Deliberate practice", body: [
        "Ericsson's recipe: a specific sub-skill just beyond current ability, full concentration, immediate feedback, repetition with correction. Hours alone don't predict mastery — the structure of the hours does. This academy's quizzes, puzzle lines and game scores exist to supply the feedback term; your job is the edge-of-ability term.",
        "Transfer is narrow by default: chess puzzles improve puzzle-spotting until you interleave and play real games; math drills improve drills until problems vary context. Force transfer deliberately — mix problem types, change conditions, and always end practice with a 'real' performance (a game, a conversation, a piece played through). Train components, then integrate; never only components.",
      ]},
    ],
    keyPoints: ["Deliberate practice = edge sub-skill + focus + feedback + correction.", "Hours ≠ mastery; structure of hours = mastery.", "Transfer is narrow unless forced via interleaving and variety.", "End every practice block with a real performance."],
    quiz: [
      { q: "The defining ingredient of deliberate practice is…", options: ["Targeted sub-skills at the edge of ability with feedback", "Total hours", "Enjoyment", "Talent"], answer: 0, explain: "Structure, not volume — comfortable repetition plateaus." },
      { q: "To make puzzle skill transfer to real games, you must…", options: ["Interleave types and play real games regularly", "Only do more puzzles", "Memorize solutions", "Avoid games until perfect"], answer: 0, explain: "Transfer must be trained — components plus integration." },
    ],
    assignment: "Redesign one practice habit: name the edge sub-skill, the feedback source, and the weekly 'real performance' that integrates it.",
  },
];
