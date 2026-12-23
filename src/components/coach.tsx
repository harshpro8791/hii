"use client";

import { useEffect, useRef, useState } from "react";
import { Button, Card, Input, PageHeader, Spinner, cn } from "@/components/ui";
import { useApp } from "@/components/store";
import { weakestAreas } from "@/lib/coach";
import { categoryLabel } from "@/lib/progress";
import { Bot, Send, Sparkles, UserRound } from "lucide-react";

type Msg = { role: "user" | "coach"; lines: string[]; mode?: string };

const QUICK = ["Plan my day", "What should I improve?", "Weekly report", "Adjust my difficulty", "Suggest a break", "How is my streak?"];

export function CoachView() {
  const { stats, missions, state, today } = useApp();
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "coach",
      lines: [
        `Hello ${state.user.name.split(" ")[0]}. I'm your academy coach — I analyze your actual training data: ${stats.totalXp} XP, level ${stats.level}, ${stats.streak}-day streak, ${missions.filter((m) => !m.done).length} missions pending today.`,
        "Ask me to plan your day, find weak areas, adjust difficulty, schedule breaks, or generate your weekly report — or use a quick prompt below.",
      ],
      mode: "engine",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<"engine" | "llm">("engine");
  const [report, setReport] = useState<{ headline: string; lines: string[] } | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/coach")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.report && setReport(d.report))
      .catch(() => {});
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, busy]);

  async function send(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", lines: [t] }]);
    setBusy(true);
    try {
      const res = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: t }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Coach unavailable.");
      setMode(data.mode);
      setMessages((m) => [...m, { role: "coach", lines: data.reply, mode: data.mode }]);
    } catch {
      setMessages((m) => [...m, { role: "coach", lines: ["I couldn't process that — check your connection and try again."], mode: "engine" }]);
    } finally {
      setBusy(false);
    }
  }

  const weak = weakestAreas({ user: state.user, stats, missions, profile: state.user.profile, today });
  const pending = missions.filter((m) => !m.done);

  return (
    <div>
      <PageHeader
        kicker="System"
        title="AI Personal Coach"
        sub="A teacher and training coach grounded in your real progress — schedules, difficulty calibration, recovery and weekly analysis."
        right={
          <span className="rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-500">
            {mode === "llm" ? "Language model active" : "Deterministic coach engine"}
          </span>
        }
      />
      <div className="grid lg:grid-cols-[1fr_320px] gap-6 items-start">
        <Card className="flex flex-col h-[560px]">
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={cn("flex gap-3", m.role === "user" && "flex-row-reverse")}>
                <div className={cn("h-8 w-8 rounded-full flex items-center justify-center shrink-0", m.role === "coach" ? "bg-neutral-950 text-white" : "bg-neutral-100 text-neutral-600")}>
                  {m.role === "coach" ? <Bot size={15} /> : <UserRound size={15} />}
                </div>
                <div className={cn("rounded-2xl px-4 py-3 max-w-[85%] space-y-2", m.role === "coach" ? "bg-neutral-50 border border-neutral-100" : "bg-neutral-950 text-white")}>
                  {m.lines.map((l, j) => (
                    <p key={j} className="text-sm leading-relaxed">{l}</p>
                  ))}
                </div>
              </div>
            ))}
            {busy && (
              <div className="flex gap-3 items-center">
                <div className="h-8 w-8 rounded-full bg-neutral-950 text-white flex items-center justify-center"><Bot size={15} /></div>
                <Spinner />
              </div>
            )}
            <div ref={bottomRef} />
          </div>
          <div className="border-t border-neutral-100 p-4">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {QUICK.map((q) => (
                <button key={q} onClick={() => send(q)} className="rounded-full border border-neutral-200 px-3 py-1 text-xs text-neutral-600 hover:border-neutral-900 hover:text-neutral-900 transition-colors cursor-pointer">
                  {q}
                </button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2">
              <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask your coach anything about your training…" disabled={busy} />
              <Button type="submit" disabled={busy || !input.trim()}><Send size={15} /></Button>
            </form>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-2 flex items-center gap-1.5"><Sparkles size={13} /> Weekly report</div>
            {report ? (
              <>
                <div className="font-semibold tracking-tight text-sm mb-2">{report.headline}</div>
                <ul className="space-y-2">
                  {report.lines.map((l, i) => (
                    <li key={i} className="text-xs text-neutral-600 leading-relaxed flex gap-2"><span className="text-neutral-300 shrink-0">—</span>{l}</li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="flex items-center gap-2 text-xs text-neutral-400"><Spinner /> Analyzing your week…</div>
            )}
          </Card>
          <Card className="p-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-2">Recommended focus</div>
            <div className="flex flex-wrap gap-1.5">
              {weak.map((w) => <span key={w} className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium">{categoryLabel(w)}</span>)}
            </div>
            <p className="text-xs text-neutral-500 mt-3">Least-trained areas by XP. Your daily missions keep them in rotation automatically.</p>
          </Card>
          <Card className="p-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-2">Pending today ({pending.length})</div>
            <ul className="space-y-1.5">
              {pending.slice(0, 5).map((m) => (
                <li key={m.id} className="text-xs text-neutral-600">· {m.title}</li>
              ))}
              {!pending.length && <li className="text-xs text-neutral-500">All missions complete — well done.</li>}
            </ul>
          </Card>
          <Card className="p-4 bg-neutral-50">
            <p className="text-[11px] text-neutral-500 leading-relaxed">
              Transparency: by default the coach is a deterministic engine computing from your real activity data — no
              fake AI. To enable a language model, set <code className="font-mono text-neutral-700">OPENAI_API_KEY</code> (and
              optionally <code className="font-mono text-neutral-700">OPENAI_MODEL</code>) in the server's <code className="font-mono text-neutral-700">.env</code>;
              requests are proxied securely through the backend and your key never reaches the browser.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
