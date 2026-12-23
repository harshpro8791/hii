import type { Level, QuizQ } from "@/lib/types";

export type Exam = { level: Level; title: string; questions: QuizQ[] };

/** Level-up exams: pass (≥70%) to unlock the next level's lessons and techniques. */
export const EXAMS: Record<string, Exam[]> = {
  detective: [
    {
      level: "beginner",
      title: "Detective Foundations Exam",
      questions: [
        { q: "Which statement is a pure observation?", options: ["'The sill dust is unbroken and the latch is open'", "'A burglar climbed in'", "'The butler did it'", "'Something feels wrong'"], answer: 0, explain: "Observations state measurable facts; the rest are interpretations." },
        { q: "Why scan a scene in multiple passes?", options: ["Each pass asks a different question, catching different details", "It looks thorough", "One pass is legally required", "To pass time"], answer: 0, explain: "Attention is category-limited; changing the question changes what you notice." },
        { q: "Best FIRST question to a witness?", options: ["'Tell me everything you saw, from the beginning'", "'Was the jacket black?'", "'You saw the red car, right?'", "'Was he about 30?'"], answer: 0, explain: "Open free recall first — specific questions plant details." },
        { q: "'All keys on this ring open this door; this key is on the ring.' The conclusion 'it opens the door' is…", options: ["Valid deduction", "Induction", "A guess", "Abduction"], answer: 0, explain: "True premises + necessary conclusion = deduction." },
        { q: "Over time, an eyewitness's confidence typically…", options: ["Rises while accuracy decays", "Tracks accuracy perfectly", "Falls to zero", "Never changes"], answer: 0, explain: "Rehearsal inflates confidence; the memory trace itself fades." },
      ],
    },
    {
      level: "intermediate",
      title: "Detective Analysis Exam",
      questions: [
        { q: "Three articles all cite one press release. Independent sources?", options: ["One", "Three", "Four", "Zero"], answer: 0, explain: "Repetition is not corroboration — count independence." },
        { q: "The most informative next test of a hypothesis is usually…", options: ["The one that could most easily refute it", "Another confirming anecdote", "The cheapest to ignore", "The most impressive"], answer: 0, explain: "Disconfirmation carries more information than confirmation." },
        { q: "Before calling a behavior 'suspicious', you must first establish…", options: ["The baseline — what normal looks like", "A motive", "A suspect list", "A theory"], answer: 0, explain: "Significance is deviation from the normal, which must be known." },
        { q: "The strongest defense against change blindness is…", options: ["External records and structured comparison", "Concentrating harder", "Faster scanning", "Intuition"], answer: 0, explain: "Biological attention fails predictably; photos and checklists don't." },
        { q: "2, 6, 12, 20, 30, … next?", options: ["42", "40", "36", "44"], answer: 0, explain: "Differences 4,6,8,10,12 → 30+12 = 42." },
      ],
    },
    {
      level: "advanced",
      title: "Detective Mastery Exam",
      questions: [
        { q: "'Eliminate the impossible; whatever remains is the truth' hides which premise?", options: ["Your possibility list was complete", "The culprit is clever", "Evidence is physical", "Motives are obvious"], answer: 0, explain: "Elimination only works over an exhaustive hypothesis set." },
        { q: "In a cognitive interview, targeted questions come…", options: ["After free recall and context reinstatement", "First", "Never", "Only in writing"], answer: 0, explain: "Early specifics contaminate the free account." },
        { q: "The most reliable deception indicator is…", options: ["An account contradicting verified facts", "Gaze aversion", "Fidgeting", "Fast speech"], answer: 0, explain: "Mannerisms are near-chance; content verification works." },
        { q: "Open window latch + completely unbroken sill dust implies…", options: ["The 'break-in' was staged from inside", "A very careful burglar", "The window was never opened", "Fake dust"], answer: 0, explain: "Nobody passed through — the scene was arranged." },
        { q: "Every hypothesis is eliminated by the facts. You should…", options: ["Re-audit your 'facts' and hypothesis completeness", "Conclude it's supernatural", "Add more suspects", "Give up on logic"], answer: 0, explain: "Contradiction signals a wrong premise or a missing hypothesis." },
      ],
    },
  ],
  psychology: [
    {
      level: "beginner",
      title: "Psychology Foundations Exam",
      questions: [
        { q: "The four lenses on any behavior are…", options: ["Biological, cognitive, behavioral, social", "Good, bad, neutral, unknown", "Nature, nurture, luck, fate", "Mind, body, soul, spirit"], answer: 0, explain: "Multiple causes are the rule — check all four lenses." },
        { q: "The operant habit loop is…", options: ["Cue → routine → reward", "Reward → cue → routine", "Punishment → habit → cue", "Stimulus → response only"], answer: 0, explain: "Reinforced loops repeat: cue triggers routine, reward seals it." },
        { q: "Why are social feeds so sticky?", options: ["Variable-ratio reinforcement — unpredictable rewards", "Blue light", "Weak willpower", "Good content"], answer: 0, explain: "The 'maybe next scroll pays' schedule resists extinction most." },
        { q: "Working memory holds roughly…", options: ["4 chunks", "50 items", "Unlimited", "1 byte"], answer: 0, explain: "~4 chunks — chunking and external lists expand effective capacity." },
        { q: "The misinformation effect shows…", options: ["Post-event suggestions can alter sincere memories", "Memory is a recording", "Only children are suggestible", "Lying is contagious"], answer: 0, explain: "Recall rebuilds — suggested details get woven in as real." },
      ],
    },
    {
      level: "intermediate",
      title: "Reading People Exam",
      questions: [
        { q: "'Name it to tame it' works because…", options: ["Precise affect labeling reduces emotional reactivity", "Words are magic", "It distracts others", "Feelings vanish when spoken"], answer: 0, explain: "Granular labeling measurably lowers amygdala reactivity." },
        { q: "The best-supported regulation strategy is…", options: ["Reappraisal (reinterpretation)", "Suppression", "Explosion", "Rumination"], answer: 0, explain: "Reappraisal lowers distress; suppression raises load and leaks." },
        { q: "A single body-language gesture tells you…", options: ["Almost nothing — check baseline, clusters, context", "Exactly one emotion", "Whether they lie", "Their personality"], answer: 0, explain: "Only clustered deviations from baseline carry signal." },
        { q: "The strongest antidote to Asch-style conformity is…", options: ["One dissenting ally", "A louder voice", "More members", "Longer debate"], answer: 0, explain: "Breaking unanimity collapses the pressure." },
        { q: "Keeping a failing project because of years invested is…", options: ["Sunk cost fallacy", "Anchoring", "Halo effect", "Availability"], answer: 0, explain: "Rational choice looks forward; sunk cost smuggles the past in." },
      ],
    },
    {
      level: "advanced",
      title: "Defense & Ethics Exam",
      questions: [
        { q: "The best defense against gaslighting is…", options: ["Contemporaneous written records + outside perspective", "Arguing harder", "Trusting memory", "Complying"], answer: 0, explain: "Records anchor your reality against systematic denial." },
        { q: "The most informative test of a request's legitimacy is…", options: ["How they respond to your pause and verification", "Their confidence", "Their citations", "Their speed"], answer: 0, explain: "Legitimate requests tolerate delay; manipulation attacks it." },
        { q: "The consent test for ethical persuasion asks…", options: ["Would the process survive full disclosure?", "Did they say yes?", "Was it legal?", "Did it work?"], answer: 0, explain: "If seeing your method would end their endorsement, it's manipulation." },
        { q: "The broken-record technique works because…", options: ["New justifications are new handles for pressure", "Repetition is rude", "It confuses people", "Silence wins"], answer: 0, explain: "Stop supplying handles; calmly repeat the boundary." },
        { q: "The common signature of coercive patterns is…", options: ["Your independence and options shrink over time", "Raised voices", "Obvious cruelty early", "Gifts"], answer: 0, explain: "The trajectory — not any single act — is the alarm." },
      ],
    },
  ],
  fitness: [
    {
      level: "beginner",
      title: "Training Foundations Exam",
      questions: [
        { q: "Fitness adaptation happens mainly…", options: ["During recovery between sessions", "During the hardest set", "Only in gyms", "While stretching"], answer: 0, explain: "Training is stimulus; sleep and food build the adaptation." },
        { q: "Sharp joint pain mid-exercise means…", options: ["Stop that movement, reassess range/load", "Push through", "Add weight", "Ignore it"], answer: 0, explain: "Sharp pain is a stop sign — regress or substitute." },
        { q: "A beginner's typical RPE zone is…", options: ["5–6 ('several more reps possible')", "9–10", "1–2", "Max effort daily"], answer: 0, explain: "Consistency is bought by finishing with something left." },
        { q: "The talk test says base endurance pace is…", options: ["A pace where you can speak in sentences", "Breathless", "Maximum sprint", "Heart rate 190"], answer: 0, explain: "Conversational effort ≈ aerobic base zone." },
        { q: "Mobility differs from flexibility because it includes…", options: ["Strength and control through the range", "Passive length only", "Bouncing", "Pain tolerance"], answer: 0, explain: "Usable range is range you can control." },
      ],
    },
    {
      level: "intermediate",
      title: "Strength & Engine Exam",
      questions: [
        { q: "All sets hit the top of the rep range cleanly. Next?", options: ["Harder variation, reset to lower reps (double progression)", "50 fast reps", "Skip the pattern", "Only add sets forever"], answer: 0, explain: "Reps first, then difficulty — climb again." },
        { q: "Weekly volume increases should stay near…", options: ["≤10% — tissue adapts slower than enthusiasm", "50%", "100%", "No limit"], answer: 0, explain: "Overuse injury is load outrunning adaptation." },
        { q: "Which covers the 'pull' pattern?", options: ["Rows", "Squats", "Planks", "Bridges"], answer: 0, explain: "Balance push and pull to protect shoulders." },
        { q: "Tempo '3-1-1' means…", options: ["3s lower, 1s pause, 1s up", "3 sets 1 rep", "3 reps fast", "3 minutes rest"], answer: 0, explain: "Time-under-tension is free intensity." },
        { q: "Good posture is best defined as…", options: ["The capacity to move easily between positions", "One rigid position held all day", "A straight spine always", "Standing desks"], answer: 0, explain: "The best posture is the next one — move every 30–45 min." },
      ],
    },
    {
      level: "advanced",
      title: "Martial Arts & Safety Exam",
      questions: [
        { q: "Which is appropriate for solo practice?", options: ["Stances, footwork and slow form walking", "Full-contact sparring", "Joint locks on friends", "Board breaking"], answer: 0, explain: "Contact and advanced work require a qualified instructor." },
        { q: "The first layer of real self-defence is…", options: ["Awareness, distance, de-escalation, escape", "A secret technique", "Winning fights", "Strength"], answer: 0, explain: "Avoidance dominates outcomes; technique is the last layer." },
        { q: "A stranger keeps closing distance after you step back. You…", options: ["Set a firm boundary and move toward people/exits now", "Wait for intent", "Match their stance", "Argue"], answer: 0, explain: "Boundary tests are information — act while escape is easy." },
        { q: "Legally, self-defence force must generally be…", options: ["Reasonable and necessary against an imminent threat", "Whatever wins", "Pre-emptive always", "Unlimited if angry"], answer: 0, explain: "Laws vary; escape is always the cleanest outcome." },
        { q: "Horse stance training primarily builds…", options: ["Leg endurance, structure and body awareness", "Punching power", "Speed", "Flexibility only"], answer: 0, explain: "Static structure work is the safe solo foundation." },
      ],
    },
  ],
  sports: [
    {
      level: "beginner",
      title: "Athletic Base Exam",
      questions: [
        { q: "The athletic pyramid's base is…", options: ["Movement quality", "Max sprints", "Tricks", "Heavy singles"], answer: 0, explain: "Move well → strong → fast → skilled, in order." },
        { q: "Typical simple visual reaction time is…", options: ["200–300ms", "50ms", "1 second", "5ms"], answer: 0, explain: "Margins are trainable; anticipation is the bigger lever." },
        { q: "Elite players seem faster mainly because they…", options: ["Anticipate from early cues", "Have 100ms reflexes", "Guess", "Are younger"], answer: 0, explain: "Cue-reading starts their response before the obvious event." },
        { q: "Speed work is best structured as…", options: ["Short quality bursts with full recovery", "Exhausting sprints daily", "Speed while tired", "Only jogging"], answer: 0, explain: "Fatigued speed practice trains slowness." },
        { q: "A pre-performance routine mainly…", options: ["Anchors attention to controllables", "Looks pro", "Delays play", "Is superstition"], answer: 0, explain: "It occupies the channel anxiety would fill." },
      ],
    },
    {
      level: "intermediate",
      title: "Agility & Focus Exam",
      questions: [
        { q: "The most underrated part of agility is…", options: ["Deceleration (braking) mechanics", "Top speed", "Shoes", "Stretching mid-sprint"], answer: 0, explain: "You change direction only as well as you absorb force." },
        { q: "Good braking posture is…", options: ["Soft knees, hips back, chest over knees", "Locked knees upright", "Stiff heels-first", "Eyes down"], answer: 0, explain: "Load through hips/quads quietly — protects and reaccelerates." },
        { q: "A well-designed cue word is…", options: ["'Smooth' (process)", "'Don't choke'", "'Win'", "'They're watching'"], answer: 0, explain: "Process cues direct action; negations aim at threat." },
        { q: "The 3-second mistake rule is…", options: ["Acknowledge, extract one lesson, next job", "Dwell 3 minutes", "Blame someone", "Quit"], answer: 0, explain: "Fast reset keeps attention on the next controllable." },
        { q: "Honest progress is read from…", options: ["Weekly averages under consistent conditions", "One lucky best", "Feelings", "Others' numbers"], answer: 0, explain: "Averages filter noise." },
      ],
    },
    {
      level: "advanced",
      title: "Performance Science Exam",
      questions: [
        { q: "A 3-week plateau suggests…", options: ["Change stimulus or recovery before adding volume", "Quit", "Double everything", "Ignore it"], answer: 0, explain: "Adjust the stimulus/recovery balance." },
        { q: "Anticipation is best trained by…", options: ["Predict-and-check on real footage", "More simple reaction clicks", "Random guessing", "Watching passively"], answer: 0, explain: "Prediction with feedback builds cue-reading fastest." },
        { q: "Reaction metrics should be compared…", options: ["Same time of day, warm-up and conditions", "Whenever convenient", "Only bests", "Across sports"], answer: 0, explain: "Consistency makes comparisons meaningful." },
        { q: "When a weekly average beats your best week…", options: ["Raise the standard one notch", "Triple the load", "Rest a month", "Change sports"], answer: 0, explain: "Progressive overload, one notch at a time." },
        { q: "Pressure narrows attention. The physical reset is…", options: ["Long exhale + shoulder release + neutral gaze", "Holding breath", "Faster breathing", "Clenching"], answer: 0, explain: "The exhale widens attention back to useful." },
      ],
    },
  ],
  mind: [
    {
      level: "beginner",
      title: "Mind Foundations Exam",
      questions: [
        { q: "The strengthening event in memory training is…", options: ["Effortful retrieval", "Re-reading", "Highlighting", "Passive listening"], answer: 0, explain: "The struggle to recall consolidates — the testing effect." },
        { q: "A phone's mere presence on the desk…", options: ["Measurably reduces cognitive capacity", "Has no effect if silent", "Improves focus", "Only matters when ringing"], answer: 0, explain: "'Brain drain' — remove it from the room." },
        { q: "In anchor meditation, the training rep is…", options: ["Noticing wandering and returning", "Never wandering", "Breathing faster", "Blank mind"], answer: 0, explain: "The return is the exercise; drift is the weight." },
        { q: "A research-supported daily meditation dose is…", options: ["5–10 minutes", "3 hours", "Once a month", "Weekends only"], answer: 0, explain: "Consistent short practice beats rare marathons." },
        { q: "1-9-8-4-2-0-2-6 becomes two chunks via…", options: ["Chunking ('1984', '2026')", "Speed reading", "Repetition", "Luck"], answer: 0, explain: "Compression expands effective working memory." },
      ],
    },
    {
      level: "intermediate",
      title: "Control & Calculation Exam",
      questions: [
        { q: "Urge surfing means…", options: ["Observing the urge's rise and fall without acting", "Suppressing hard", "Giving in fast", "Permanent distraction"], answer: 0, explain: "Waves crest and fall in minutes — learn it experientially." },
        { q: "The best time to set impulse rules is…", options: ["When calm, before temptation", "Mid-urge", "After giving in", "Never"], answer: 0, explain: "Calm-you writes policy for tempted-you." },
        { q: "Mentally: 47 + 38 =", options: ["85", "75", "95", "815"], answer: 0, explain: "Left to right: 70 + 15 = 85." },
        { q: "39 × 6 is fastest as…", options: ["40×6 − 6 = 234", "Adding 39 six times", "9×6 then 3×6", "Guessing"], answer: 0, explain: "Compensation: round, multiply, subtract excess." },
        { q: "Smooth re-reading feels like learning but…", options: ["Is mostly a fluency illusion", "Is optimal", "Beats testing", "Builds chunks"], answer: 0, explain: "Trust the struggle, distrust the glide." },
      ],
    },
    {
      level: "advanced",
      title: "Reasoning Mastery Exam",
      questions: [
        { q: "A knight returns to its start color after odd moves? The killer tool is…", options: ["An invariant (color parity)", "Brute force", "Guessing", "A bigger board"], answer: 0, explain: "Each move flips color — odd moves end opposite. Impossible." },
        { q: "When forward search explodes, try…", options: ["Working backward from the goal", "More branching", "Random moves", "Quitting"], answer: 0, explain: "Reverse steps often collapse the search space." },
        { q: "You're stuck on a problem. The meta-move is…", options: ["Name your current tool, then switch tools", "Push the same tool harder", "Take a permanent break", "Blame the problem"], answer: 0, explain: "Stuckness is usually one tool past its usefulness." },
        { q: "Puzzle skill transfers to real games only if you…", options: ["Interleave types and play real games", "Do more of the same puzzle", "Memorize solutions", "Avoid games"], answer: 0, explain: "Transfer must be trained — components plus integration." },
        { q: "Deliberate practice requires…", options: ["Edge-of-ability sub-skills + feedback + correction", "Total hours", "Enjoyment", "Talent"], answer: 0, explain: "Structure of hours beats volume of hours." },
      ],
    },
  ],
  creative: [
    {
      level: "beginner",
      title: "Craft Foundations Exam",
      questions: [
        { q: "Shaky, tiring handwriting usually comes from…", options: ["Excessive grip pressure", "Cheap paper", "Wrong ink", "Writing slowly"], answer: 0, explain: "Light tripod grip; tension kills flow." },
        { q: "Long sweeping strokes should come from…", options: ["Forearm/shoulder movement", "Finger wiggling", "Wrist only", "Moving paper"], answer: 0, explain: "Big muscles draw smooth arcs." },
        { q: "C is found…", options: ["Just left of the two-black-key group", "Right of the three-black group", "In the middle always", "It's a black key"], answer: 0, explain: "The 2-black landmark anchors C in every octave." },
        { q: "Finger numbering: the thumb is…", options: ["1", "5", "0", "3"], answer: 0, explain: "Thumb 1 → pinky 5." },
        { q: "A whole note lasts…", options: ["4 beats", "1 beat", "2 beats", "½ beat"], answer: 0, explain: "Whole 4 → half 2 → quarter 1 → eighth ½." },
      ],
    },
    {
      level: "intermediate",
      title: "Letters & Harmony Exam",
      questions: [
        { q: "Improving your 'o' directly improves…", options: ["a, c, d, e, g, q — the oval family", "Only o", "k and x", "Nothing"], answer: 0, explain: "Shared stroke engines transfer family-wide." },
        { q: "Word spacing rule of thumb:", options: ["An 'o' should fit between words", "Two fingers", "No space", "Random"], answer: 0, explain: "Proportional to your letter size." },
        { q: "The major scale pattern is…", options: ["W W H W W W H", "All whole steps", "H H W H H W H", "Random"], answer: 0, explain: "One pattern generates all twelve major scales." },
        { q: "G major contains which black key?", options: ["F#", "Bb", "C#", "None"], answer: 0, explain: "Apply the pattern from G — the 7th must be F#." },
        { q: "The C major triad is…", options: ["C E G", "C D E", "C F G", "C Eb G"], answer: 0, explain: "Root + 4 semitones + 3 more." },
      ],
    },
    {
      level: "advanced",
      title: "Craft Mastery Exam",
      questions: [
        { q: "The best first formal calligraphy hand is…", options: ["Italic — practical, oval-based", "Copperplate", "Blackletter", "Gothic"], answer: 0, explain: "Italic transfers from ordinary handwriting with modest tools." },
        { q: "Copperplate's thick-thin contrast comes from…", options: ["Nib flex under pressure on downstrokes", "Two pens", "Ink type", "Paper"], answer: 0, explain: "Pointed nibs spread on pressured downstrokes." },
        { q: "The universal piece-learning loop is…", options: ["Chunk until clean → chain → raise tempo", "Full speed first", "Random bars", "Listening only"], answer: 0, explain: "Isolated clean chunks assemble into fluent wholes." },
        { q: "Ode to Joy starts on E with finger 3 because…", options: ["The whole phrase fits one hand position", "Tradition", "3 is strongest", "It doesn't matter"], answer: 0, explain: "Fingering is planning — the right start removes shifts." },
        { q: "Italic x-height is measured in…", options: ["Pen-widths (≈5)", "Centimeters always", "Pixels", "Inches"], answer: 0, explain: "Pen-width units keep proportion at any scale." },
      ],
    },
  ],
  subjects: [
    {
      level: "beginner",
      title: "General Knowledge Exam",
      questions: [
        { q: "A single published study is best treated as…", options: ["A data point awaiting replication", "Settled truth", "Definitely false", "An opinion"], answer: 0, explain: "Confidence accrues through independent replication." },
        { q: "50/30/20 splits income into…", options: ["Needs / wants / saving+debt", "Rent / food / fun", "Tax / bills / tips", "Past / present / future"], answer: 0, explain: "A scaffold — keep the savings bucket non-negotiable." },
        { q: "'Pay yourself first' means…", options: ["Automate saving on payday", "Buy a monthly gift", "Spend then save leftovers", "Avoid all wants"], answer: 0, explain: "The transfer happens before discretionary spending." },
        { q: "DNS's job is…", options: ["Names → IP addresses", "Encryption", "Storing sites", "Blocking ads"], answer: 0, explain: "The internet's phone book." },
        { q: "Hearing only what confirms your view is…", options: ["Level 1 listening (downloading)", "Empathic", "Generative", "Active"], answer: 0, explain: "The default level — recognizing it is the first rep." },
      ],
    },
    {
      level: "intermediate",
      title: "Applied Subjects Exam",
      questions: [
        { q: "A fridge cools inside; total entropy…", options: ["Still rises — more disorder dumped outside", "Decreases overall", "Is unchanged", "Becomes zero"], answer: 0, explain: "Local order is bought with greater exported disorder." },
        { q: "In Stoicism, which is 'up to you'?", options: ["Your judgment and next action", "Exam difficulty", "Others' opinions", "Traffic"], answer: 0, explain: "Invest in the controllable column." },
        { q: "'Would this be acceptable if everyone did it?' tests…", options: ["Universalizable duty (deontology)", "Consequences", "Virtue", "Egoism"], answer: 0, explain: "Kant's universalizability check." },
        { q: "The Rule of 72 estimates…", options: ["Doubling time (72 ÷ rate)", "Tax bracket", "Expenses", "Credit score"], answer: 0, explain: "At 8%, money doubles in ~9 years." },
        { q: "On HTTPS your provider can still see…", options: ["The destination, not the content", "Everything typed", "Nothing", "Passwords"], answer: 0, explain: "Encryption hides content; addressing metadata remains." },
      ],
    },
    {
      level: "advanced",
      title: "Subject Mastery Exam",
      questions: [
        { q: "Pre-registration prevents…", options: ["Changing predictions after seeing data", "Slow research", "Peer review", "Statistics"], answer: 0, explain: "Locked predictions remove false-positive freedom." },
        { q: "The three ethical lenses disagree. You should…", options: ["Gather more facts and seek creative options", "Pick a favorite lens forever", "Flip a coin", "Ignore ethics"], answer: 0, explain: "Conflict is information — hard cases need more work." },
        { q: "Same monthly investment, 10 years earlier start → …", options: ["Dramatically larger (time dominates)", "Slightly larger", "Identical", "Smaller"], answer: 0, explain: "Exponentials back-load their fireworks." },
        { q: "A feed optimized for engagement will…", options: ["Show what keeps you watching, not what's true", "Prioritize accuracy", "Randomize", "Ignore behavior"], answer: 0, explain: "Systems deliver their objective — know it." },
        { q: "Conditions that slow acquisition but improve retention are…", options: ["Desirable difficulties (spacing, testing, interleaving)", "Fluency traps", "Re-reading", "Highlighting"], answer: 0, explain: "Slow now, durable later." },
      ],
    },
  ],
  chess: [
    {
      level: "beginner",
      title: "Chess Rules Exam",
      questions: [
        { q: "King NOT in check but no legal moves anywhere. Result?", options: ["Stalemate — draw", "Checkmate", "You win", "Replay"], answer: 0, explain: "No check + no legal moves = stalemate." },
        { q: "Which piece jumps over others?", options: ["Knight", "Bishop", "Queen", "Rook"], answer: 0, explain: "Only the knight leaps." },
        { q: "Castling is illegal when…", options: ["The king passes through an attacked square", "The rook is on h-file", "You lost a pawn", "It's move 20"], answer: 0, explain: "Not in, through, or into check; both pieces unmoved." },
        { q: "You take a defended pawn with your queen; they recapture. Net?", options: ["−8 points", "+1", "Even", "+9"], answer: 0, explain: "Count the whole chain: Q(9) for P(1)." },
        { q: "The three opening jobs are…", options: ["Center, development, king safety", "Attack, sacrifice, mate", "Pawns, pawns, pawns", "Queen raids"], answer: 0, explain: "Everything else is decoration." },
      ],
    },
    {
      level: "intermediate",
      title: "Tactics & Endgame Exam",
      questions: [
        { q: "A knight checks the king while attacking the queen. That's…", options: ["A royal fork", "A pin", "A skewer", "Zugzwang"], answer: 0, explain: "One piece, two targets — the check forces abandonment." },
        { q: "Attacker → rook → queen on one line (rook must move). Pattern?", options: ["Skewer", "Pin", "Fork", "Stalemate"], answer: 0, explain: "Valuable in front, prize behind." },
        { q: "The cheapest prevention of back-rank mate is…", options: ["Luft — h3/h6 for the king", "More pawns on f7", "Trading rooks", "Castling long"], answer: 0, explain: "One escape square defuses the pattern." },
        { q: "Opposition means…", options: ["Kings face each other, one square apart; the side NOT to move has it", "Both attack", "Queen trade", "Pawn races"], answer: 0, explain: "The mover must yield ground." },
        { q: "The square rule tells you…", options: ["Whether the enemy king catches a passed pawn", "Piece values", "Checkmate patterns", "Draw offers"], answer: 0, explain: "Can the king step into the pawn's promotion square? No counting needed." },
      ],
    },
    {
      level: "advanced",
      title: "Chess Mastery Exam",
      questions: [
        { q: "Double check is special because…", options: ["Only a king move is legal", "It's illegal", "It draws", "It wins the queen"], answer: 0, explain: "You can't block or capture two attackers at once." },
        { q: "In Philidor's Legacy, 3.Qg8+!! Rxg8 wins because…", options: ["The forced capture seals the king's last flight — Nf7# follows", "The queen was worthless", "It wins the rook", "It promotes"], answer: 0, explain: "The rook is decoyed into smothering its own king." },
        { q: "An outpost is…", options: ["A square no enemy pawn can ever attack", "Any center square", "The corner", "A castled king"], answer: 0, explain: "A knight there can never be chased by pawns." },
        { q: "No tactics available. The best general plan is…", options: ["Improve your worst-placed piece", "Shuffle the queen", "Push random pawns", "Offer a draw"], answer: 0, explain: "Small permanent improvements compound." },
        { q: "In a discovered attack, the moving piece…", options: ["Can go anywhere — even en prise — if the discovery is check", "Must stay defended", "Must capture", "Cannot move"], answer: 0, explain: "The unveiled check must be answered first." },
      ],
    },
  ],
};
