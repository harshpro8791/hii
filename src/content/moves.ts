import type { Drill, Level } from "@/lib/types";

export type Technique = {
  id: string;
  name: string;
  level: Level;
  kind: string;
  steps: string[];
  dose: string;
  safety: string;
  mistake: string;
  seconds: number;
  supervision?: boolean;
};

/** Solo-safe progression from zero. Contact, sparring and advanced dynamics require a qualified instructor. */
export const TECHNIQUES: Technique[] = [
  {
    id: "mv-horse", name: "Horse Stance (Mabu)", level: "beginner", kind: "Stance",
    steps: [
      "Stand tall, feet together. Step the right foot out until feet are about double shoulder-width, toes pointing forward.",
      "Bend both knees and 'sit' as if onto a high stool — start shallow (knees bent ~30°), depth comes with weeks, not minutes.",
      "Tuck the pelvis slightly, lengthen the spine, crown of the head reaching up. Shoulders relaxed, hands chambered at hips or held forward.",
      "Breathe slowly into the belly. Hold 15–20 seconds, stand up, shake out, repeat. Knees track over toes — never cave inward.",
    ],
    dose: "3 × 20s hold, 30s rest", safety: "Shallow depth first; stop at any sharp knee pain. A wall behind you builds confidence.",
    mistake: "Sitting too deep too soon — depth is earned by weeks of comfortable holds, not day-one ambition.", seconds: 45,
  },
  {
    id: "mv-bow", name: "Bow Stance (Gongbu)", level: "beginner", kind: "Stance",
    steps: [
      "From standing, step one foot forward about two shoulder-widths.",
      "Bend the front knee until it sits over the ankle (not past the toes); back leg straight but not locked.",
      "Weight ~60% front, 40% back. Hips square forward, spine tall, shoulders over hips.",
      "Hold 10s, switch legs by pivoting on the balls of the feet — the stance 'rotates' through the middle. Repeat both sides.",
    ],
    dose: "3 × 10s per side", safety: "Front knee over ankle, back heel grounded. Reduce step length if the back heel lifts.",
    mistake: "Leaning the chest past the front knee — power comes from structure, not tipping forward.", seconds: 45,
  },
  {
    id: "mv-guard", name: "Guard & Stance Switch", level: "beginner", kind: "Defense basics",
    steps: [
      "Stand in a short staggered stance, dominant side back, knees soft.",
      "Raise both hands: rear hand by the cheekbone, lead hand slightly forward, elbows heavy and close to ribs, chin slightly tucked.",
      "Shoulders relaxed — the guard is a frame, not a shrug. Eyes forward through the 'window' between hands.",
      "Switch stance with a small shuffle (rear foot slides back as lead slides forward), keeping the head level — no bouncing.",
    ],
    dose: "3 × 30s with 5 switches", safety: "Solo air practice only. Guard habits are built here; testing them belongs in a supervised class.",
    mistake: "Flared elbows and lifted shoulders — a tense guard tires in seconds and leaves the ribs open.", seconds: 45,
  },
  {
    id: "mv-footwork", name: "Advance / Retreat Footwork", level: "beginner", kind: "Footwork",
    steps: [
      "From your guard stance, imagine standing on two rails — feet never cross.",
      "Advance: front foot slides forward half a step, rear foot follows the same distance. Retreat: rear foot first, front follows.",
      "Stay at the same 'height' throughout — glide, don't hop. Weight centered, hands in guard.",
      "Do 10 advances and 10 retreats slowly, then add lateral steps: left foot leads going left, right foot leads going right.",
    ],
    dose: "3 × 30s gliding", safety: "Clear floor space; smooth surface, no socks on tile.",
    mistake: "Crossing the feet — one tap at the wrong moment and the structure collapses. Rails, always.", seconds: 45,
  },
  {
    id: "mv-palm", name: "Palm Strike (Air Form)", level: "beginner", kind: "Strike basics",
    steps: [
      "From guard, rotate the rear hip and heel slightly as the rear hand travels straight forward.",
      "Strike with the heel of the palm, fingers curled up and back — the wrist stays stacked, not bent.",
      "The other hand stays glued to your cheek. Exhale sharply ('ss') as the palm extends.",
      "Return along the same line to guard. Slow and perfect: 8 reps per side in the air, never on people or hard objects.",
    ],
    dose: "3 × 8 per side, slow", safety: "Air only. Bags, pads and partners require coaching — wrist alignment must be checked live.",
    mistake: "Arm-only punches: without the hip turn it's an arm wave; with a locked elbow it's an injury.", seconds: 45,
  },
  {
    id: "mv-frontkick", name: "Front Snap Kick (Slow Air)", level: "beginner", kind: "Kick basics",
    steps: [
      "From guard, lift the rear knee straight up in front of you — chamber first, always.",
      "Extend the lower leg forward, striking with the ball of the foot, toes pulled back.",
      "Snap it back along the same path to chamber, then set the foot down with control. Height: waist at most for now.",
      "Hold a wall or chair with one hand for balance while learning. 6 slow reps per leg — balance is the actual exercise.",
    ],
    dose: "3 × 6 per leg", safety: "Support nearby; never lock the knee at extension. Air only.",
    mistake: "Swinging the leg from the floor like a football kick — chamber, extend, re-chamber is the whole discipline.", seconds: 50,
  },
  {
    id: "mv-sidekick", name: "Side Kick (Air Form)", level: "intermediate", kind: "Kick",
    steps: [
      "Chamber: lift the knee across your body, foot flexed, heel leading.",
      "Pivot the support foot ~90° away as you extend the heel in a straight line to the side.",
      "Hips rotate over; the striking leg, hip and shoulder form one line. Height: hip level max solo.",
      "Re-chamber along the same line, set down in guard. 5 slow reps per side — speed comes months later.",
    ],
    dose: "3 × 5 per side", safety: "Wall support recommended at first; never hyperextend the support knee.",
    mistake: "No pivot on the support foot — the knee twists instead of the hip, which is exactly how knees get hurt.", seconds: 50,
  },
  {
    id: "mv-roundhouse", name: "Roundhouse (Slow Air)", level: "intermediate", kind: "Kick",
    steps: [
      "Step the lead foot slightly out at 45°, turning the heel toward your imaginary target.",
      "Swing the rear leg with the hip turning over — shin line horizontal at hip height, toes pointed.",
      "The whole body rotates as one door: support heel pivots, hip turns, leg follows. Arms counter-swing for balance.",
      "Return with control to stance. 5 slow reps per side. In the air, control IS the difficulty setting.",
    ],
    dose: "3 × 5 per side", safety: "Air only, hip height max. Bag work needs shin conditioning guidance from an instructor.",
    mistake: "Kicking with the leg while the hip stays parked — the hip is the engine, the leg is just the door.", seconds: 50,
  },
  {
    id: "mv-block", name: "Outer & Rising Blocks (Air)", level: "intermediate", kind: "Defense",
    steps: [
      "Outer block: forearm sweeps from inside-out across your body, rotating so the outer forearm faces out, ending elbow at shoulder height.",
      "Rising block: forearm rises diagonally above the forehead, angled so force slides off — never flat against the skull.",
      "Both blocks rotate from the hip, not just the arm; the other hand stays chambered or guarding.",
      "Alternate 10 of each, slowly, watching the end position in a mirror if available.",
    ],
    dose: "3 × 10 alternating", safety: "Air form only — timing against real attacks is partner work under supervision.",
    mistake: "Blocking with a flat, unrotated forearm — structure comes from the rotation, not muscle.", seconds: 45,
  },
  {
    id: "mv-elbow", name: "Elbow Strike (Air Form)", level: "intermediate", kind: "Strike",
    steps: [
      "From guard, fold the striking arm fully — fist near the shoulder.",
      "Rotate the hip and drive the elbow point straight forward along your centerline.",
      "The other hand guards the chin; the strike ends at your own reach limit, not beyond.",
      "Return to guard along the path. 8 per side, slow, exhaling on each. Close-range geometry without any contact.",
    ],
    dose: "3 × 8 per side", safety: "Air only; elbow pads work is supervised. Never practice on people.",
    mistake: "Leaning back for 'power' — the hip rotation supplies it; leaning just off-balances you.", seconds: 45,
  },
  {
    id: "mv-pivot", name: "Pivot & Angle Step", level: "intermediate", kind: "Footwork",
    steps: [
      "From guard, pivot on the ball of the lead foot, swinging the rear foot 45° around — you now face a new line.",
      "The center stays put; imagine a compass with your lead foot as the needle's pin.",
      "Chain: pivot left 45°, pivot back, pivot right 45°. Head level, guard intact throughout.",
      "Add the angle step: slide the lead foot diagonally forward, rear follows — entering on a new line, not the opponent's.",
    ],
    dose: "3 × 30s chaining", safety: "Smooth floor; slow is smooth, smooth becomes fast.",
    mistake: "Pivoting on the heel — the ball of the foot is the bearing; heels are brakes.", seconds: 45,
  },
  {
    id: "mv-knee", name: "Knee Strike Combo (Air)", level: "advanced", kind: "Strike",
    steps: [
      "From guard, drive the rear knee up along the centerline, hips thrusting forward, toes pointed down.",
      "Hands stay high (in real application they'd control — here, they guard).",
      "Land forward into stance and chain: knee → palm → pivot out. Three-move flow, both sides.",
      "6 flows per side at controlled speed. The combo is the skill — single moves were the alphabet.",
    ],
    dose: "3 × 6 flows per side", safety: "Air only; clinch work with partners is strictly supervised.",
    mistake: "Leaning back as the knee rises — hips forward, chest over the base, or the power leaks backward.", seconds: 50,
  },
  {
    id: "mv-spinback", name: "Spinning Backfist (Air Form)", level: "advanced", kind: "Strike", supervision: true,
    steps: [
      "Turn the head FIRST — eyes find the target line over your shoulder before anything moves.",
      "Pivot on the lead foot, rotating the body; the striking arm extends late, like a whip tip.",
      "Contact point would be the back of the knuckles; in the air, stop at full reach with control.",
      "Complete the spin back to guard. 4 slow reps per side. Dizziness means slow down — the head-lead fixes most of it.",
    ],
    dose: "3 × 4 per side, slow", safety: "Advanced dynamic technique — refine under a qualified instructor before any pad/contact use. Clear 2m of space.",
    mistake: "Spinning blind: body first, eyes last — the head must lead or you're striking into nothing (or a wall).", seconds: 50,
  },
  {
    id: "mv-jumpkick", name: "Jump Front Kick (Low, Air)", level: "advanced", kind: "Kick", supervision: true,
    steps: [
      "From a short stance, chamber the rear knee and hop lightly off the support foot — height: a few centimeters.",
      "Extend the front snap kick at the hop's peak, ball of foot, toes back.",
      "Land soft on the kicking foot, then the support foot — knees absorbing, guard up.",
      "5 reps per side, LOW. This is a coordination study, not a flying kick — amplitude comes only with coaching.",
    ],
    dose: "3 × 5 per side", safety: "Qualified instructor required before adding height or targets. Soft floor, warm ankles, no socks on tile.",
    mistake: "Chasing height before landing mechanics — landings are the technique; the kick is the decoration.", seconds: 50,
  },
  {
    id: "mv-flow", name: "Defensive Flow Drill", level: "advanced", kind: "Combination", supervision: true,
    steps: [
      "Solo shadow sequence: guard → outer block → palm → pivot 45° → guard. Breathe one cycle per move.",
      "Add the mirror line: rising block → elbow → angle step → guard.",
      "Chain both lines into a 30-second continuous shadow flow, eyes on an imaginary opponent's centerline.",
      "This is the solo rehearsal — live defensive timing against real attacks belongs exclusively in supervised partner drills.",
    ],
    dose: "3 × 30s flow", safety: "Shadow only. Any partner application requires a qualified instructor and agreed intensity.",
    mistake: "Rushing the chain into a blur — each position must be clean at slow speed before tempo rises.", seconds: 45,
  },
  {
    id: "mv-form", name: "Intro to Forms (Taolu / Kata)", level: "advanced", kind: "Form",
    steps: [
      "A form is a scripted sequence of stances, blocks and strikes — a moving meditation and a technique library in one.",
      "Learn 4 beats: bow stance + palm → horse stance + outer block → pivot + rising block → bow stance + palm (other side).",
      "Perform the 4 beats slowly, 5 times, matching breath to transitions (exhale on each technique).",
      "Forms reward years of refinement — this 4-beat seed teaches the learning method: chunk, breathe, polish.",
    ],
    dose: "5 slow repetitions", safety: "Solo-safe at this scale. Full traditional forms are best learned from a qualified teacher.",
    mistake: "Performing beats from memory without structure checks — film yourself; the mirror lies less than memory.", seconds: 60,
  },
];

