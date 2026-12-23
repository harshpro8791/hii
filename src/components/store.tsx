"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type {
  Activity,
  ActivityInput,
  AppState,
  MealPlanData,
  Mission,
  Profile,
} from "@/lib/types";
import { todayKey } from "@/lib/types";
import { computeStats, levelFor, type Stats } from "@/lib/progress";
import { getDailySkill, getMissions, isMissionDone } from "@/lib/daily";
import type { DailySkill } from "@/content/skills";

type Toast = { id: number; msg: string; kind: "xp" | "info" | "error" };

type Store = {
  state: AppState;
  stats: Stats;
  today: string;
  missions: (Mission & { done: boolean })[];
  dailySkill: DailySkill;
  completeActivity: (input: ActivityInput) => Promise<boolean>;
  saveLessonState: (key: string, status: string, percent: number) => void;
  updateProfile: (profile: Profile, name?: string) => Promise<boolean>;
  addNote: (bookId: string, content: string) => Promise<boolean>;
  deleteNote: (id: number) => Promise<void>;
  toggleBookmark: (itemId: string, kind?: string) => Promise<void>;
  saveMealPlan: (day: string, data: MealPlanData) => Promise<void>;
  rerollMissions: () => void;
  toast: (msg: string, kind?: Toast["kind"]) => void;
};

const Ctx = createContext<Store | null>(null);

export function useApp(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error("useApp outside provider");
  return s;
}

export function AppProvider({ initial, children }: { initial: AppState; children: ReactNode }) {
  const [state, setState] = useState<AppState>(initial);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const today = todayKey();
  const idRef = useRef(-1);

  const toast = useCallback((msg: string, kind: Toast["kind"] = "info") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-3), { id, msg, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  }, []);

  const stats = useMemo(() => computeStats(state.activities, today), [state.activities, today]);

  const reroll = state.lessonStates[`missions:${today}`]?.percent ?? 0;
  const missions = useMemo(
    () =>
      getMissions(state.user.id, today, state.user.profile, reroll, state.activities).map((m) => ({
        ...m,
        done: isMissionDone(m, state.activities, today),
      })),
    [state.user.id, state.user.profile, state.activities, today, reroll]
  );

  const dailySkill = useMemo(
    () => getDailySkill(state.user.id, today, state.activities),
    [state.user.id, state.activities, today]
  );

  const completeActivity = useCallback(
    async (input: ActivityInput): Promise<boolean> => {
      const before = levelFor(state.activities.reduce((s, a) => s + a.xp, 0)).level;
      const optimistic: Activity = {
        id: idRef.current--,
        day: input.day ?? today,
        category: input.category,
        refId: input.refId,
        title: input.title,
        xp: input.xp,
        score: input.score ?? null,
        meta: input.meta ?? {},
        createdAt: new Date().toISOString(),
      };
      setState((s) => ({ ...s, activities: [...s.activities, optimistic] }));
      try {
        const res = await fetch("/api/activity", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        if (!res.ok) throw new Error();
        const data = await res.json();
        setState((s) => ({
          ...s,
          activities: s.activities.map((a) => (a.id === optimistic.id ? data.activity : a)),
        }));
        toast(`+${input.xp} XP · ${input.title}`, "xp");
        const after = levelFor(
          state.activities.reduce((s, a) => s + a.xp, 0) + input.xp
        ).level;
        if (after > before) setTimeout(() => toast(`Level up — you reached level ${after}.`, "xp"), 600);
        return true;
      } catch {
        setState((s) => ({ ...s, activities: s.activities.filter((a) => a.id !== optimistic.id) }));
        toast("Couldn't save progress — check your connection.", "error");
        return false;
      }
    },
    [state.activities, today, toast]
  );

  const saveLessonState = useCallback(
    (key: string, status: string, percent: number) => {
      setState((s) => ({ ...s, lessonStates: { ...s.lessonStates, [key]: { key, status, percent } } }));
      fetch("/api/lesson-state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, status, percent }),
      }).catch(() => {});
    },
    []
  );

  const updateProfile = useCallback(
    async (profile: Profile, name?: string): Promise<boolean> => {
      try {
        const res = await fetch("/api/profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ profile, name }),
        });
        if (!res.ok) throw new Error();
        const data = await res.json();
        setState((s) => ({ ...s, user: data.user }));
        toast("Profile saved.");
        return true;
      } catch {
        toast("Couldn't save profile.", "error");
        return false;
      }
    },
    [toast]
  );

  const addNote = useCallback(
    async (bookId: string, content: string): Promise<boolean> => {
      try {
        const res = await fetch("/api/notes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ bookId, content }),
        });
        if (!res.ok) throw new Error();
        const data = await res.json();
        setState((s) => ({ ...s, notes: [data.note, ...s.notes] }));
        return true;
      } catch {
        toast("Couldn't save note.", "error");
        return false;
      }
    },
    [toast]
  );

  const deleteNote = useCallback(async (id: number) => {
    setState((s) => ({ ...s, notes: s.notes.filter((n) => n.id !== id) }));
    fetch(`/api/notes?id=${id}`, { method: "DELETE" }).catch(() => {});
  }, []);

  const toggleBookmark = useCallback(async (itemId: string, kind = "book") => {
    setState((s) => ({
      ...s,
      bookmarks: s.bookmarks.includes(itemId)
        ? s.bookmarks.filter((b) => b !== itemId)
        : [...s.bookmarks, itemId],
    }));
    try {
      await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId, kind }),
      });
    } catch {
      toast("Couldn't update bookmark.", "error");
    }
  }, [toast]);

  const saveMealPlan = useCallback(async (day: string, data: MealPlanData) => {
    setState((s) => ({ ...s, mealPlan: data }));
    fetch("/api/meals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ day, data }),
    }).catch(() => {});
  }, []);

  const rerollMissions = useCallback(() => {
    saveLessonState(`missions:${today}`, "reroll", reroll + 1);
    toast("Fresh mission set generated for today.");
  }, [saveLessonState, reroll, today, toast]);

  const value: Store = {
    state,
    stats,
    today,
    missions,
    dailySkill,
    completeActivity,
    saveLessonState,
    updateProfile,
    addNote,
    deleteNote,
    toggleBookmark,
    saveMealPlan,
    rerollMissions,
    toast,
  };

  return (
    <Ctx.Provider value={value}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 items-end pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`toast-in pointer-events-auto rounded-xl px-4 py-3 text-sm font-medium shadow-lg border max-w-xs ${
              t.kind === "xp"
                ? "bg-neutral-900 text-white border-neutral-900"
                : t.kind === "error"
                  ? "bg-white text-red-700 border-red-200"
                  : "bg-white text-neutral-800 border-neutral-200"
            }`}
          >
            {t.msg}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
