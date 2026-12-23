export type ScenarioOption = { text: string; points: 0 | 1 | 2; feedback: string };
export type ScenarioStep = { situation: string; options: ScenarioOption[] };
export type Scenario = {
  id: string;
  title: string;
  skill: string;
  intro: string;
  steps: ScenarioStep[];
  debrief: string;
};

export const PSY_SCENARIOS: Scenario[] = [
  {
    id: "scn-guilt",
    title: "The Guilt Trip",
    skill: "Manipulation resistance",
    intro: "A relative keeps pushing you to lend money you can't spare. Watch which levers get pulled — and choose your responses.",
    steps: [
      {
        situation: "“After everything I've done for you over the years… and now you won't help me for one week? Family helps family. I guess I know where I stand.”",
        options: [
          { text: "“I'm grateful for everything you've done. That's real — and it doesn't change my answer. I can't lend this.”", points: 2, feedback: "Perfect: gratitude acknowledged, obligation lever separated from the decision. Warm tone, firm boundary." },
          { text: "“Okay fine, but only this once… I'll figure something out.”", points: 0, feedback: "The lever worked. Manufactured obligation converted past gifts into present debt — and 'this once' teaches that pressure pays." },
          { text: "“Wow, so you're admitting you only helped me to control me?”", points: 1, feedback: "You saw the lever but escalated. Naming motives attacks identity; you can refuse the lever without prosecuting the person." },
        ],
      },
      {
        situation: "“Everyone else in this family would help. Your cousin already said yes. You're the only one being like this. Don't you care about us at all?”",
        options: [
          { text: "“Maybe others can — I can't. My caring isn't measured by this loan. The answer stays no.”", points: 2, feedback: "Social proof + guilt defused in one move: you declined to let the group set your boundary or define your caring." },
          { text: "“Wait, cousin said yes? Let me ask them what's going on…”", points: 1, feedback: "Verifying triangulated claims is legitimate — but mid-pressure it becomes a delay that keeps you engaged. Verify later; the boundary stands now." },
          { text: "“If everyone helps, then you don't need me. Fine, I'll send something.”", points: 0, feedback: "Sarcasm plus surrender — the worst of both. The frame ('caring = paying') went unchallenged and won." },
        ],
      },
      {
        situation: "“I'm not asking anymore. I'm just saying: when you need me someday, remember today. Think about it tonight — I need an answer by tomorrow morning.”",
        options: [
          { text: "“I've thought about it. My answer is the same, and a deadline doesn't change it. I hope you understand.”", points: 2, feedback: "Threat + artificial urgency both refused. Broken record: no new justifications, no new handles, calm repetition." },
          { text: "“Let me sleep on it and see what I can move around…”", points: 0, feedback: "The deadline worked — you're now negotiating against yourself overnight. The pause was theirs, not yours." },
          { text: "“That sounds like a threat. Are you threatening me?”", points: 1, feedback: "You noticed the coercion, but the confrontation invites a fight about labels instead of ending the pressure. Name it to yourself; hold the line out loud." },
        ],
      },
    ],
    debrief: "Three levers, one pattern: manufactured obligation → social proof + guilt → threat + urgency. The counters that worked: separate gratitude from compliance, refuse to let caring be defined by paying, and treat deadlines as information, not commands. Notice the winning responses stayed warm — boundaries don't need coldness, just consistency.",
  },
  {
    id: "scn-urgency",
    title: "The Urgent Deal",
    skill: "Pressure recognition",
    intro: "An online 'investment mentor' slides into your messages. Every sentence is engineered. Spot the engineering.",
    steps: [
      {
        situation: "“Bro I made ₹40k this week from my phone. I only mentor 5 people and 3 spots are gone. Sending you the link now — it expires in 20 minutes. Don't overthink, overthinkers stay broke 😅”",
        options: [
          { text: "Close the message. Scarcity + urgency + identity attack in one paragraph is a fraud fingerprint, not an opportunity.", points: 2, feedback: "Correct read: three levers stacked (scarcity, deadline, 'smart people act fast') — legitimate opportunities survive a night's sleep." },
          { text: "“What's the strategy? Send me some proof of the ₹40k first.”", points: 1, feedback: "Skepticism is good, but screenshots are trivially faked — engaging asks the scammer for their strongest weapon: fabricated proof." },
          { text: "“20 minutes is tight but the spot might be worth it — what's the minimum?”", points: 0, feedback: "The deadline did its job: you're negotiating terms inside their frame instead of questioning the frame." },
        ],
      },
      {
        situation: "You didn't reply. Next day: “Hey, I held a spot for you because I liked your energy. My last student doubled her savings in a month — she's a single mom, no excuses. I believe in you more than you believe in yourself.”",
        options: [
          { text: "“Held a spot” contradicts yesterday's expiry — manufactured favor + flattery + comparison. Block and report.", points: 2, feedback: "You caught the inconsistency (the deadline was fake) and the new levers: unrequested favor (reciprocity), flattery, and a comparison designed to shame." },
          { text: "“That's kind of you to hold it. What exactly would I be paying for?”", points: 1, feedback: "Politeness is being used against you — the 'held spot' creates a debt you never accepted. Questions keep you in the funnel." },
          { text: "“If a single mom can do it, maybe I'm just making excuses. Okay, tell me more.”", points: 0, feedback: "The comparison lever landed exactly as designed: shame converted into compliance." },
        ],
      },
      {
        situation: "Final message: “Last chance. If you walk away, that's on you — I can't help people who don't want to win. Sending the payment QR in 10 minutes.”",
        options: [
          { text: "No response. Block, report, and warn a friend who might get the same script. The 'last chance' is the third 'last chance'.", points: 2, feedback: "Perfect: loss-framing + identity pressure refused; protecting others completes the defense. Note the pattern — every 'final' deadline was followed by another." },
          { text: "“Fine, but I'll only send a small amount to test it.”", points: 0, feedback: "'Small test amounts' are the scam's favorite on-ramp — early fake returns are paid from your own money to bait the big transfer." },
          { text: "“You're a scammer.” — then keep arguing to make them admit it.", points: 1, feedback: "Right conclusion, wrong move: arguing feeds engagement and gives them material to refine the script. Verdicts don't need confessions." },
        ],
      },
    ],
    debrief: "The full fingerprint: stacked urgency/scarcity, fake deadlines that quietly reset, unrequested favors, flattery, shame comparisons, loss-framing, and 'thinking is losing'. The universal counter appeared in every winning answer: the pause. Legitimate offers survive delay and verification — manipulation degrades under both. And remember: you never owe a response to engineered pressure.",
  },
  {
    id: "scn-eq",
    title: "The Angry Teammate",
    skill: "Emotional intelligence",
    intro: "A teammate explodes at you in front of others after a missed deadline. Your move shapes what happens next — for both of you.",
    steps: [
      {
        situation: "“You ALWAYS do this! The whole team stays late because of YOU. Do you even care about this project?” (Everyone is watching. Your heart rate spikes.)",
        options: [
          { text: "One slow exhale. “You're furious, and the late nights are real. Let's fix the deadline problem — can we talk for five minutes?”", points: 2, feedback: "Textbook: physiological reset, validate the feeling AND the fact, redirect to the problem, lower the audience temperature. No identity fight." },
          { text: "“Always? I stayed late twice last week. Maybe check facts before attacking people.”", points: 1, feedback: "Factually fair, emotionally escalatory — 'always' was hyperbole, and litigating it mid-explosion pours fuel. Correct later; de-escalate now." },
          { text: "“Oh I don't care? Where were YOU when the client changed the scope?”", points: 0, feedback: "Counter-attack: two nervous systems now fight for status in front of an audience. The deadline problem is now the third problem." },
        ],
      },
      {
        situation: "In private, still hot: “I've covered for you twice. My manager noticed. I'm done being the responsible one.”",
        options: [
          { text: "“That sounds exhausting — carrying it and feeling unnoticed. The scope change hit me blind, but the handoff was my miss. Here's what I'll change…”", points: 2, feedback: "Validation without total capitulation: their load acknowledged, your actual share owned specifically, repair proposed. This is the full repair sequence." },
          { text: "“Look, mistakes happen. You're making this bigger than it is.”", points: 0, feedback: "Dismissal: telling someone their feeling is oversized guarantees escalation — now they must prove the size of it." },
          { text: "“Sorry. It won't happen again.” (It might.)", points: 1, feedback: "Apology without specifics or a mechanism reads as appeasement — and an unkept promise spends the last of the trust." },
        ],
      },
      {
        situation: "Cooling down: “I shouldn't have blown up in front of everyone. But I need to know this won't repeat.”",
        options: [
          { text: "“Thanks for saying that — the public part stung. Agreed on a mechanism: I'll flag risk 48h early, and we renegotiate scope in writing. Deal?”", points: 2, feedback: "Accept the repair, name your own hurt once (cleanly), convert the whole conflict into a system. Conflicts end in mechanisms, not vibes." },
          { text: "“Yeah well, everyone saw you lose it. Not my problem.”", points: 0, feedback: "They offered repair; you chose the last word. Score settled, relationship damaged, mechanism missing — the deadline problem survives to round two." },
          { text: "“It's fine, don't worry about it.” (You're still hurt.)", points: 1, feedback: "Suppression buys peace today and leaks later. 'It's fine' when it isn't trains them to miss your real signals." },
        ],
      },
    ],
    debrief: "The winning path: regulate your body first (long exhale), validate feelings without litigating hyperbole, own your specific share, and end in a mechanism. Notice what never worked: counter-attack, dismissal, empty apology, and suppressed resentment. Emotional intelligence isn't niceness — it's the sequence that converts heat into repair.",
  },
  {
    id: "scn-bias",
    title: "The Confident Claim",
    skill: "Critical thinking",
    intro: "A friend shares a viral post with total confidence. Your job: think clearly without becoming a jerk about it.",
    steps: [
      {
        situation: "“Look — 90% of successful CEOs wake up at 4am. Science says early rising CAUSES success. I'm setting my alarm for 3:50. You should too.”",
        options: [
          { text: "“Interesting stat — where's it from? And how many unsuccessful people also wake at 4? We'd need that number to compare.”", points: 2, feedback: "Perfect: source check + base-rate question (the missing denominator). Survivorship bias exposed without attacking your friend." },
          { text: "“That's obviously nonsense. Correlation isn't causation, everyone knows that.”", points: 1, feedback: "Right principle, wrong delivery — a lecture triggers defense, not thought. The base-rate question would have let them discover it themselves." },
          { text: "“Wow, setting mine too. Successful people can't be wrong.”", points: 0, feedback: "Halo effect + authority worship: success in one domain treated as evidence in another, and the stat's origin never checked." },
        ],
      },
      {
        situation: "“Fine, but look at this headline: 'Coffee DOUBLES rare disease risk!' I'm quitting coffee today. My aunt shared it, she's never wrong about health stuff.”",
        options: [
          { text: "“Doubles from what to what? 1-in-a-million to 2-in-a-million is still tiny. Let's find the actual study before you quit anything.”", points: 2, feedback: "Relative vs absolute risk — the single most common health-headline trick. And 'aunt is never wrong' is authority outside her domain." },
          { text: "“Headlines exaggerate, just ignore all of them.”", points: 1, feedback: "Cynicism is laziness wearing skepticism's coat — some headlines are accurate. The skill is checking, not blanket dismissal." },
          { text: "“Scary. I'm quitting too — better safe than sorry.”", points: 0, feedback: "Availability + authority: a vivid headline and a trusted relative replaced the actual numbers. The absolute risk never entered the room." },
        ],
      },
      {
        situation: "“You always poke holes in everything. Why can't you just believe something for once? You think you're smarter than everyone?”",
        options: [
          { text: "“Fair hit — I don't want to be the guy who audits every share. I poke holes in my own beliefs too. Want me to send the study so we can both look?”", points: 2, feedback: "The relationship layer matters: acknowledge the pattern, show symmetry (you audit yourself too), offer shared inquiry instead of verdicts." },
          { text: "“I'm just using logic. If that threatens you, that's a you problem.”", points: 0, feedback: "Being right became being superior. You won the argument and lost the person — and they'll now share the next post with everyone except you." },
          { text: "“Sorry, you're right, I'll stop questioning things.”", points: 1, feedback: "Capitulation teaches that emotional pressure beats evidence — the same manipulation lever from other scenarios, now accidentally reinforced by you." },
        ],
      },
    ],
    debrief: "Three biases defused: survivorship (missing denominator), relative-risk framing (doubles of tiny is tiny), and authority-outside-domain. But the third step is the real lesson: critical thinking without social grace becomes arrogance, and arrogance ends your access to people's reasoning. Ask questions, audit yourself symmetrically, and investigate together — steel-man with warmth.",
  },
];
