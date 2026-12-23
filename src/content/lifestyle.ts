export type MeditationSession = {
  id: string;
  title: string;
  minutes: number;
  kind: string;
  description: string;
  script: { at: number; text: string }[];
};

export const MEDITATION_SESSIONS: MeditationSession[] = [
  {
    id: "med-breathing",
    title: "Breathing Awareness",
    minutes: 3,
    kind: "Breathwork",
    description: "A short anchor practice: settle attention on the natural breath. The daily minimum dose.",
    script: [
      { at: 0, text: "Sit comfortably. Let your eyes close or soften. Feel the weight of your body on the seat." },
      { at: 20, text: "Find the breath where you feel it most — nostrils, chest, or belly. No need to change it." },
      { at: 50, text: "When the mind wanders, that's normal. Note 'thinking', and gently return to the breath." },
      { at: 90, text: "Each return is one repetition of attention training. The wandering is the weight; the return is the lift." },
      { at: 130, text: "Let the breath breathe itself. You are just noticing it." },
      { at: 160, text: "Begin to widen attention to the whole body sitting here. Wiggle fingers and toes." },
    ],
  },
  {
    id: "med-bodyscan",
    title: "Body Scan Relaxation",
    minutes: 5,
    kind: "Relaxation",
    description: "Sweep attention slowly from feet to head, releasing tension region by region.",
    script: [
      { at: 0, text: "Lie down or sit back. Three slow breaths, each exhale longer than the inhale." },
      { at: 30, text: "Bring attention to the feet. Notice temperature, pressure, tingling. Let them soften." },
      { at: 75, text: "Move up through calves and knees. Whatever you find, allow it. Release on the exhale." },
      { at: 120, text: "Thighs, hips, lower back — the body's great holders of tension. Breathe into them and let go." },
      { at: 170, text: "Belly and chest rise and fall. No need to control anything here." },
      { at: 215, text: "Shoulders drop. Jaw unclenches. The small muscles around the eyes let go." },
      { at: 260, text: "Feel the whole body at once, breathing. Rest here for the final moments." },
    ],
  },
  {
    id: "med-focus",
    title: "Single-Point Focus",
    minutes: 5,
    kind: "Concentration",
    description: "Count breaths from one to ten and start over. The classic concentration builder.",
    script: [
      { at: 0, text: "Sit tall but relaxed. We'll count breaths: one on the first exhale, up to ten, then restart." },
      { at: 25, text: "If you lose count or pass ten, simply smile and begin at one. That's the practice, not a mistake." },
      { at: 90, text: "The count gives the mind a small job so it stops inventing big ones." },
      { at: 160, text: "Notice how the breath feels different at count one versus count seven. Precision is relaxing." },
      { at: 230, text: "Let the count go. Just the breath, unnumbered, for the last stretch." },
      { at: 270, text: "Notice the quality of your attention right now compared to when you started." },
    ],
  },
  {
    id: "med-patience",
    title: "Patience Training",
    minutes: 7,
    kind: "Patience",
    description: "Practice sitting with discomfort and urge without acting — the core of impulse control.",
    script: [
      { at: 0, text: "Settle in. For this session, your only job is to stay — nothing to achieve, nowhere to go." },
      { at: 40, text: "Notice any urge to move, scratch, or check something. Don't fight it; watch it like a wave." },
      { at: 100, text: "Where does the urge live in the body? Is it rising, peaking, or falling? Urges always change." },
      { at: 170, text: "You may move if you truly choose to — but choose slowly, deliberately. The gap between urge and action is freedom." },
      { at: 250, text: "Boredom may arrive. Boredom is just attention looking for a job. Give it the breath." },
      { at: 330, text: "Notice: you have stayed. Nothing bad happened. The wave passed without obedience." },
      { at: 390, text: "Carry this gap into your day: urge noticed, pause, then choice." },
    ],
  },
  {
    id: "med-mindfulness",
    title: "Open Mindfulness",
    minutes: 10,
    kind: "Mindfulness",
    description: "From anchored breath to open awareness: sounds, sensations, thoughts — all allowed, none chased.",
    script: [
      { at: 0, text: "Begin with two minutes of breath anchoring. Natural breath, gentle returns." },
      { at: 120, text: "Now widen the spotlight: let sounds arrive and pass. No labeling needed — just hearing." },
      { at: 240, text: "Include body sensations. Whatever appears is workable. Nothing needs fixing right now." },
      { at: 360, text: "Thoughts will come. Treat them like passing traffic — you're on the sidewalk, not in the road." },
      { at: 480, text: "If you get carried into a thought, no problem: the moment you notice, you're already back." },
      { at: 560, text: "Rest as the open space in which everything appears and passes. Two more minutes." },
    ],
  },
  {
    id: "med-evening",
    title: "Evening Wind-Down",
    minutes: 6,
    kind: "Relaxation",
    description: "Close the day: review without judgment, release what's unfinished, prepare for sleep.",
    script: [
      { at: 0, text: "Lie down. Let the bed hold your full weight. Long exhale — longer than the inhale." },
      { at: 40, text: "Let the day replay in fast-forward, without commentary. It's done; you're reviewing, not reliving." },
      { at: 110, text: "Whatever went unfinished: imagine placing it in a box by the door. Tomorrow-you will open it." },
      { at: 180, text: "Find one small thing from today you can appreciate. Let the appreciation be quiet and real." },
      { at: 250, text: "Scan from head to feet, switching each region off like lights in a house." },
      { at: 320, text: "Nothing left to do. The breath slows on its own. Let sleep come to you." },
    ],
  },
];

