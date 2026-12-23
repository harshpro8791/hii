import type { QuizQ } from "@/lib/types";

export type DailySkill = {
  id: string;
  title: string;
  tag: string;
  minutes: number;
  intro: string;
  explanation: string[];
  examples: string[];
  material: string[];
  assignment: string;
  quiz: QuizQ[];
};

export const DAILY_SKILLS: DailySkill[] = [
  {
    id: "skill-communication",
    title: "Clear Communication",
    tag: "Life Skill",
    minutes: 15,
    intro: "Communication is the transfer of meaning, not just words. Today you learn to make your message impossible to misunderstand.",
    explanation: [
      "Most communication failures happen because the sender assumes context the receiver does not have. A clear message answers three questions before they are asked: What is this about? Why does it matter? What should happen next? Structure every important message — email, request, explanation — around those three answers.",
      "Active listening is the other half of the skill. Before responding, restate the other person's point in your own words: 'So you're saying the deadline moved because the supplier slipped — is that right?' This single habit prevents the majority of misunderstandings and signals respect.",
      "Finally, match the channel to the message. Quick facts travel well in text; emotionally loaded or ambiguous topics need voice or face-to-face, where tone and expression carry half the meaning. Choosing the wrong channel is itself a communication error.",
    ],
    examples: [
      "Instead of 'Can you send the thing?', write 'Can you send the Q3 budget spreadsheet by 3pm? I need it for the 4pm review.' — subject, deadline, reason.",
      "In a disagreement, paraphrase first: 'You feel the plan is rushed because testing was skipped.' Only then present your view.",
      "A manager who switches a tense email thread to a 10-minute call resolves in minutes what 20 emails escalated.",
    ],
    material: [
      "Practice framework: BLUF (Bottom Line Up Front) — used in military and executive writing.",
      "Free resource: Khan Academy's 'Communicating effectively' style guides and Toastmasters' public tips library.",
      "Book (public domain): 'How to Win Friends and Influence People' summaries; Dale Carnegie's principles on listening.",
    ],
    assignment: "Rewrite one message you plan to send today using the What / Why / Next structure, and paraphrase one person's point back to them before replying.",
    quiz: [
      {
        q: "What is the most reliable first move when you disagree with someone?",
        options: ["Restate their point in your own words", "Speak louder to be clear", "Change the subject", "Send a longer email"],
        answer: 0,
        explain: "Paraphrasing verifies you actually understood and lowers defensiveness before you respond.",
      },
      {
        q: "Which message is clearest?",
        options: [
          "'Send the Q3 sheet by 3pm for the 4pm review'",
          "'Send it soon'",
          "'We should talk about the thing'",
          "'ASAP please'",
        ],
        answer: 0,
        explain: "Specific object, deadline and purpose remove all guesswork.",
      },
    ],
  },
  {
    id: "skill-time-management",
    title: "Time Management",
    tag: "Productivity",
    minutes: 15,
    intro: "You cannot manage time — it passes anyway. You manage attention and commitments. Today: the three tools that actually work.",
    explanation: [
      "Tool one: the Eisenhower matrix. Every task is urgent or not, important or not. Important-but-not-urgent work (training, study, health, planning) is what builds your future, and it is exactly what urgency crowds out. Schedule it first, before the day fills with other people's priorities.",
      "Tool two: time blocking. A to-do list without a calendar is a wish list. Give each priority a concrete block with a start and end. Blocks create honest constraints — you can see that four 'quick tasks' actually consume the whole morning.",
      "Tool three: the two-minute rule and single-tasking. If something takes under two minutes, do it now; otherwise capture it in one trusted list. When working a block, close every other tab. Task-switching costs several minutes of re-focus each time; 'multitasking' is mostly paying that cost repeatedly.",
    ],
    examples: [
      "A student blocks 7:00–7:45 for chess tactics before school — important, never urgent, now guaranteed.",
      "An inbox of 40 emails: 12 get two-minute replies immediately, 6 become calendar blocks, the rest are archived.",
      "Checking messages 'just once' mid-block costs ~5 minutes of refocus; four checks quietly delete 20 productive minutes.",
    ],
    material: [
      "Read: Eisenhower's urgent/important principle (free summaries of 'The 7 Habits', habit 3).",
      "Technique: Pomodoro — 25 minutes focused, 5 minutes rest; use the Meditation timer here as a focus timer.",
      "Tool: any plain calendar; the discipline is blocking, not the app.",
    ],
    assignment: "Time-block tomorrow tonight: place your most important non-urgent task in a named 45-minute block before anything else.",
    quiz: [
      {
        q: "Which quadrant builds long-term mastery?",
        options: ["Important, not urgent", "Urgent, not important", "Urgent and important", "Neither"],
        answer: 0,
        explain: "Skill, health and planning pay off later, so they must be scheduled proactively.",
      },
      {
        q: "Why does single-tasking beat multitasking?",
        options: [
          "Every switch costs minutes of re-focus",
          "It looks more professional",
          "Multitasking uses more electricity",
          "It doesn't — multitasking is faster",
        ],
        answer: 0,
        explain: "Attention residue: part of your mind stays on the previous task after each switch.",
      },
    ],
  },
  {
    id: "skill-photography",
    title: "Photography Fundamentals",
    tag: "Creative",
    minutes: 20,
    intro: "A camera records light; a photographer arranges attention. Today you learn the three decisions behind every strong photo.",
    explanation: [
      "Decision one: composition. Place your subject off-center using the rule of thirds — imagine a 3×3 grid and put key elements on the intersections. Remove everything from the frame that does not serve the subject. Beginners add elements; photographers subtract them.",
      "Decision two: light. Soft light (overcast sky, window shade) flatters faces and detail; hard light (midday sun) creates drama and strong shadows. The hour after sunrise and before sunset gives warm, directional light. Turn your subject toward the light source, not away.",
      "Decision three: moment and story. A technically perfect photo of nothing is still nothing. Ask 'what is happening here, and what do I want the viewer to feel?' then wait, move, or frame until the answer is visible. Perspective changes meaning: shoot from low for power, from high for context.",
    ],
    examples: [
      "Portrait by a window: subject at a grid intersection, soft light on the face, plain background — three decisions, one strong image.",
      "A street photo improves dramatically when you crouch: the low angle makes an ordinary puddle reflection the subject.",
      "Group photo at noon fails (harsh shadows under eyes); moving the group into open shade fixes it without any settings change.",
    ],
    material: [
      "Free course: 'Exposure triangle' lessons on any photography fundamentals site (aperture, shutter, ISO).",
      "Practice: your phone camera has a thirds grid — enable it in settings.",
      "Study: look at 10 photos you admire and mark where the subject sits in the frame.",
    ],
    assignment: "Take 9 photos of one ordinary object: 3 compositions × 3 lighting directions. Pick your best and write one sentence on why it works.",
    quiz: [
      {
        q: "The rule of thirds suggests placing your subject…",
        options: ["On grid intersections", "Always dead center", "At the very edge", "Outside the frame"],
        answer: 0,
        explain: "Off-center placement creates visual tension and natural eye movement.",
      },
      {
        q: "Best light for a flattering portrait?",
        options: ["Soft window or shade light", "Direct noon sun", "Camera flash in a mirror", "Total darkness"],
        answer: 0,
        explain: "Large, diffuse sources wrap the face and avoid harsh shadows.",
      },
    ],
  },
  {
    id: "skill-critical-thinking",
    title: "Critical Thinking",
    tag: "Mind",
    minutes: 15,
    intro: "Critical thinking is the discipline of asking 'how do we know?' before 'what do we believe?' — including about your own beliefs.",
    explanation: [
      "Separate claim from evidence. Every assertion hides a structure: a conclusion supported (or not) by reasons. When you read anything persuasive, rewrite it as 'Claim: … Evidence: …' and the gaps become visible. Anecdotes, confidence and repetition are not evidence.",
      "Check the alternative explanations. A correlation (ice cream sales and drowning both rise in summer) usually has a third factor (heat). Before accepting a cause, list at least two other explanations that fit the same facts. The habit of generating alternatives is the single strongest debiasing tool known.",
      "Steel-man before you disagree. Restate the opposing view in its strongest honest form — if you cannot, you do not yet understand it. Then attack that version, not a caricature. This protects you from winning arguments against positions nobody holds, which is the most common failure of smart people.",
    ],
    examples: [
      "'Successful people wake at 5am, so waking at 5am causes success' ignores that millions wake at 5am without becoming successful — survivorship bias.",
      "A headline says coffee 'doubles' a rare risk: 1 in a million to 2 in a million. Relative vs absolute numbers change the meaning entirely.",
      "Before believing a viral story, ask: what would I expect to see if it were false? Usually: exactly the same screenshot.",
    ],
    material: [
      "Free: 'Your Logical Fallacy Is' — a catalog of common fallacies with examples.",
      "Concept list: confirmation bias, base rates, survivorship bias, correlation vs causation.",
      "Practice: the Detective Academy's evidence-analysis cases apply exactly this skill.",
    ],
    assignment: "Find one claim online today. Write its claim/evidence structure and two alternative explanations. Keep it in your notes.",
    quiz: [
      {
        q: "Two things correlate. What should you do first?",
        options: [
          "Look for third factors and alternative explanations",
          "Assume the first causes the second",
          "Assume it's a coincidence",
          "Share it immediately",
        ],
        answer: 0,
        explain: "Correlation is a prompt to investigate, not a conclusion.",
      },
      {
        q: "Steel-manning means…",
        options: [
          "Restating the opposing view at its strongest",
          "Attacking the weakest version of it",
          "Avoiding all disagreement",
          "Agreeing with everything",
        ],
        answer: 0,
        explain: "You can only fairly evaluate a position you can accurately reconstruct.",
      },
    ],
  },
  {
    id: "skill-financial-literacy",
    title: "Financial Literacy",
    tag: "Life Skill",
    minutes: 20,
    intro: "Money skills are arithmetic plus behavior. Today: the four numbers that govern every financial life.",
    explanation: [
      "Number one: your savings rate — the share of income you keep. It matters more than investment returns for the first decade of any financial life. Spending less than you earn is the entire foundation; everything else is optimization. Track one month of spending honestly and most people find 10–20% leaking unnoticed.",
      "Number two: the emergency buffer — 3 to 6 months of essential expenses in instantly accessible savings. It converts disasters into inconveniences and prevents the debt spiral that starts with one unexpected bill.",
      "Numbers three and four: interest you pay versus interest you earn. High-interest debt (credit cards) compounds against you at 20–40% a year; broad, low-cost index investing has historically compounded for you at roughly 7–10% before inflation. Paying off a 25% debt is a guaranteed 25% return. Compound interest is the same mathematics in both directions — the difference is which side of it you stand on.",
    ],
    examples: [
      "Saving 15% of a modest income for 30 years beats saving 5% of a large one — the rate is the lever you control.",
      "A €1,000 credit-card balance at 24% costs €240/year; the same €1,000 invested at 8% earns €80. Direction matters.",
      "Rule of 72: divide 72 by the annual rate to estimate doubling time. At 8%, money doubles roughly every 9 years.",
    ],
    material: [
      "Free: Khan Academy 'Personal Finance' — interest, debt, budgeting units.",
      "Concept: pay yourself first — automate savings on payday, spend what remains.",
      "Note: this is general education, not individualized financial advice.",
    ],
    assignment: "Write down your four numbers: savings rate, months of buffer, highest interest you pay, and where your savings sit. Plan one improvement.",
    quiz: [
      {
        q: "What is usually the highest-return move for someone with credit-card debt?",
        options: ["Paying off the high-interest debt", "Buying individual stocks", "A savings account at 1%", "Waiting"],
        answer: 0,
        explain: "Eliminating a 20%+ interest cost is a guaranteed return no investment can promise.",
      },
      {
        q: "The Rule of 72 estimates…",
        options: ["Years to double money at a given rate", "Your tax bracket", "Monthly expenses", "Credit score"],
        answer: 0,
        explain: "72 ÷ annual growth rate ≈ doubling time in years.",
      },
    ],
  },
  {
    id: "skill-public-speaking",
    title: "Public Speaking",
    tag: "Communication",
    minutes: 15,
    intro: "Glossophobia is common and trainable. The secret: audiences want you to succeed, and structure beats talent.",
    explanation: [
      "Structure first. Every talk is three moves: hook (a question, story or surprising fact in the first 15 seconds), body (three points maximum, each with one example), close (one sentence the audience should remember). Write that one sentence first — it is your destination; the talk is the route.",
      "Rehearse out loud, standing, at full volume — silently reading your notes trains nothing. Record yourself once on your phone; the second recording is always dramatically better. Practice the first 30 seconds until it is automatic, because nerves peak at the start and a rehearsed opening carries you through.",
      "Physiology: nervousness and excitement are the same arousal state with different labels. Slow your exhale (out longer than in), plant your feet, and pause instead of saying 'um' — silence reads as confidence. Look at one friendly face at a time for a full sentence, then move; scanning the room helps nobody.",
    ],
    examples: [
      "A best-man speech that opens with a 20-second story beats one that opens with 'I'm not good at speeches'.",
      "A student explains a project in 3 points with 1 example each — the audience remembers all three a week later.",
      "Replacing every 'um' with a half-second pause makes the same speaker sound twice as authoritative.",
    ],
    material: [
      "Free: Toastmasters' public speaking tips; TED's 'The science of stage fright' articles.",
      "Drill: 60-second impromptu talks on random objects — record, review, repeat.",
      "Framework: Tell them what you'll say, say it, tell them what you said.",
    ],
    assignment: "Record a 60-second talk explaining today's skill to a friend. Re-record it once with a stronger first sentence.",
    quiz: [
      {
        q: "What should you write first when preparing a talk?",
        options: ["The one sentence people should remember", "The jokes", "The slide deck", "The acknowledgements"],
        answer: 0,
        explain: "The closing message is the destination; everything else is route planning.",
      },
      {
        q: "The best replacement for filler words is…",
        options: ["A deliberate pause", "Speaking faster", "More filler words", "Reading your notes aloud"],
        answer: 0,
        explain: "Silence projects confidence and gives the audience time to absorb the point.",
      },
    ],
  },
  {
    id: "skill-creative-writing",
    title: "Creative Writing",
    tag: "Creative",
    minutes: 20,
    intro: "Writing is thinking made visible. Today: the three habits that turn blank pages into living prose.",
    explanation: [
      "Habit one: write badly on purpose. The first draft's only job is to exist. Perfectionism at draft stage is like editing a sculpture before the clay is on the table. Give yourself permission to write the clumsy version — you cannot revise a blank page, and revision is where quality actually comes from.",
      "Habit two: concrete over abstract. 'She was nervous' tells; 'she re-tied her already-tied shoelace' shows. Specific sensory detail is the difference between a report and an experience. When a sentence feels flat, replace one abstract word with something you can see, hear or touch.",
      "Habit three: read like a carpenter. When a passage moves you, stop and ask how it was built — sentence length, word choice, what was left out. Copy great paragraphs by hand (the calligraphy desk is perfect for this). Copying teaches rhythm the way scales teach musicians.",
    ],
    examples: [
      "Before: 'The room was scary.' After: 'The wallpaper had peeled into long strips that moved when the heater breathed.'",
      "A 100-word story with one concrete image outperforms 500 words of adjectives.",
      "Hemingway's six-word story — 'For sale: baby shoes, never worn.' — works because the reader builds the tragedy themselves.",
    ],
    material: [
      "Free: 'Bird by Bird' summaries (Anne Lamott) on drafts; Purdue OWL creative writing guides.",
      "Exercise: morning pages — 10 minutes of unfiltered writing before checking any screen.",
      "Public domain reading: read one Sherlock Holmes opening on the Library shelf and study how Doyle establishes a scene.",
    ],
    assignment: "Write a 100-word scene about an ordinary place, using exactly three concrete sensory details and zero adjectives like 'nice' or 'beautiful'.",
    quiz: [
      {
        q: "The first draft's job is to…",
        options: ["Exist", "Be perfect", "Impress critics", "Be published"],
        answer: 0,
        explain: "Revision creates quality, but only raw material can be revised.",
      },
      {
        q: "Which sentence 'shows' rather than 'tells'?",
        options: [
          "'He checked the locked door a third time.'",
          "'He was anxious.'",
          "'He had feelings.'",
          "'It was a tense moment.'",
        ],
        answer: 0,
        explain: "Observable action lets readers infer the emotion themselves — stronger and more believable.",
      },
    ],
  },
  {
    id: "skill-problem-solving",
    title: "Structured Problem-Solving",
    tag: "Mind",
    minutes: 15,
    intro: "Most people jump from problem to solution. Experts insert two steps in between — and that is the entire difference.",
    explanation: [
      "Step one: define the problem in one written sentence, including what 'solved' looks like. 'My laptop is slow' is a complaint; 'Boot time exceeds 3 minutes; I need it under 1' is a problem. Vague problems produce vague solutions. If you cannot write the sentence, you do not understand the problem yet.",
      "Step two: decompose. Break the problem into parts and find which part actually carries the failure. Ask 'why' five times to move from symptom to root cause: slow boot → many startup programs → installed by default → never reviewed → no maintenance routine. Fixing the root (the routine) prevents recurrence; fixing the symptom repeats forever.",
      "Step three: generate at least three candidate solutions before choosing one. The first idea is anchored by habit; the third is where creativity starts. Then test the cheapest candidate first, measure against your definition of solved, and keep or discard. This loop — define, decompose, options, test — is the same in debugging, detective work and life.",
    ],
    examples: [
      "'I keep missing workouts' → root cause: sessions scheduled at your lowest-energy hour. Solution: move the block, not your willpower.",
      "A recipe fails twice: instead of a new recipe, isolate variables — same recipe, one change at a time (oven temp, then pan).",
      "Debugging code and diagnosing a slow morning both follow define → decompose → hypothesize → test.",
    ],
    material: [
      "Framework: the 5 Whys (Toyota production system) — free explanations everywhere.",
      "Concept: MECE — break problems into Mutually Exclusive, Collectively Exhaustive parts.",
      "Practice: the Mind Academy's logic games train the decomposition muscle directly.",
    ],
    assignment: "Take one recurring annoyance in your life. Write the one-sentence problem, five whys, and three candidate fixes. Test the cheapest today.",
    quiz: [
      {
        q: "Why generate three solutions before choosing?",
        options: [
          "The first idea is anchored by habit; options reveal better paths",
          "Three is a lucky number",
          "To impress others",
          "It's required by law",
        ],
        answer: 0,
        explain: "Option generation breaks fixation on the first, most familiar answer.",
      },
      {
        q: "The 5 Whys technique moves you from…",
        options: ["Symptom to root cause", "Cause to symptom", "Easy to hard", "Writing to speaking"],
        answer: 0,
        explain: "Each 'why' peels one layer, so fixes stop the recurrence instead of the instance.",
      },
    ],
  },
  {
    id: "skill-learning-techniques",
    title: "How to Learn Anything",
    tag: "Meta-Skill",
    minutes: 15,
    intro: "Learning is itself a skill. Today: the three evidence-backed techniques that make every other lesson on this platform stick.",
    explanation: [
      "Technique one: retrieval practice. Re-reading feels productive but barely works; pulling information out of memory strengthens it. After any lesson, close it and write or say everything you remember, then check. The quizzes in every academy here exist for exactly this reason — struggle during recall is the feeling of learning happening.",
      "Technique two: spaced repetition. Memory decays on a predictable curve; reviewing just before you would forget flattens it. Review new material after 1 day, then 3, then 7, then 21. The platform's revision reminders and your mission history support this rhythm — revisit completed lessons on that schedule.",
      "Technique three: interleaving and elaboration. Mixing related problem types (forks and pins in chess, different equations in math) beats blocking one type repeatedly, because real problems don't announce their category. And explain each new idea in your own words connected to something you already know — 'this is like X except Y'. Understanding is a network, not a list.",
    ],
    examples: [
      "Students who self-test score dramatically higher than re-readers with identical study time — the testing effect is one of the most replicated findings in psychology.",
      "Chess tactics trained interleaved (random puzzle types) transfer to real games better than 20 forks in a row.",
      "Explaining compound interest as 'a snowball that rolls downhill' is elaboration — it hooks new knowledge onto old.",
    ],
    material: [
      "Free course: 'Learning How to Learn' (Barbara Oakley) — audit free on Coursera.",
      "Book summary: 'Make It Stick' — retrieval, spacing, interleaving.",
      "Tool: this platform's quiz scores are your retrieval signal; below 70% means schedule a review.",
    ],
    assignment: "Pick any lesson you completed before today. Without opening it, write everything you remember for 3 minutes, then check what you missed.",
    quiz: [
      {
        q: "Which study method builds the strongest memory?",
        options: ["Self-testing with the material closed", "Re-reading highlights", "Listening passively", "Copying notes verbatim"],
        answer: 0,
        explain: "Retrieval — the effortful pull from memory — is what strengthens the trace.",
      },
      {
        q: "A good spaced-repetition schedule reviews material after…",
        options: ["1, 3, 7, 21 days", "10 minutes only", "One year", "Never — once is enough"],
        answer: 0,
        explain: "Expanding intervals catch memory just before decay, flattening the forgetting curve.",
      },
    ],
  },
  {
    id: "skill-general-knowledge",
    title: "Building General Knowledge",
    tag: "Knowledge",
    minutes: 15,
    intro: "General knowledge is not trivia — it is the scaffolding that new information attaches to. Here is how to build it deliberately.",
    explanation: [
      "Build frameworks before facts. A fact without a hook is forgotten in hours; a fact inside a structure lasts. Learn the skeleton of each domain first: history as timelines of causes, geography as maps and trade routes, science as a handful of governing principles. Then every new fact has an address to live at.",
      "Use the Feynman technique to find fake knowledge: explain a topic as if to a 12-year-old, on paper, without jargon. Every place you stumble or hide behind a technical word is a genuine gap. Return to the source for exactly that gap, then re-explain. Understanding you can simplify is understanding you own.",
      "Connect across domains on purpose. The printing press explains the Reformation; compound interest explains both finance and habit formation; evolution explains markets and ideas. One deep connection is worth fifty isolated facts, and it is what makes knowledge feel like wisdom rather than a quiz show.",
    ],
    examples: [
      "Instead of memorizing 30 dates, learn why empires rise (trade, technology, institutions) — the dates then arrange themselves.",
      "Explaining 'inflation' as 'more money chasing the same bread' reveals whether you actually understand it.",
      "Reading one science article and one history article a week produces a connected map within a year.",
    ],
    material: [
      "Free: CrashCourse world history and science playlists; Khan Academy breadth courses.",
      "Library: 'The Art of War' and 'Meditations' on your shelf are framework books, not fact books.",
      "Habit: one 'why' question per day, researched to a real answer.",
    ],
    assignment: "Choose one topic you 'know'. Explain it on paper for a 12-year-old, mark every stumble, and repair the biggest gap.",
    quiz: [
      {
        q: "The Feynman technique reveals gaps by…",
        options: [
          "Forcing a jargon-free explanation",
          "Memorizing definitions",
          "Highlighting textbooks",
          "Watching more videos",
        ],
        answer: 0,
        explain: "Simplification is impossible without understanding; stumbles mark real gaps.",
      },
      {
        q: "Why learn frameworks before facts?",
        options: [
          "Facts need structures to attach to, or they're forgotten",
          "Facts are useless",
          "Frameworks are shorter",
          "Examiners prefer them",
        ],
        answer: 0,
        explain: "Memory is associative — an isolated fact has no retrieval path.",
      },
    ],
  },
  {
    id: "skill-technology",
    title: "Digital & Technology Skills",
    tag: "Technology",
    minutes: 20,
    intro: "Technology literacy is the modern reading skill. Today: how computers actually think, and how to command them.",
    explanation: [
      "Every program, from a calculator to this academy, is three ideas: input → process → output, stored state, and instructions executed in sequence with branches and loops. When any app confuses you, ask 'what is the input, what changed in the state, what is the output?' — the fog lifts surprisingly often.",
      "Learn one automation lever. Spreadsheets are the highest-leverage software most people half-know: formulas (SUM, IF, VLOOKUP/XLOOKUP) turn two hours of manual work into two minutes. Beyond that, a few lines of scripting or even keyboard shortcuts compound daily. The goal is not to become a programmer; it is to stop doing machine work with human hands.",
      "Security is part of literacy: unique passwords in a manager, two-factor authentication on email and banking, skepticism of urgency in messages (urgency is the universal phishing signature), and updates installed promptly. These four habits eliminate the overwhelming majority of personal digital risk.",
    ],
    examples: [
      "A monthly budget that took an evening of calculator work becomes a spreadsheet with one SUM per category.",
      "'Your package is held — pay €2 within 24h' fails the urgency test: legitimate organizations rarely compress your decision time.",
      "Understanding state explains why turning it off and on works: it resets corrupted stored state.",
    ],
    material: [
      "Free: MDN Web Docs 'Learn web development'; freeCodeCamp's responsive design certification.",
      "Spreadsheet: any free 'Excel/Sheets formulas in 20 minutes' tutorial.",
      "Security: haveibeenpwned.com to check whether your email appears in known breaches.",
    ],
    assignment: "Automate one small recurring task today: a spreadsheet formula, a keyboard shortcut, or a saved template. Enable 2FA on your main email if not already.",
    quiz: [
      {
        q: "The universal signature of phishing messages is…",
        options: ["Manufactured urgency", "Perfect grammar", "Long length", "Company logos"],
        answer: 0,
        explain: "Attackers compress your decision time so you act before you think.",
      },
      {
        q: "Input → process → output plus stored state describes…",
        options: ["Essentially every program", "Only websites", "Only AI", "Only games"],
        answer: 0,
        explain: "This mental model demystifies everything from calculators to social networks.",
      },
    ],
  },
  {
    id: "skill-scientific-thinking",
    title: "Scientific Thinking",
    tag: "Mind",
    minutes: 15,
    intro: "Science is not a body of facts; it is a method for being wrong less often. You can run it on your own life.",
    explanation: [
      "The core loop: observe, hypothesize, predict, test, update. The crucial step everyone skips is prediction — before testing, write down what result would support your hypothesis and what result would falsify it. A hypothesis that predicts everything explains nothing. 'This supplement gives me energy' becomes testable only when you specify what you'd measure and what would count as failure.",
      "Control your comparisons. If you change three things at once and improve, you have learned nothing about which change worked. Change one variable, keep conditions similar, and where possible use a baseline period. Personal experiments don't need lab equipment — they need honesty about confounds, including your own expectations (the placebo effect is real and powerful).",
      "Hold conclusions with proportionate confidence. One study or one week of data is a signal, not a verdict. Look for replication, effect size (not just 'statistically significant'), and whether the source had incentives. Updating your mind when evidence changes is not weakness — it is the entire point of the method.",
    ],
    examples: [
      "Testing 'coffee ruins my sleep': one week with coffee before noon, one without, same bedtime, log sleep quality — one variable, a baseline, a written prediction.",
      "'I study better with music' is testable: alternate sessions, same material difficulty, quiz yourself after each (retrieval, not feelings, as the measure).",
      "A headline's 'breakthrough' shrinks when you check: n=12, no control group, funded by the product's maker.",
    ],
    material: [
      "Free: 'Calling Bullshit' (University of Washington) public lectures on data skepticism.",
      "Concepts: falsifiability (Popper), control groups, placebo, effect size.",
      "Practice: run every personal experiment with a written prediction first.",
    ],
    assignment: "Design a one-variable personal experiment for this week. Write the hypothesis, the prediction, the falsifier and the measure before starting.",
    quiz: [
      {
        q: "A hypothesis that cannot be falsified is…",
        options: ["Scientifically useless", "Extra strong", "Proven", "A theory"],
        answer: 0,
        explain: "If no possible observation could count against it, it makes no real prediction.",
      },
      {
        q: "Why change only one variable at a time?",
        options: [
          "Otherwise you can't attribute the effect",
          "It's faster",
          "Tradition",
          "Variables are expensive",
        ],
        answer: 0,
        explain: "Multiple simultaneous changes confound attribution — you learn nothing about causes.",
      },
    ],
  },
  {
    id: "skill-negotiation",
    title: "Principled Negotiation",
    tag: "Communication",
    minutes: 15,
    intro: "Negotiation is not battle; it is joint problem-solving under different interests. Today: the framework used by professional mediators.",
    explanation: [
      "Separate positions from interests. A position is what someone says they want ('I need a 10% raise'); the interest is why they want it (recognition, fairness, security). Positions collide; interests often interlock. Ask 'what would that solve for you?' and the real negotiation begins — frequently revealing options neither side had considered.",
      "Know your BATNA — Best Alternative To a Negotiated Agreement — before you sit down. Your power in any negotiation is exactly the quality of your walk-away option, not your volume or stubbornness. Improve the alternative and you negotiate from calm; without one, you are hoping.",
      "Trade, don't concede. Things have different value to each side: delivery date may cost you little and matter to them enormously. Package offers ('I can do X if you can do Y') instead of unilateral concessions, which teach the other side that pressure works. Aim for agreements both sides would defend to their own constituents — those are the ones that survive.",
    ],
    examples: [
      "Two siblings fight over one orange (positions); one wants juice, the other zest (interests) — both win completely.",
      "A freelancer with two other offers negotiates calmly; the same freelancer with none accepts anything. BATNA is the difference.",
      "'I can't lower the fee, but I can extend the timeline' trades a cheap-for-you variable for a valuable-for-them one.",
    ],
    material: [
      "Book: 'Getting to Yes' (Fisher & Ury) — the Harvard Negotiation Project method; free summaries widely available.",
      "Concept: ZOPA — the zone of possible agreement between both walk-away points.",
      "Practice: negotiate one small thing this week using an explicit 'if you… then I…' package.",
    ],
    assignment: "For your next real negotiation (even a small one), write your BATNA and the other side's likely interests before the conversation.",
    quiz: [
      {
        q: "Your real negotiating power comes from…",
        options: ["The quality of your walk-away alternative", "Speaking first", "Higher volume", "Longer meetings"],
        answer: 0,
        explain: "BATNA sets your floor; everything above it is negotiable surplus.",
      },
      {
        q: "Positions vs interests: interests are…",
        options: ["The underlying needs behind stated demands", "The loudest demands", "Legal positions", "Final offers"],
        answer: 0,
        explain: "Interests explain demands — and often allow both sides to win.",
      },
    ],
  },
  {
    id: "skill-decision-making",
    title: "Better Decision-Making",
    tag: "Mind",
    minutes: 15,
    intro: "You make ~35,000 decisions a day. A few structural upgrades to the big ones change the trajectory of everything.",
    explanation: [
      "Classify the decision first: reversible or irreversible? Reversible decisions (most of them) should be made fast — the cost of delay exceeds the cost of a wrong turn you can undo. Irreversible ones deserve slow, structured analysis. Most people do the opposite: agonize over lunch, rush into commitments.",
      "For the big ones, use a pre-mortem: imagine it is one year later and the decision failed badly — write the story of why. This surfaces risks that optimistic planning hides, because 'explain the failure' recruits different cognition than 'evaluate the plan'. Then decide whether those failure modes are preventable or acceptable.",
      "Keep a decision journal: for significant choices, record what you decided, why, what you expected, and how you felt. Review quarterly. This is the only reliable cure for hindsight bias — memory rewrites your past reasoning to match outcomes, and without records you learn the wrong lessons from both successes and failures.",
    ],
    examples: [
      "Trying a new study method is reversible — just try it for a week. Quitting a job to trade full-time is not — analyze slowly.",
      "A pre-mortem on a move to a new city surfaces 'loneliness in month 2' — now you can plan for it instead of being ambushed.",
      "A journal reveals you consistently overestimate how long projects take — the fix is a standing 40% buffer, not more guilt.",
    ],
    material: [
      "Concept: one-way vs two-way doors (reversible decision classification).",
      "Reading: 'Thinking, Fast and Slow' summaries — System 1 vs System 2.",
      "Tool: a plain notebook page per major decision; the platform's notes work too.",
    ],
    assignment: "Journal one real decision today: options, expectation, confidence %. Run a 5-minute pre-mortem on your biggest current plan.",
    quiz: [
      {
        q: "Reversible decisions should generally be made…",
        options: ["Quickly — you can undo them", "After months of analysis", "By committee", "Never"],
        answer: 0,
        explain: "For two-way doors, speed of learning beats depth of pre-analysis.",
      },
      {
        q: "A pre-mortem asks you to…",
        options: [
          "Explain an imagined future failure",
          "Predict success",
          "Avoid all risk",
          "Ask others to decide",
        ],
        answer: 0,
        explain: "Prospective hindsight surfaces risks that forward-looking optimism suppresses.",
      },
    ],
  },
  {
    id: "skill-digital-safety",
    title: "Online Safety & Privacy",
    tag: "Life Skill",
    minutes: 15,
    intro: "Your digital life deserves the same locks as your home. Today: a threat model and the five locks that matter.",
    explanation: [
      "Start with a threat model: what are you protecting (email, money, photos, identity), from whom (opportunistic scammers, data brokers, targeted attackers), and what happens if it fails? For most people the realistic adversary is opportunistic — credential reuse, phishing, leaked databases — and the defenses against it are cheap and nearly total.",
      "The five locks: a password manager with unique random passwords everywhere; two-factor authentication (an authenticator app, not SMS where avoidable) on email and finance; prompt software updates; backups (3 copies, 2 media, 1 offsite — cloud counts); and a recovery plan (backup codes stored safely). Email is the master key — it resets every other account — so protect it first and hardest.",
      "Privacy is behavior, not software: oversharing answers your own security questions (pet names, schools, birthdays are recovery-question gold for attackers), location posts announce empty homes, and 'fun quizzes' harvest data. Assume anything posted is permanent and public, even in 'private' groups. The strongest privacy tool is the post you didn't make.",
    ],
    examples: [
      "One reused password in a breached forum database unlocks the email, which resets the bank — the chain is only as strong as the weakest reuse.",
      "An authenticator app defeats password theft entirely: the stolen password alone is useless.",
      "'What street did you grow up on?' posted nostalgically online is also a common bank recovery question.",
    ],
    material: [
      "Free: EFF's Surveillance Self-Defense guide (ssd.eff.org).",
      "Check: haveibeenpwned.com for breach exposure.",
      "Standard: the 3-2-1 backup rule, explained on any reputable tech site.",
    ],
    assignment: "Audit your five locks today and fix the weakest one. Move your primary email to app-based 2FA if it isn't already.",
    quiz: [
      {
        q: "Which account deserves the strongest protection?",
        options: ["Email — it resets all the others", "A gaming forum", "A news subscription", "A weather app"],
        answer: 0,
        explain: "Control of email is control of every password-reset flow.",
      },
      {
        q: "Password reuse is dangerous because…",
        options: [
          "One breach cascades into every account using it",
          "Passwords wear out",
          "It uses more memory",
          "Sites detect duplicates",
        ],
        answer: 0,
        explain: "Attackers automatically test leaked credentials across major services — credential stuffing.",
      },
    ],
  },
  {
    id: "skill-memory-palace",
    title: "The Memory Palace",
    tag: "Mind",
    minutes: 20,
    intro: "The method of loci is 2,500 years old and still the strongest memorization technique known. Today you build your first palace.",
    explanation: [
      "Human memory is superb at places and images, poor at abstract lists. The memory palace exploits this: take a location you know perfectly (your home), choose a fixed route through it (door → hallway → kitchen → …), and convert each item you must remember into a vivid, absurd image placed at a stop on the route. Retrieval is then a mental walk — each location cues its image, each image decodes to its item.",
      "The images must be exaggerated, multi-sensory and active. 'Milk' on a list is forgettable; a waterfall of milk crashing over your front door, soaking your shoes and smelling sour, is not. Bizarre, moving, emotional images recruit more neural machinery than calm ones — this is why memory champions' imagery sounds like cartoons.",
      "Start with 10 stops and one list of 10 items. Walk the route twice forward, once backward (backward walking proves the locations, not rote order, are doing the work). Reuse palaces for different material after a day's gap, and build new palaces for permanent knowledge — one per subject. Combined with spaced review, this is how competitors memorize a deck of cards in under a minute.",
    ],
    examples: [
      "A grocery list becomes: door drowned in milk, hallway lined with giant bread loaf stairs, kitchen sink full of singing fish…",
      "Speech points placed along your commute route need no notes — each landmark cues its section.",
      "History dates: assign each dynasty a room; inside, absurd scenes encode the dates as images (numbers → shapes or rhymes).",
    ],
    material: [
      "Book: 'Moonwalking with Einstein' summaries — the memory championship story.",
      "Practice: the Mind Academy's sequence and observation games train the underlying attention.",
      "Technique: the Major System (numbers → consonant sounds → words) for memorizing digits.",
    ],
    assignment: "Build a 10-stop palace of your home. Memorize a real 10-item list with it, then recall it tonight without looking — forward and backward.",
    quiz: [
      {
        q: "Memory palaces work because human memory is strongest for…",
        options: ["Places and vivid images", "Abstract lists", "Plain text", "Silence"],
        answer: 0,
        explain: "Spatial and visual memory are evolutionarily ancient and enormous; lists are not.",
      },
      {
        q: "The best palace images are…",
        options: ["Absurd, active and multi-sensory", "Calm and realistic", "Small and subtle", "Written words"],
        answer: 0,
        explain: "Exaggeration and motion recruit more encoding resources — boring images fade.",
      },
    ],
  },
];

export function skillById(id: string): DailySkill | undefined {
  return DAILY_SKILLS.find((s) => s.id === id);
}
