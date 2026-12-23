import type { Level } from "@/lib/types";

export type LibraryItem = {
  id: string;
  title: string;
  author: string;
  year: string;
  subject: string;
  difficulty: Level;
  kind: "book" | "audiobook" | "video";
  sourceUrl: string;
  sourceLabel: string;
  summary: string;
  keyIdeas: string[];
  pages: { h: string; body: string[] }[];
  quote?: { text: string; source: string };
  duration?: string;
};

export const LIBRARY: LibraryItem[] = [
  {
    id: "book-sherlock",
    title: "The Adventures of Sherlock Holmes",
    author: "Arthur Conan Doyle",
    year: "1892",
    subject: "Mystery & Detection",
    difficulty: "beginner",
    kind: "book",
    sourceUrl: "https://www.gutenberg.org/ebooks/1661",
    sourceLabel: "Project Gutenberg #1661 (public domain)",
    summary:
      "Twelve short cases narrated by Dr. Watson, establishing the template of all detective fiction: the puzzling client, the baffling facts, the systematic inference. Read it as a textbook of observation — Holmes's method is dramatized, but the underlying habits (noticing trifles, reasoning backward from effects to causes) are real and trainable.",
    keyIdeas: [
      "Observation vs mere seeing — the distinction Doyle makes explicit in 'A Scandal in Bohemia'.",
      "Reasoning backward: from observed effects to their most economical cause.",
      "The danger of theorizing before data — 'it biases the judgment'.",
      "Watson as the reader's proxy: the stories teach by showing the gap between seeing and observing.",
    ],
    pages: [
      { h: "How to read it as a trainee", body: [
        "Start with 'A Scandal in Bohemia' and 'The Red-Headed League'. Before Holmes explains each deduction, pause and write your own inference from the same facts — then compare. You are training the same muscle the Detective Academy drills: generating hypotheses before consuming conclusions.",
        "Note every moment Holmes lists observations separately from interpretations ('the man has chalk dust on his sleeve' vs 'he is a schoolmaster'). This two-column habit — data left, inference right — is the professional core the fiction dramatizes.",
      ]},
      { h: "What fiction exaggerates", body: [
        "Real inference is probabilistic, not theatrical: Holmes's certainty is a narrative device. The transferable skills are the systematic scan, the refusal to guess before data, and the discipline of testing the favorite hypothesis against the least convenient fact. Your case files in the Detective Academy apply exactly these, with honest probabilities.",
      ]},
    ],
    quote: { text: "You see, but you do not observe. The distinction is clear.", source: "A Scandal in Bohemia" },
  },
  {
    id: "book-sign-four",
    title: "The Sign of the Four",
    author: "Arthur Conan Doyle",
    year: "1890",
    subject: "Mystery & Detection",
    difficulty: "intermediate",
    kind: "book",
    sourceUrl: "https://www.gutenberg.org/ebooks/2097",
    sourceLabel: "Project Gutenberg #2097 (public domain)",
    summary:
      "The second Holmes novel: a treasure, a wooden-legged man, and a chase across London. Richer in forensic detail than the first — footprint analysis, chemical tests, and the famous 'eliminate the impossible' formulation appear here.",
    keyIdeas: [
      "The elimination maxim appears in this book — with its hidden premise of a complete hypothesis list.",
      "Physical trace reasoning: prints, dust, and timing as constraints.",
      "The Baker Street Irregulars: distributed observation as an information network.",
    ],
    pages: [
      { h: "The elimination chapter", body: [
        "Chapter 6 contains the canonical statement: when you have eliminated the impossible, whatever remains, however improbable, must be the truth. Read it against the Detective Academy's deduction lesson — the maxim is only as good as the completeness of your possibility list.",
        "Track the case's constraint ledger as you read: each new fact kills some hypotheses. By the chase, you should be able to list what has been eliminated and why — the same grid you used in 'The Vanished Violin'.",
      ]},
      { h: "Study companion exercise", body: [
        "After finishing, write the case's five decisive facts in order of evidential strength (verifiable physical traces first, testimony last). Compare your ranking with how Doyle reveals them — narrative order and evidential order are deliberately different, and noticing the difference is the exercise.",
      ]},
    ],
    quote: { text: "How often have I said to you that when you have eliminated the impossible, whatever remains, however improbable, must be the truth?", source: "Ch. 6" },
  },
  {
    id: "book-meditations",
    title: "Meditations",
    author: "Marcus Aurelius",
    year: "c. 170 AD",
    subject: "Philosophy",
    difficulty: "beginner",
    kind: "book",
    sourceUrl: "https://www.gutenberg.org/ebooks/2680",
    sourceLabel: "Project Gutenberg #2680 (public domain)",
    summary:
      "The private notebook of a Roman emperor practicing Stoicism under enormous pressure — never written for publication. Its recurring moves: separate what you control from what you don't, treat obstacles as material, and review the day honestly. The closest thing antiquity left to a training journal.",
    keyIdeas: [
      "The dichotomy of control: judgments and actions are yours; outcomes and others' opinions are not.",
      "Premeditatio malorum — rehearsing difficulty in advance so it arrives as expected, not ambush.",
      "The view from above: zoom out to shrink the day's irritations to scale.",
      "Evening review: what did I do, what did I omit, where did I fall short — without self-torture.",
    ],
    pages: [
      { h: "Reading protocol", body: [
        "Read one numbered entry per morning — not chapters. For each, write one sentence: 'today this applies to ___'. The book is a practice manual, and its value appears only in application. Pair it with the Meditation Academy's patience session; the two train the same gap between stimulus and response.",
        "Book II opens with morning preparation: expect interference, ingratitude, arrogance — and decide in advance how you'll meet them. This is a pre-mortem for the social day, 1,800 years before the term existed.",
      ]},
      { h: "What to skip and what to keep", body: [
        "Some entries reflect ancient physics or imperial duty and can be read as context. Keep the psychological core: control-dichotomy, obstacle-as-material ('the impediment to action advances action'), and honest review. Those three practices alone justify the book.",
      ]},
    ],
    quote: { text: "Look within. Within is the fountain of good, and it will ever bubble up, if thou wilt ever dig.", source: "Book VII (George Long translation)" },
  },
  {
    id: "book-art-of-war",
    title: "The Art of War",
    author: "Sun Tzu",
    year: "c. 5th century BC",
    subject: "Strategy & Philosophy",
    difficulty: "intermediate",
    kind: "book",
    sourceUrl: "https://www.gutenberg.org/ebooks/132",
    sourceLabel: "Project Gutenberg #132 (Lionel Giles translation, public domain)",
    summary:
      "Thirteen terse chapters on strategy: win before fighting, know the terrain and yourself, spend force only where it decides. Read ethically — its lessons transfer to negotiation, competition and planning, not to harming people. The deepest theme is that the best victories require no battle at all.",
    keyIdeas: [
      "Supreme excellence: breaking resistance without fighting — preparation beats confrontation.",
      "Know yourself and the situation; outcomes stop being guesses.",
      "Terrain and timing are force multipliers — choose where and when to engage.",
      "Deception in war is historical doctrine; in daily life, read it defensively — as a catalog of how you can be misled.",
    ],
    pages: [
      { h: "The civilian reading", body: [
        "Translate 'war' to 'any competitive or high-stakes endeavor': exams, negotiations, projects. 'Win first, then seek battle' becomes: prepare until the outcome is nearly decided before the event. 'Know the enemy' becomes: understand the actual problem and your own real capacities — the same self-honesty the Progress page enforces with data.",
        "Chapter 1's five factors (moral law, heaven, earth, command, method) map to: purpose, timing, environment, leadership, system. Audit any current project against all five — most failures sit in the factor nobody checked.",
      ]},
      { h: "Ethical boundary", body: [
        "The deception chapters describe military doctrine of 500 BC. For personal life, invert them: study how deception works so you can recognize manufactured urgency, false scarcity and misdirection — exactly the Psychology Academy's manipulation-resistance curriculum. Strategy for yourself; ethics toward others.",
      ]},
    ],
    quote: { text: "Supreme excellence consists in breaking the enemy's resistance without fighting.", source: "Ch. III (Giles translation)" },
  },
  {
    id: "book-prince",
    title: "The Prince",
    author: "Niccolò Machiavelli",
    year: "1532",
    subject: "Psychology of Power",
    difficulty: "advanced",
    kind: "book",
    sourceUrl: "https://www.gutenberg.org/ebooks/1232",
    sourceLabel: "Project Gutenberg #1232 (public domain)",
    summary:
      "A cold description of how power was actually acquired and kept in Renaissance Italy — not a recommendation. Read as defensive psychology: it is the clearest historical catalog of how appearances are managed, favors are timed, and fear is used. Understanding it inoculates you against it.",
    keyIdeas: [
      "Appearance management: 'everyone sees what you appear to be' — the gap between image and reality is a tool you should recognize.",
      "The economy of favors: benefits metered slowly bind; harms delivered at once fade.",
      "Fear vs love as control mechanisms — and why both are inferior to genuine legitimacy.",
      "Reading it as description, not prescription, is the entire ethical key.",
    ],
    pages: [
      { h: "Defense-first reading", body: [
        "For each tactic described, write the counter-move: metered favors → evaluate the relationship on totals, not cadence; managed appearances → weight verified behavior over image; fear-based loyalty → build options and independence. This converts a 16th-century manual into a 21st-century defense course — the same purpose as the Dark Psychology Awareness lesson.",
      ]},
      { h: "Historical frame", body: [
        "Machiavelli wrote amid invasion and collapse; scholars still debate satire versus sincerity. Either way, the book's value for you is diagnostic: organizations and people who operate by its playbook become legible. Legibility is protection.",
      ]},
    ],
    quote: { text: "Everyone sees what you appear to be, few really know what you are.", source: "Ch. XVIII (Marriott translation)" },
  },
  {
    id: "book-republic",
    title: "The Republic",
    author: "Plato",
    year: "c. 375 BC",
    subject: "Philosophy",
    difficulty: "advanced",
    kind: "book",
    sourceUrl: "https://www.gutenberg.org/ebooks/1497",
    sourceLabel: "Project Gutenberg #1497 (Jowett translation, public domain)",
    summary:
      "Socrates debates justice, education, and the just state. The famous Allegory of the Cave (Book VII) is the founding text of intellectual liberation: mistaking shadows for reality, the pain of turning toward light, and the duty to return. Also the origin of structured education as a civic project.",
    keyIdeas: [
      "The Cave: unexamined perception is shadow-watching; education is the painful turn toward causes.",
      "Justice as internal order — each part doing its own work — mirrors modern self-regulation models.",
      "The Socratic method: questions that expose false certainty are a gift, not an attack.",
      "Education as turning the whole soul, not filling a vessel.",
    ],
    pages: [
      { h: "Start with Book VII", body: [
        "Read the Cave allegory first (it stands alone), then Book I's debate on justice. As you read the Cave, list your own current 'shadows': feeds, headlines, received opinions you've never traced to source. The allegory is uncomfortable precisely to the degree it applies.",
        "Practice Socratic questioning on yourself: for one strong opinion, ask 'what do I mean by this term?', 'what would count against it?', 'where did I first get it?'. This is the Critical Thinking daily skill in its original form.",
      ]},
      { h: "The education blueprint", body: [
        "Plato's curriculum — gymnastics for the body, music for the soul, mathematics for abstraction, dialectic for truth — is startlingly close to this academy's structure: physical, creative, mind, and reasoning faculties trained together. You are living a 2,400-year-old idea of complete education.",
      ]},
    ],
    quote: { text: "The beginning is the most important part of the work.", source: "Book II (Jowett translation)" },
  },
  {
    id: "book-walden",
    title: "Walden",
    author: "Henry David Thoreau",
    year: "1854",
    subject: "Personal Development",
    difficulty: "intermediate",
    kind: "book",
    sourceUrl: "https://www.gutenberg.org/ebooks/205",
    sourceLabel: "Project Gutenberg #205 (public domain)",
    summary:
      "Two years in a self-built cabin by a pond, recorded as an experiment in deliberate living: what does a life actually cost, what is genuinely necessary, and what does attention return when it is no longer sold? The original text on simplification and attention economics.",
    keyIdeas: [
      "The cost of a thing is the amount of life exchanged for it — an early, sharp theory of opportunity cost.",
      "Simplification as method: reduce commitments until the essential becomes visible.",
      "Deliberate attention to the ordinary — the pond, the seasons — as trainable perception.",
      "Solitude chosen is restoration; solitude imposed is loneliness. Design the difference.",
    ],
    pages: [
      { h: "Reading with a ledger", body: [
        "As you read Thoreau's accounting of expenses and hours, keep your own: what did your last three purchases cost in hours of your life? The exercise is not austerity — it is the Financial Literacy skill's savings-rate question asked philosophically.",
        "Pair chapters with the Meditation Academy's open-awareness session: Thoreau's pond-watching is mindfulness with a 19th-century vocabulary.",
      ]},
      { h: "What to argue with", body: [
        "Thoreau had advantages he underplays (borrowed land, nearby town). Read critically: the experiment's transferable core is intentionality, not cabin cosplay. One deliberate hour beats an aesthetic of retreat.",
      ]},
    ],
    quote: { text: "I went to the woods because I wished to live deliberately, to front only the essential facts of life.", source: "Where I Lived, and What I Lived For" },
  },
  {
    id: "book-origin",
    title: "On the Origin of Species",
    author: "Charles Darwin",
    year: "1859",
    subject: "Science",
    difficulty: "advanced",
    kind: "book",
    sourceUrl: "https://www.gutenberg.org/ebooks/1228",
    sourceLabel: "Project Gutenberg #1228 (public domain)",
    summary:
      "The founding argument of modern biology, built as one long, meticulous case: variation exists, it is heritable, more offspring are born than survive, therefore differential survival accumulates change. Read it as a masterclass in evidence marshaling — Darwin argues like a careful detective, anticipating every objection.",
    keyIdeas: [
      "Natural selection is an algorithm: variation + heredity + differential survival → adaptation.",
      "The argument structure: analogy (artificial selection), then mechanism, then objections answered head-on.",
      "Deep time: small rates over vast durations produce categorical change — the same math as compounding.",
      "Intellectual honesty as method: Darwin devotes chapters to difficulties with his own theory.",
    ],
    pages: [
      { h: "How to read the argument", body: [
        "Chapters 1–4 contain the core case; chapter 6 ('Difficulties on Theory') is the model of scientific honesty — steel-manning objections before answering. Read those first. The pigeon-breeding opening is deliberate: artificial selection makes the mechanism visible in human timescales.",
        "Map the argument as the Detective Academy would: claim, evidence, alternative explanations considered, disconfirming tests proposed. Darwin's structure is the template for every honest case file.",
      ]},
      { h: "The compounding lens", body: [
        "Selection is compound interest applied to biology: tiny advantages, relentlessly reinvested over generations. The same exponential intuition runs through finance, habit formation and skill acquisition — one deep pattern, three domains. This is the cross-domain connection the General Knowledge skill teaches.",
      ]},
    ],
    quote: { text: "There is grandeur in this view of life.", source: "Closing paragraph" },
  },
  {
    id: "book-relativity",
    title: "Relativity: The Special and General Theory",
    author: "Albert Einstein",
    year: "1916",
    subject: "Science",
    difficulty: "advanced",
    kind: "book",
    sourceUrl: "https://www.gutenberg.org/ebooks/5001",
    sourceLabel: "Project Gutenberg #5001 (public domain)",
    summary:
      "Einstein's own popular exposition, written for readers 'without mathematical education'. Thought experiments with trains, rods and clocks rebuild your intuitions about simultaneity, time and gravity. The best demonstration in print that deep ideas can be explained honestly to anyone patient.",
    keyIdeas: [
      "Simultaneity is not absolute — two events' ordering depends on the observer's motion.",
      "The speed of light as invariant anchor; time and length adjust instead.",
      "Gravity as geometry: free-fall is straight-line motion in curved spacetime.",
      "Thought experiments as legitimate instruments — the Feynman technique's ancestor.",
    ],
    pages: [
      { h: "Reading method", body: [
        "One section per sitting, pen in hand. After each, close the book and re-explain the thought experiment to an imaginary 12-year-old — the Feynman technique from the General Knowledge skill. Where your explanation stumbles is exactly where to re-read.",
        "Don't chase the math you don't have; chase the intuitions Einstein builds. The train-and-embankment argument for simultaneity is fully graspable and permanently changes how you think about 'now'.",
      ]},
      { h: "Why it belongs in a mastery academy", body: [
        "This book trains the rarest intellectual habit: holding two consistent frames and seeing that both are right. That is the same skill as steel-manning in argument and perspective-taking in psychology — physics as empathy practice for the mind.",
      ]},
    ],
  },
  {
    id: "book-thinketh",
    title: "As a Man Thinketh",
    author: "James Allen",
    year: "1903",
    subject: "Personal Development",
    difficulty: "beginner",
    kind: "book",
    sourceUrl: "https://www.gutenberg.org/ebooks/4507",
    sourceLabel: "Project Gutenberg #4507 (public domain)",
    summary:
      "A short Victorian essay on the compounding effect of habitual thought on character and circumstance. Read with modern calibration: thought shapes action and attention — it does not magically control external events. Within that limit, its core claim is solid cognitive psychology a century early.",
    keyIdeas: [
      "Habitual attention grooves character — the behavioral loop applied to thinking itself.",
      "Circumstance reveals habit; it doesn't create it from nothing.",
      "Serenity as a trainable product of self-governance, not luck.",
      "The garden metaphor: mind cultivated deliberately or weeds by default.",
    ],
    pages: [
      { h: "The calibrated reading", body: [
        "Take the strong claims down one notch: thoughts don't control the world, but they select your actions, and actions compound into circumstances. That version is defensible and still transformative. Pair with the Behavioral Psychology lesson — Allen describes the cue-routine-reward loop of thought before psychology named it.",
        "It's 30 minutes long. Read it in one sitting, then write the single sentence you'd defend in a debate. That sentence is your actual takeaway.",
      ]},
      { h: "Practice bridge", body: [
        "The Meditation Academy's mindfulness session is this book's method: noticing thought-habits without obeying them. Allen supplies the why; the cushion supplies the how.",
      ]},
    ],
    quote: { text: "A man is literally what he thinks, his character being the complete sum of all his thoughts.", source: "Ch. 1" },
  },
  {
    id: "book-james",
    title: "Talks to Teachers on Psychology",
    author: "William James",
    year: "1899",
    subject: "Psychology",
    difficulty: "intermediate",
    kind: "book",
    sourceUrl: "https://www.gutenberg.org/ebooks/search/?query=Talks+to+Teachers+on+Psychology",
    sourceLabel: "Project Gutenberg (public domain)",
    summary:
      "The founding father of American psychology lectures to schoolteachers on attention, habit, memory and will — astonishingly modern, warm, and practical. The chapter on habit is arguably the best short text on behavior change ever written, and it predates every modern habit book they all quote.",
    keyIdeas: [
      "Habit as the 'enormous fly-wheel of society' — automatization frees attention for higher work.",
      "Make the nervous system your ally: automate the useful early, decisively.",
      "Attention is selective interest — you perceive what you are prepared to notice.",
      "No reception without reaction: learning requires the learner to do something.",
    ],
    pages: [
      { h: "The habit chapter", body: [
        "James's rules: launch with maximum initiative, permit no exception until the habit is rooted, seize the first chance to act on every resolution. These are the Behavioral Psychology lesson's principles in 1899 prose — read them as primary source, then compare with your own habit loops.",
        "His warning about 'the person whose resolutions evaporate in feeling' is the sharp version of a modern finding: talking about a goal can substitute for acting on it. Note where you do this.",
      ]},
      { h: "Attention and interest", body: [
        "James: 'the faculty of voluntarily bringing back a wandering attention… is the very root of judgment, character, and will.' This is the Mind Academy's focus loop, stated a century before the research caught up. Every return-rep you do in meditation is Jamesian psychology in practice.",
      ]},
    ],
    quote: { text: "The faculty of voluntarily bringing back a wandering attention, over and over again, is the very root of judgment, character, and will.", source: "James, Psychology: Briefer Course (companion principle)" },
  },
  {
    id: "book-ethics",
    title: "Nicomachean Ethics",
    author: "Aristotle",
    year: "c. 340 BC",
    subject: "Philosophy",
    difficulty: "advanced",
    kind: "book",
    sourceUrl: "https://www.gutenberg.org/ebooks/8438",
    sourceLabel: "Project Gutenberg #8438 (public domain)",
    summary:
      "The original systematic theory of human flourishing: eudaimonia achieved through virtue, virtue built through habituation, and every virtue a learned mean between excess and deficiency. This academy's entire architecture — repeated practice forming character — is Aristotelian to the bone.",
    keyIdeas: [
      "We become just by doing just acts, brave by doing brave acts — character is trained, not declared.",
      "The golden mean: courage between cowardice and recklessness; discipline between rigidity and drift.",
      "Eudaimonia: flourishing as activity in accordance with excellence, not a mood.",
      "Practical wisdom (phronesis): the meta-skill of judging the right action in context.",
    ],
    pages: [
      { h: "Books I–II first", body: [
        "Book I establishes the goal (flourishing through excellent activity); Book II gives the mechanism (habituation and the mean). These two books are the complete operating system; the rest is application to specific virtues.",
        "Warning about the famous quote: 'We are what we repeatedly do; excellence is not an act but a habit' is Will Durant's summary of Aristotle, not Aristotle's words. The idea is genuinely his (Book II.1) — the sentence is Durant's. Knowing the difference is itself a General Knowledge rep.",
      ]},
      { h: "The mean as training dial", body: [
        "Apply the mean to your own week: training intensity between injury and stagnation; study between burnout and drift; confidence between arrogance and self-erasure. Aristotle's mean is not mediocrity — it is precision, the right dose for the right person in the right situation. Your Progress data is how you find it.",
      ]},
    ],
    quote: { text: "One swallow does not make a summer, neither does one fine day.", source: "Book I.7" },
  },

  {
    id: "audio-sherlock",
    title: "The Adventures of Sherlock Holmes (Audiobook)",
    author: "Arthur Conan Doyle · LibriVox volunteers",
    year: "Public domain recording",
    subject: "Mystery & Detection",
    difficulty: "beginner",
    kind: "audiobook",
    sourceUrl: "https://librivox.org/the-adventures-of-sherlock-holmes-by-sir-arthur-conan-doyle/",
    sourceLabel: "LibriVox — free public-domain audiobook",
    duration: "~10 hours, 12 stories",
    summary:
      "Volunteer-read complete recording of all twelve adventures. Use the in-app narrated companion for offline listening, and the LibriVox link for the full performance. Listening while walking is a legitimate reading mode — comprehension research shows it rivals text for narrative material.",
    keyIdeas: [
      "Listen to one story per walk; afterwards, summarize the deduction chain from memory.",
      "Compare Watson's seeing with Holmes's observing — audio makes the dialogue gap vivid.",
      "Pair with the Detective Academy's memory lesson: recall the case's five key facts after 24h.",
    ],
    pages: [
      { h: "Listening protocol", body: [
        "One story per session, notes after — not during. Post-listening, write the case's puzzle, the decisive clue, and the inference chain. This converts passive listening into retrieval practice, which is what makes audiobooks educational rather than ambient.",
      ]},
      { h: "Offline narration", body: [
        "The player below narrates this item's study companion using your device's built-in voice — it works fully offline. For the complete dramatized stories, open the LibriVox source (free, legal, public domain).",
      ]},
    ],
  },
  {
    id: "audio-art-of-war",
    title: "The Art of War (Audiobook)",
    author: "Sun Tzu · LibriVox volunteers",
    year: "Public domain recording",
    subject: "Strategy & Philosophy",
    difficulty: "intermediate",
    kind: "audiobook",
    sourceUrl: "https://librivox.org/the-art-of-war-by-sun-tzu/",
    sourceLabel: "LibriVox — free public-domain audiobook",
    duration: "~1 hour, 13 chapters",
    summary:
      "The complete Giles translation read aloud — short enough to absorb in a week of commutes. Its aphoristic density rewards re-listening; each chapter is a seed for a day's reflection.",
    keyIdeas: [
      "One chapter per day; write one civilian application each evening.",
      "Re-listen to Chapter III (attack by stratagem) — the win-without-fighting core.",
      "Compare with The Prince: strategy vs manipulation, ethics vs mechanics.",
    ],
    pages: [
      { h: "Listening protocol", body: [
        "The text is compressed; listen at natural speed and pause between chapters to paraphrase. A chapter you cannot paraphrase is a chapter to replay — the Feynman test applied to audio.",
      ]},
      { h: "Offline narration", body: [
        "Use the narrated companion below offline; the full volunteer recording is at the LibriVox source link.",
      ]},
    ],
  },
  {
    id: "audio-meditations",
    title: "Meditations (Audiobook)",
    author: "Marcus Aurelius · LibriVox volunteers",
    year: "Public domain recording",
    subject: "Philosophy",
    difficulty: "beginner",
    kind: "audiobook",
    sourceUrl: "https://librivox.org/meditations-by-marcus-aurelius/",
    sourceLabel: "LibriVox — free public-domain audiobook",
    duration: "~8 hours, 12 books",
    summary:
      "The emperor's notebook read aloud. Ideal as a morning listen: one numbered entry, one application sentence, then the day. The audio format suits the text's fragmentary, journal-like structure perfectly.",
    keyIdeas: [
      "Morning dose: 5 minutes of audio, one written application.",
      "The control dichotomy is easier to hear than to read — let it land.",
      "Pair with the Evening Wind-Down meditation for a full Stoic day-frame.",
    ],
    pages: [
      { h: "Listening protocol", body: [
        "Don't binge it; the text is medicine, and medicine has dosage. One entry each morning, applied the same day, beats the whole book in a weekend and forgotten by Wednesday.",
      ]},
      { h: "Offline narration", body: [
        "The narrated companion below works offline via your device voice; the complete recording awaits at the LibriVox link.",
      ]},
    ],
  },

  {
    id: "video-psychology",
    title: "Crash Course Psychology",
    author: "Hank Green · PBS Digital Studios",
    year: "Free course",
    subject: "Psychology",
    difficulty: "beginner",
    kind: "video",
    sourceUrl: "https://www.youtube.com/@crashcourse/search?query=psychology",
    sourceLabel: "YouTube — free educational series",
    duration: "40 episodes × ~11 min",
    summary:
      "A complete, fast-paced survey of modern psychology: cognition, development, social psychology, disorders and treatment. The ideal video companion to this academy's Psychology faculty — watch the episode matching your current lesson, then take the in-app quiz.",
    keyIdeas: [
      "Watch one episode per psychology lesson, same topic, same day.",
      "Pause-and-predict: before each explanation, guess the answer.",
      "After watching, do the matching in-app quiz — retrieval seals the video.",
    ],
    pages: [
      { h: "Viewing guide", body: [
        "Recommended order for this academy: Intro & sensation/perception → cognition & memory → social psychology → personality. Take notes as questions, not statements — a question-notes page becomes a ready-made retrieval quiz tomorrow.",
      ]},
      { h: "Active watching", body: [
        "Videos create the illusion of learning through fluency. Counter it: after each episode, close the tab and write five facts from memory, then check. The gap you find is the actual lesson.",
      ]},
    ],
  },
  {
    id: "video-learning",
    title: "Learning How to Learn",
    author: "Barbara Oakley & Terrence Sejnowski · Coursera",
    year: "Free audit",
    subject: "Mind & Learning",
    difficulty: "beginner",
    kind: "video",
    sourceUrl: "https://www.coursera.org/learn/learning-how-to-learn",
    sourceLabel: "Coursera — free to audit",
    duration: "4 weeks × ~1 hour",
    summary:
      "The world's most-taken course on the science of learning: focused vs diffuse modes, chunking, procrastination mechanics, memory techniques and deliberate practice. It is the theoretical backbone of this entire platform — take it once, apply it forever.",
    keyIdeas: [
      "Focused/diffuse alternation: effort, then walk — insight arrives in the diffuse phase.",
      "Procrastination is pain-anticipation; starting shrinks it (the Pomodoro fix).",
      "Chunking + spaced retrieval = the two-stroke engine of mastery.",
      "Illusions of competence: re-reading fluency is not knowledge.",
    ],
    pages: [
      { h: "Viewing guide", body: [
        "Week 1 alongside the Mind Academy's focus lessons; week 2 with memory; week 3 with the Daily Skill on learning techniques; week 4 with your Progress review. The course and this academy reinforce each other lesson-for-lesson.",
      ]},
      { h: "Audit for free", body: [
        "Choose 'Audit' at enrollment to access all videos free. Do the optional interviews and readings — they contain the course's best anecdotes about failure-then-mastery trajectories.",
      ]},
    ],
  },
  {
    id: "video-science",
    title: "Khan Academy Science Library",
    author: "Khan Academy",
    year: "Free forever",
    subject: "Science",
    difficulty: "intermediate",
    kind: "video",
    sourceUrl: "https://www.khanacademy.org/science",
    sourceLabel: "Khan Academy — free, nonprofit",
    duration: "Self-paced",
    summary:
      "Structured video courses with practice exercises across physics, chemistry, biology and more — the gold standard of free science education. Use it as the deep-dive extension of the Subjects faculty: this academy gives the map; Khan Academy gives the territory.",
    keyIdeas: [
      "Pick ONE science track and follow its sequence — breadth without sequence is trivia.",
      "Do every practice set; video alone produces fluency illusions.",
      "Log sessions as reading time in your missions — learning is learning.",
    ],
    pages: [
      { h: "Viewing guide", body: [
        "Recommended first track: biology (it connects to Darwin on your shelf) or physics (connects to Einstein). Follow the platform's sequence, 20 minutes daily, exercises included. Mastery percentages there and XP here should rise together.",
      ]},
      { h: "Integration", body: [
        "After each Khan session, write one elaboration sentence connecting the new idea to something you already know — the elaboration habit from the Learning Techniques skill. Knowledge is a network; the sentence is a new edge.",
      ]},
    ],
  },
];

export function libraryItemById(id: string): LibraryItem | undefined {
  return LIBRARY.find((b) => b.id === id);
}

export const LIBRARY_SUBJECTS = [
  "Mystery & Detection",
  "Psychology",
  "Psychology of Power",
  "Philosophy",
  "Strategy & Philosophy",
  "Science",
  "Personal Development",
  "Mind & Learning",
];