/* ---------------- DIET DATA ---------------- */

export type MealTemplate = {
  id: string;
  slot: "Breakfast" | "Lunch" | "Evening Snack" | "Dinner";
  name: string;
  items: string[];
  vegetarian: boolean;
  contains: string[]; // allergen tags
  note: string;
  cheap: boolean;
};

export const ALLERGENS = ["dairy", "eggs", "gluten", "nuts", "soy", "fish", "shellfish"];

export const MEAL_TEMPLATES: MealTemplate[] = [
  { id: "b-oats", slot: "Breakfast", name: "Oats with banana & milk", items: ["Rolled oats", "Milk (or fortified soy/oat milk)", "Banana", "Pinch of cinnamon"], vegetarian: true, contains: ["dairy", "gluten"], note: "Slow-release carbs + fruit. Swap milk for a fortified plant milk if dairy-free.", cheap: true },
  { id: "b-eggs", slot: "Breakfast", name: "Eggs & wholegrain toast", items: ["2 eggs (scrambled or boiled)", "2 slices wholegrain bread", "Tomato slices", "Piece of fruit"], vegetarian: true, contains: ["eggs", "gluten"], note: "Protein-forward start that keeps you full through the morning.", cheap: true },
  { id: "b-yogurt", slot: "Breakfast", name: "Yogurt bowl", items: ["Plain yogurt (or coconut yogurt)", "Oats or granola", "Seasonal fruit", "Spoon of honey"], vegetarian: true, contains: ["dairy", "gluten"], note: "Quick, no-cook. Choose plain yogurt to control sugar.", cheap: true },
  { id: "b-poha", slot: "Breakfast", name: "Vegetable poha / upma", items: ["Flattened rice or semolina", "Onion, peas, carrot", "Peanuts (skip if nut allergy)", "Lemon, turmeric"], vegetarian: true, contains: ["nuts", "gluten"], note: "Affordable, light and warm; add peanuts or peas for protein.", cheap: true },
  { id: "b-beans", slot: "Breakfast", name: "Beans on toast", items: ["Baked or home-cooked beans", "Wholegrain toast", "Sautéed spinach", "Orange or apple"], vegetarian: true, contains: ["gluten"], note: "Fiber + protein + vitamin C to help iron absorption.", cheap: true },
  { id: "b-parfait", slot: "Breakfast", name: "Fruit & nut parfait", items: ["Yogurt or soy yogurt", "Layered seasonal fruit", "Handful of nuts/seeds (skip if allergic)", "Oats"], vegetarian: true, contains: ["dairy", "nuts", "gluten"], note: "Seeds (sunflower, pumpkin) replace nuts safely.", cheap: false },

  { id: "l-rice-dal", slot: "Lunch", name: "Rice, dal & vegetables", items: ["Rice (or brown rice)", "Lentil dal with turmeric", "Seasonal vegetable stir-fry", "Cucumber salad"], vegetarian: true, contains: [], note: "Rice + lentils form a complete protein — the world's most affordable balanced plate.", cheap: true },
  { id: "l-chicken", slot: "Lunch", name: "Chicken, rice & greens", items: ["Grilled or curry chicken (palm-sized)", "Rice", "Steamed greens", "Yogurt side"], vegetarian: false, contains: ["dairy"], note: "Lean protein with carbs for afternoon training energy.", cheap: false },
  { id: "l-rajma", slot: "Lunch", name: "Rajma / bean bowl", items: ["Kidney beans or black beans", "Rice", "Onion-tomato base", "Side salad with lemon"], vegetarian: true, contains: [], note: "Beans: protein, fiber and iron for very little money.", cheap: true },
  { id: "l-pasta", slot: "Lunch", name: "Wholewheat pasta & vegetables", items: ["Wholewheat pasta", "Tomato sauce", "Mixed vegetables", "Grated cheese or chickpeas"], vegetarian: true, contains: ["gluten", "dairy"], note: "Use chickpeas instead of cheese for a dairy-free protein boost.", cheap: true },
  { id: "l-fish", slot: "Lunch", name: "Fish, potatoes & salad", items: ["Baked seasonal fish", "Boiled or roasted potatoes", "Green salad", "Lemon"], vegetarian: false, contains: ["fish"], note: "Oily fish adds omega-3s; affordable frozen fish works fine.", cheap: false },
  { id: "l-tofu", slot: "Lunch", name: "Tofu stir-fry & rice", items: ["Firm tofu (or paneer)", "Mixed vegetables", "Soy-ginger sauce (skip soy if allergic — use ginger-garlic)", "Rice or noodles"], vegetarian: true, contains: ["soy", "gluten"], note: "Tofu is a complete plant protein; press it for better texture.", cheap: false },
  { id: "l-wrap", slot: "Lunch", name: "Chickpea or chicken wrap", items: ["Wholewheat wrap", "Mashed chickpeas or leftover chicken", "Shredded carrot & cabbage", "Yogurt or hummus spread"], vegetarian: true, contains: ["gluten", "dairy"], note: "Great use of leftovers; assemble in five minutes.", cheap: true },

  { id: "s-fruit", slot: "Evening Snack", name: "Fruit & nuts", items: ["Seasonal fruit", "Small handful of nuts or seeds"], vegetarian: true, contains: ["nuts"], note: "Simple and portable. Seeds are the allergy-safe swap.", cheap: true },
  { id: "s-yogurt", slot: "Evening Snack", name: "Yogurt & fruit", items: ["Plain yogurt or soy yogurt", "Chopped fruit"], vegetarian: true, contains: ["dairy"], note: "Protein bridge to dinner; prevents over-hunger at night.", cheap: true },
  { id: "s-toast", slot: "Evening Snack", name: "Peanut-butter toast", items: ["Wholegrain toast", "Peanut butter (or seed butter)", "Banana slices"], vegetarian: true, contains: ["nuts", "gluten"], note: "Calorie-dense and satisfying after training days.", cheap: true },
  { id: "s-chana", slot: "Evening Snack", name: "Roasted chana / corn", items: ["Roasted chickpeas or boiled corn", "Lemon, chaat spice", "Cucumber sticks"], vegetarian: true, contains: [], note: "Crunchy, cheap, high-fiber — a classic for a reason.", cheap: true },
  { id: "s-smoothie", slot: "Evening Snack", name: "Banana milk smoothie", items: ["Banana", "Milk or fortified plant milk", "Spoon of oats", "Cinnamon"], vegetarian: true, contains: ["dairy", "gluten"], note: "Recovery-friendly after the physical academy session.", cheap: true },

  { id: "d-veg-rice", slot: "Dinner", name: "Vegetable curry & rice/roti", items: ["Mixed vegetable curry", "Rice or 2 rotis", "Dal or beans side", "Salad"], vegetarian: true, contains: ["gluten"], note: "Lighter than lunch but still complete; finish 2–3h before bed.", cheap: true },
  { id: "d-egg-curry", slot: "Dinner", name: "Egg curry & rice", items: ["2-egg tomato curry", "Rice", "Sautéed greens", "Cucumber raita"], vegetarian: true, contains: ["eggs", "dairy"], note: "Budget protein dinner; raita cools and adds calcium.", cheap: true },
  { id: "d-chicken-stew", slot: "Dinner", name: "Chicken & vegetable stew", items: ["Chicken pieces simmered with vegetables", "Rice, bread or potatoes", "Green salad"], vegetarian: false, contains: ["gluten"], note: "One-pot, forgiving, and excellent for meal prep.", cheap: false },
  { id: "d-khichdi", slot: "Dinner", name: "Khichdi (rice + lentils)", items: ["Rice + moong dal cooked together", "Ghee or oil, cumin, turmeric", "Plain yogurt or pickle side", "Steamed vegetables"], vegetarian: true, contains: ["dairy"], note: "Gentle, complete-protein comfort food — ideal on tired evenings.", cheap: true },
  { id: "d-paneer", slot: "Dinner", name: "Paneer/tofu & vegetables", items: ["Paneer or tofu bhurji", "2 rotis or rice", "Seasonal sabzi", "Salad"], vegetarian: true, contains: ["dairy", "soy", "gluten"], note: "Choose paneer or tofu per your preference/allergies.", cheap: false },
  { id: "d-soup", slot: "Dinner", name: "Lentil soup & bread", items: ["Thick lentil-vegetable soup", "Wholegrain bread", "Side of sautéed greens", "Fruit"], vegetarian: true, contains: ["gluten"], note: "Warming, hydrating and light — good before early sleep.", cheap: true },
  { id: "d-fried-rice", slot: "Dinner", name: "Egg or tofu fried rice", items: ["Leftover rice", "Egg or crumbled tofu", "Mixed vegetables", "Spring onion, ginger-garlic"], vegetarian: true, contains: ["eggs", "soy"], note: "The best leftovers strategy; skip the egg for tofu if egg-allergic.", cheap: true },
];

export const NUTRITION_PRINCIPLES = [
  "Build each main meal around: a protein source + a whole-grain or starchy base + vegetables or fruit + a little healthy fat.",
  "Rice with lentils/beans, or bread with dairy/eggs/legumes, forms complete protein — affordable and fully vegetarian-friendly.",
  "Eat enough. This planner never recommends crash diets, fasting for weight loss, or restrictive eating — consistent, adequate food fuels training and learning.",
  "Water: aim for roughly 6–8 glasses across the day, more in heat or after training. Pale-yellow urine is the practical check.",
  "Keep it simple and affordable: seasonal vegetables, eggs, lentils, beans, rice, oats and frozen produce cover nearly every need.",
  "No supplements are recommended here. Whole food first; discuss any deficiency concerns with a qualified clinician.",
];

export const DIET_DISCLAIMER =
  "These suggestions are general educational guidance generated from your preferences — not medical advice. For allergies, medical conditions, pregnancy, or personalized nutrition, consult a qualified doctor or registered dietitian.";