export const SPORTS_DRILLS: Record<Level, Drill[]> = {
  beginner: [
    { name: "March & arm circles", seconds: 45, instruction: "Brisk march in place, tall posture; add slow arm circles after 20s. Wake the whole body.", kind: "Warm-up" },
    { name: "Fast feet", seconds: 20, instruction: "Light, quick steps in place on the balls of your feet — quiet landings, arms pumping naturally.", kind: "Speed" },
    { name: "Lateral shuffle touches", seconds: 30, instruction: "Shuffle 3 steps right, touch the floor, shuffle back. Soft knees, chest up, no crossing feet.", kind: "Agility" },
    { name: "Single-leg balance L", seconds: 30, instruction: "Stand on the left leg near a wall, eyes on one fixed point. Foot grips lightly; wobble is training.", kind: "Balance" },
    { name: "Single-leg balance R", seconds: 30, instruction: "Right leg now. Compare stability with the left — note the difference for next session.", kind: "Balance" },
    { name: "Line hops + cooldown", seconds: 40, instruction: "20s of small forward-back hops over an imaginary line, then 20s of slow calf/quad stretch.", kind: "Power / Recovery" },
  ],
  intermediate: [
    { name: "High knees", seconds: 30, instruction: "Knees to hip height, quick rhythm, land under your hips. Tall chest, no leaning back.", kind: "Warm-up" },
    { name: "4-corner drill", seconds: 40, instruction: "Sprint 3 steps to a corner, brake (hips back, soft knees), backpedal to center, next corner. Braking quality is the skill.", kind: "Agility" },
    { name: "Lateral bounds", seconds: 30, instruction: "Bound side to side off one foot, stick the landing for a beat before the next bound. Quiet feet.", kind: "Power" },
    { name: "Plank shoulder taps", seconds: 30, instruction: "Plank position, tap alternate shoulders without letting hips rock. Wide feet = easier, narrow = harder.", kind: "Core" },
    { name: "Sprint-in-place bursts", seconds: 20, instruction: "Maximum-quality fast feet for 20s. Full effort, full rest after — speed work is quality work.", kind: "Speed" },
    { name: "Mobility flow", seconds: 40, instruction: "Cat-cow → hip flexor stretch each side → shoulder circles. Breathe with each transition.", kind: "Recovery" },
  ],
  advanced: [
    { name: "Burpee intervals", seconds: 30, instruction: "Controlled burpees: chest to floor, crisp jump, soft landing. Pace you can hold for the full 30s.", kind: "Conditioning" },
    { name: "Low tuck hops", seconds: 20, instruction: "Small hops bringing knees up — land soft, absorb through hips. Height stays low; quality stays high.", kind: "Power" },
    { name: "Reactive 4-corner", seconds: 45, instruction: "Pick corners in random order (or use a timer app's beeps). React, brake, re-accelerate — decision + mechanics.", kind: "Agility" },
    { name: "Single-leg hops", seconds: 30, instruction: "15s per leg: small forward hops on one foot, stick each landing. Ankle stiffness with control.", kind: "Power / Balance" },
    { name: "Mountain climbers", seconds: 30, instruction: "Plank, drive knees alternately at pace, hips level. Speed without hip-bounce is the standard.", kind: "Core / Engine" },
    { name: "Breath-down stretch", seconds: 40, instruction: "Long-exhale breathing with hamstring and hip stretches. Downshift the nervous system — recovery is training.", kind: "Recovery" },
  ],
};

export function routineToDrills(items: { exercise: { name: string; kind: string; cue: string }; dose: string }[]): Drill[] {
  const secs: Record<string, number> = { strength: 40, mobility: 30, endurance: 60, balance: 30, posture: 30 };
  return items.map((i) => ({
    name: i.exercise.name,
    seconds: secs[i.exercise.kind] ?? 40,
    instruction: `${i.dose} — ${i.exercise.cue}`,
    kind: i.exercise.kind,
  }));
}
