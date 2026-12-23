export type KnowledgeCard = { front: string; back: string; example: string };

export const PSYCHOLOGY_CARDS: KnowledgeCard[] = [
  { front: "Classical Conditioning", back: "A neutral stimulus paired with a meaningful one starts triggering the same response on its own. Associations form automatically, without consent.", example: "A notification sound alone raises your heart rate — it has been paired with social stakes hundreds of times." },
  { front: "Operant Conditioning", back: "Behavior that is reinforced repeats; behavior that is punished or ignored fades. The loop: cue → routine → reward.", example: "Checking your phone is reinforced by occasional interesting content — the loop strengthens every cycle." },
  { front: "Variable-Ratio Reinforcement", back: "Rewards delivered unpredictably produce the most persistent behavior known — extinction is agonizingly slow because 'the next one might pay'.", example: "Slot machines and infinite feeds share this exact schedule. Recognizing it is step one of escaping it." },
  { front: "Cognitive Dissonance", back: "Holding conflicting beliefs or acting against your values creates discomfort — which people resolve by changing beliefs to match actions, not the reverse.", example: "After overpaying, people defend the purchase ('it's actually great quality') to resolve the conflict." },
  { front: "Confirmation Bias", back: "We seek, notice and weight evidence that agrees with us, and scrutinize disagreement. Awareness alone barely helps — structure does.", example: "Convinced a colleague is lazy, you notice every break and miss every late night. Fix: pre-commit to what would change your mind." },
  { front: "Fundamental Attribution Error", back: "Others' behavior gets attributed to character; our own to circumstances. 'They're rude' vs 'I was stressed'.", example: "Someone cuts you off: 'jerk'. You cut someone off: 'I'm late for a hospital visit'. Same act, different lens." },
  { front: "Affect Labeling", back: "Putting a precise word on a feeling ('irritated', 'anxious', 'disappointed' — not just 'bad') measurably reduces its intensity. Name it to tame it.", example: "Before a tough talk, writing 'I feel unappreciated and a bit scared' lowers the charge enough to speak calmly." },
  { front: "Gaslighting", back: "Systematic denial of your perception ('that never happened', 'you're too sensitive') until you outsource reality to the manipulator. Defense: contemporaneous records.", example: "A journal entry dated Tuesday defeats 'I never said that' — the record anchors your reality." },
  { front: "Love-Bombing", back: "Overwhelming early affection and attention that buys obligation and speed. Genuine bonds tolerate a slow pace; manipulation cannot.", example: "Two weeks in: 'soulmate' declarations, constant gifts, pressure to commit. The counter-move is time, not reciprocation." },
  { front: "Delay Discounting", back: "Rewards shrink psychologically with distance — €100 now beats €150 in a year for most brains. The fix: make the future vivid and the impulse slow.", example: "Writing 'future me gets the trip' on the savings account makes the distant reward concrete enough to compete." },
];

export type SubjectBank = { subject: string; moduleId: string; cards: KnowledgeCard[] };

