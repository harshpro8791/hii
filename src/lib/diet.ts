import type { Profile, MealPlanData, Meal } from "@/lib/types";
import { MEAL_TEMPLATES, type MealTemplate } from "@/content/lifestyle";
import { hashString, mulberry32 } from "@/lib/daily";

const SLOTS: MealTemplate["slot"][] = ["Breakfast", "Lunch", "Evening Snack", "Dinner"];

export function eligibleMeals(profile: Profile): MealTemplate[] {
  const allergies = new Set((profile.allergies ?? []).map((a) => a.toLowerCase()));
  const restrictions = (profile.restrictions ?? "").toLowerCase();
  return MEAL_TEMPLATES.filter((m) => {
    if (profile.diet === "vegetarian" && !m.vegetarian) return false;
    if (m.contains.some((c) => allergies.has(c))) return false;
    if (restrictions.includes("vegan") && (m.contains.includes("dairy") || m.contains.includes("eggs") || !m.vegetarian)) return false;
    if (restrictions.includes("gluten") && m.contains.includes("gluten")) return false;
    if (restrictions.includes("dairy") && m.contains.includes("dairy")) return false;
    if (restrictions.includes("nut") && m.contains.includes("nuts")) return false;
    return true;
  });
}

function scoreMeal(m: MealTemplate, ingredients: string): number {
  if (!ingredients.trim()) return m.cheap ? 2 : 1;
  const words = ingredients.toLowerCase();
  let score = m.cheap ? 2 : 1;
  for (const item of m.items) {
    const key = item.toLowerCase().split(/[ (,]/)[0];
    if (key.length > 2 && words.includes(key)) score += 3;
  }
  return score;
}

function pickWeighted(pool: MealTemplate[], rng: () => number, ingredients: string): MealTemplate {
  const weights = pool.map((m) => scoreMeal(m, ingredients));
  const total = weights.reduce((s, w) => s + w, 0);
  let r = rng() * total;
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}

function portionNote(profile: Profile): string {
  const act = profile.activityLevel ?? "moderate";
  if (act === "high") return "Active day: add an extra serving of the grain/starch and a protein top-up (extra egg, dal or yogurt).";
  if (act === "low") return "Lighter day: keep the same balance, slightly smaller grain portion — never skip meals.";
  return "Standard portions: protein palm-sized, grain a cupped handful, vegetables two handfuls.";
}

export function generateMealPlan(profile: Profile, day: string, salt = 0): MealPlanData {
  const rng = mulberry32(hashString(`meals:${day}:${salt}:${profile.diet ?? "any"}:${(profile.allergies ?? []).join(",")}`));
  const eligible = eligibleMeals(profile);
  const ingredients = profile.ingredients ?? "";
  const meals: Meal[] = SLOTS.map((slot) => {
    const pool = eligible.filter((m) => m.slot === slot);
    const fallback = MEAL_TEMPLATES.filter((m) => m.slot === slot);
    const chosen = pickWeighted(pool.length ? pool : fallback, rng, ingredients);
    return { slot, name: chosen.name, items: [...chosen.items], note: chosen.note };
  });
  meals[1].note = `${meals[1].note} ${portionNote(profile)}`;
  return { meals, water: 0, waterGoal: 8, generatedFor: day };
}

export function swapMeal(profile: Profile, slot: string, currentName: string, seed: number): Meal {
  const rng = mulberry32(hashString(`swap:${slot}:${seed}`));
  const eligible = eligibleMeals(profile).filter(
    (m) => m.slot === slot && m.name !== currentName
  );
  const pool = eligible.length
    ? eligible
    : MEAL_TEMPLATES.filter((m) => m.slot === slot && m.name !== currentName);
  const chosen = pickWeighted(pool, rng, profile.ingredients ?? "");
  return { slot: slot as Meal["slot"], name: chosen.name, items: [...chosen.items], note: chosen.note };
}
