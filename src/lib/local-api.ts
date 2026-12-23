// Offline backend: answers the app's /api/* calls from localStorage (no server needed).
import { todayKey, addDays, type AppState, type Profile } from "@/lib/types";
import { computeStats } from "@/lib/progress";
import { getMissions, isMissionDone } from "@/lib/daily";
import { coachReply, weeklyReport, type CoachContext } from "@/lib/coach";

const KEY = "athenaeum-data-v1";

const fresh = (): AppState => ({
  user: { id: 1, name: "Learner", email: "me@athenaeum.local", profile: {} },
  activities: [],
  lessonStates: {},
  notes: [],
  bookmarks: [],
  mealPlan: null,
});

export function loadState(): AppState {
  let s = fresh();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) s = { ...s, ...JSON.parse(raw) };
  } catch {}
  if (s.mealPlan && s.mealPlan.generatedFor !== todayKey()) s.mealPlan = null;
  return s;
}

const save = (s: AppState) => localStorage.setItem(KEY, JSON.stringify(s));
const nextId = () => Date.now() + Math.floor(Math.random() * 1000);

function context(s: AppState): CoachContext {
  const today = todayKey();
  const acts = s.activities.filter((a) => a.day >= addDays(today, -120));
  const reroll = s.lessonStates[`missions:${today}`]?.percent ?? 0;
  const missions = getMissions(s.user.id, today, s.user.profile, reroll, acts).map((m) => ({
    ...m,
    done: isMissionDone(m, acts, today),
  }));
  return { user: s.user, stats: computeStats(acts, today), missions, profile: s.user.profile, today };
}

function handle(url: URL, method: string, body: any): unknown {
  const s = loadState();
  switch (url.pathname.replace(/\/$/, "")) {
    case "/api/activity": {
      const activity = {
        id: nextId(),
        day: body.day ?? todayKey(),
        category: body.category,
        refId: body.refId,
        title: body.title,
        xp: Math.max(0, Math.min(200, Math.round(Number(body.xp) || 0))),
        score: body.score ?? null,
        meta: body.meta ?? {},
        createdAt: new Date().toISOString(),
      };
      s.activities.push(activity);
      save(s);
      return { activity };
    }
    case "/api/lesson-state":
      s.lessonStates[body.key] = { key: body.key, status: body.status, percent: body.percent };
      save(s);
      return { state: s.lessonStates[body.key] };
    case "/api/profile":
      s.user.profile = { ...s.user.profile, ...(body.profile as Profile) };
      s.user.name = String(body.name ?? s.user.name).trim().slice(0, 60) || s.user.name;
      save(s);
      return { user: s.user };
    case "/api/notes": {
      if (method === "DELETE") {
        s.notes = s.notes.filter((n) => n.id !== Number(url.searchParams.get("id")));
        save(s);
        return { ok: true };
      }
      const note = { id: nextId(), bookId: body.bookId, content: body.content, createdAt: new Date().toISOString() };
      s.notes.unshift(note);
      save(s);
      return { note };
    }
    case "/api/bookmarks": {
      const on = !s.bookmarks.includes(body.itemId);
      s.bookmarks = on ? [...s.bookmarks, body.itemId] : s.bookmarks.filter((b) => b !== body.itemId);
      save(s);
      return { bookmarked: on };
    }
    case "/api/meals":
      s.mealPlan = body.data;
      save(s);
      return { ok: true, data: body.data };
    case "/api/coach":
      return method === "POST"
        ? { mode: "engine", reply: coachReply(String(body.message ?? ""), context(s)) }
        : { mode: "engine", report: weeklyReport(context(s)) };
  }
  throw new Error("Unknown route");
}

let installed = false;
export function installLocalApi() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    if (typeof input !== "string" || !input.startsWith("/api/")) return realFetch(input, init);
    try {
      const body = init?.body ? JSON.parse(String(init.body)) : {};
      const data = handle(new URL(input, window.location.origin), init?.method ?? "GET", body);
      return Response.json(data);
    } catch {
      return Response.json({ error: "Could not save." }, { status: 500 });
    }
  };
}