export const SUBJECT_CARDS: SubjectBank[] = [
  {
    subject: "Science",
    moduleId: "sub-sci",
    cards: [
      { front: "Falsifiability", back: "A claim is scientific only if some possible observation could count against it. A theory that predicts everything explains nothing.", example: "'This energy field works unless you doubt it' is unfalsifiable — doubt conveniently absorbs every failure." },
      { front: "Control Group", back: "The comparison that didn't get the treatment. Without it, you can't know whether the treatment did anything at all.", example: "Ten people take a supplement and feel better — without a control group, expectation alone could explain it." },
      { front: "Conservation of Energy", back: "Energy changes form but never appears or vanishes. Every 'free energy' machine dies on this law.", example: "A battery's chemical energy becomes light and heat — add it all up and nothing is missing." },
      { front: "Entropy", back: "In any real process, total disorder increases. Local order is legal — paid for with work and exported heat.", example: "Your room disorders spontaneously; tidying is the work input the second law demands." },
      { front: "Replication", back: "One study is a data point. Knowledge is an effect that survives independent teams repeating it.", example: "A famous 'power pose' effect shrank toward zero when independent labs repeated it." },
    ],
  },
  {
    subject: "Philosophy",
    moduleId: "sub-phi",
    cards: [
      { front: "Dichotomy of Control", back: "Split everything into 'up to me' (judgment, action) and 'not up to me' (outcomes, opinions, weather). Invest identity only in the first.", example: "Exam difficulty: not yours. Tonight's revision block: yours. Worry belongs in neither column." },
      { front: "The Golden Mean", back: "Every virtue sits between excess and deficiency — courage between cowardice and recklessness. The mean is precision, not mediocrity.", example: "Training intensity between injury and stagnation; confidence between arrogance and self-erasure." },
      { front: "Universalizability", back: "Kant's test: act only on rules you could will everyone to follow. If everyone doing it breaks the practice, it fails.", example: "Lying to get loans works only because most people don't — universalized, lending itself collapses." },
      { front: "Eudaimonia", back: "Aristotle's flourishing: not a mood but activity in accordance with excellence, built by habituation. You become just by doing just acts.", example: "Character is trained like a muscle — the marginal daily decision builds it, not the dramatic one." },
      { front: "Premeditatio Malorum", back: "Briefly rehearsing difficulty in advance so it arrives as expected, not ambush. A controlled dose — not rumination.", example: "Before the presentation: 'the projector may fail; I'll carry handouts.' Now the failure is a plan, not a panic." },
    ],
  },
  {
    subject: "Finance",
    moduleId: "sub-fin",
    cards: [
      { front: "Compound Interest", back: "Returns earning returns. Time is the dominant variable — the early years do the heaviest lifting.", example: "€100/month at 7% for 30 years ≈ €122k — most of it growth, not deposits." },
      { front: "Rule of 72", back: "72 ÷ annual rate ≈ years to double. Instant mental math for any exponential.", example: "At 8%: ~9 years to double. At 24% debt: your balance doubles against you in 3." },
      { front: "Diversification", back: "Many uncorrelated holdings remove single-company risk — never market risk. 'No risk + high return' is a fraud signature.", example: "One company can go to zero; a broad index of thousands cannot all fail together." },
      { front: "Inflation", back: "More money chasing the same goods. Cash under the mattress loses purchasing power silently every year.", example: "At 4% inflation, €1000 buys €665 worth of goods in a decade — the number stays, the value leaks." },
      { front: "Emergency Fund", back: "3–6 months of essential expenses, instantly accessible. Converts disasters into inconveniences and prevents the debt spiral.", example: "The laptop dies the same week the car breaks — with a buffer, it's annoying; without, it's a 24% loan." },
    ],
  },
  {
    subject: "Technology",
    moduleId: "sub-tech",
    cards: [
      { front: "DNS", back: "The internet's phone book: translates names into IP addresses before anything else happens.", example: "Type a site name → DNS answers with a number → your browser connects to that number." },
      { front: "TCP", back: "The reliability layer: splits data into packets, reassembles them, re-requests what's lost.", example: "A video call glitch is packets arriving late or missing — TCP (or its UDP cousins) is managing that chaos." },
      { front: "TLS / HTTPS", back: "Encryption wraps the exchange: intermediaries see the destination, not the content. The padlock is content privacy, not anonymity.", example: "Your provider knows you visited the bank; it cannot read your balance." },
      { front: "Algorithm", back: "A precise recipe: input → steps → output. Machine learning flips it: examples in, recipe found by optimization.", example: "A sorting recipe is written by hand; a spam filter's recipe is learned from thousands of labeled emails." },
      { front: "Overfitting", back: "A model that memorizes its training data instead of learning the pattern — perfect in practice, wrong in the world.", example: "Memorizing past exam answers ace the mock and fails the real exam. Understanding transfers; memorization doesn't." },
    ],
  },
  {
    subject: "Communication",
    moduleId: "sub-com",
    cards: [
      { front: "Active Listening", back: "Paraphrase before responding: 'so the issue is X because Y — right?' One habit prevents most misunderstandings.", example: "Repeating a friend's point back in your words changes their 'you never listen' into 'exactly!'." },
      { front: "Open Questions", back: "Questions that can't be answered yes/no invite the real story. One open question before one opinion.", example: "'What got in the way?' opens a diagnosis; 'Did you finish?' opens a defense." },
      { front: "SBI Feedback", back: "Situation → Behavior → Impact. Describe reality, never identity. Then ask what got in the way.", example: "'Tuesday's review, unverified figure, we lost trust' lands; 'you're careless' bounces." },
      { front: "The 2-Second Pause", back: "People's second sentences carry their real point. Silence is an invitation, not awkwardness.", example: "Wait two beats after 'I'm fine' and you'll often get what's actually wrong." },
      { front: "Wrong-Spotting", back: "The reflex to dismiss 90% useful feedback because 10% is inaccurate. Separate signal from delivery.", example: "The tone was unfair AND the point about deadlines was right. Keep the data, reject the packaging." },
    ],
  },
  {
    subject: "Learning Science",
    moduleId: "sub-learn",
    cards: [
      { front: "Forgetting Curve", back: "Memory decays fastest right after learning. Review early, then at expanding intervals to flatten the curve.", example: "1 day → 3 → 7 → 21: each successful recall buys a longer interval." },
      { front: "Retrieval Practice", back: "Pulling information OUT strengthens it; putting it in again (re-reading) barely does. The struggle is the strengthening event.", example: "Close the book, write everything you remember, then check. That gap you find IS the lesson." },
      { front: "Interleaving", back: "Mixing problem types beats blocking one type — real problems don't announce their category.", example: "Random chess puzzles transfer to games; 20 forks in a row transfers to fork-spotting drills." },
      { front: "Desirable Difficulties", back: "Conditions that slow acquisition often improve retention. Fluency feels like learning; effort IS learning.", example: "Spacing, testing, varied contexts — all feel worse than re-reading and all beat it." },
      { front: "Feynman Technique", back: "Explain it to a 12-year-old without jargon. Every stumble marks a real gap. Repair, re-explain.", example: "'Inflation is more money chasing the same bread' — if you can't simplify it, you don't own it yet." },
    ],
  },
];
