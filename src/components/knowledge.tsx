"use client";

import { useState } from "react";
import { PSYCHOLOGY_CARDS, SUBJECT_CARDS, type KnowledgeCard } from "@/content/knowledge";
import { Card, PageHeader, cn } from "@/components/ui";
import { Lightbulb, RefreshCw } from "lucide-react";

function FlipCard({ card, explored, onFlip }: { card: KnowledgeCard; explored: boolean; onFlip: () => void }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      onClick={() => { setFlipped((f) => !f); if (!explored) onFlip(); }}
      className={cn(
        "text-left rounded-2xl border p-5 min-h-44 transition-all cursor-pointer flex flex-col",
        flipped ? "bg-neutral-950 text-white border-neutral-950" : "bg-white border-neutral-200 hover:border-neutral-500"
      )}
    >
      {!flipped ? (
        <>
          <div className={cn("text-[10px] uppercase tracking-[0.18em] mb-2", explored ? "text-neutral-400" : "text-neutral-300")}>
            {explored ? "studied" : "tap to learn"}
          </div>
          <div className="font-serif text-lg font-semibold tracking-tight">{card.front}</div>
          <div className="flex-1" />
          <div className="text-[11px] text-neutral-400 mt-3 inline-flex items-center gap-1"><RefreshCw size={11} /> Flip for the concept</div>
        </>
      ) : (
        <>
          <div className="text-[10px] uppercase tracking-[0.18em] text-neutral-400 mb-2">{card.front}</div>
          <p className="text-sm leading-relaxed text-neutral-200">{card.back}</p>
          <p className="text-xs text-neutral-400 mt-3 border-t border-neutral-800 pt-2.5 italic">{card.example}</p>
        </>
      )}
    </button>
  );
}

function CardGrid({ cards }: { cards: KnowledgeCard[] }) {
  const [explored, setExplored] = useState<Set<number>>(new Set());
  return (
    <div>
      <div className="text-xs text-neutral-400 mb-3">{explored.size}/{cards.length} concepts studied — flip each card, read the example, then try spotting it in your day.</div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 stagger">
        {cards.map((c, i) => (
          <FlipCard key={c.front} card={c} explored={explored.has(i)} onFlip={() => setExplored((s) => new Set(s).add(i))} />
        ))}
      </div>
    </div>
  );
}

export function PsychologyKnowledge() {
  return (
    <div>
      <div className="flex items-start gap-2.5 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 mb-5">
        <Lightbulb size={16} className="shrink-0 mt-0.5 text-neutral-500" />
        <p className="text-xs text-neutral-600 leading-relaxed">
          The working vocabulary of the faculty: ten mechanisms that run every interaction you have. Flip a card,
          read the mechanism and its real-life example — then hunt for it today. Recognition is the skill; the
          Scenario Lab tests it under pressure.
        </p>
      </div>
      <CardGrid cards={PSYCHOLOGY_CARDS} />
    </div>
  );
}

export function SubjectKnowledge() {
  return (
    <div className="space-y-8">
      {SUBJECT_CARDS.map((bank) => (
        <section key={bank.moduleId}>
          <h2 className="text-lg font-semibold tracking-tight mb-1">{bank.subject}</h2>
          <p className="text-xs text-neutral-400 mb-3">Core concepts — the vocabulary that makes the chapters click.</p>
          <CardGrid cards={bank.cards} />
        </section>
      ))}
    </div>
  );
}
