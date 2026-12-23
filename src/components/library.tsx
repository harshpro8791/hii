"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button, Card, Chip, Empty, Input, LevelBadge, Modal, PageHeader, Progress, Select, Tabs, Textarea, cn } from "@/components/ui";
import { useApp } from "@/components/store";
import { LIBRARY, LIBRARY_SUBJECTS, type LibraryItem } from "@/content/library";
import { LIBRARY_NOTES, VIDEO_IDS } from "@/content/library-notes";
import { BookOpen, Bookmark, BookmarkCheck, ExternalLink, GraduationCap, Headphones, Play, Square, Trash2, Video, Clock } from "lucide-react";

function KindIcon({ kind, size = 15 }: { kind: LibraryItem["kind"]; size?: number }) {
  if (kind === "audiobook") return <Headphones size={size} />;
  if (kind === "video") return <Video size={size} />;
  return <BookOpen size={size} />;
}

function AudioCompanion({ item }: { item: LibraryItem }) {
  const [speaking, setSpeaking] = useState(false);
  const [rate, setRate] = useState(1);
  const queueRef = useRef<string[]>([]);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;

  function stop() {
    if (supported) window.speechSynthesis.cancel();
    queueRef.current = [];
    setSpeaking(false);
  }

  function play() {
    if (!supported) return;
    stop();
    const chunks = [
      `${item.title}, by ${item.author}.`,
      item.summary,
      ...item.pages.flatMap((p) => [p.h, ...p.body]),
    ];
    queueRef.current = chunks;
    setSpeaking(true);
    const next = () => {
      const text = queueRef.current.shift();
      if (!text) { setSpeaking(false); return; }
      const u = new SpeechSynthesisUtterance(text);
      u.rate = rate;
      u.onend = next;
      u.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(u);
    };
    next();
  }

  useEffect(() => () => { if (supported) window.speechSynthesis.cancel(); }, [supported]);

  return (
    <div className="rounded-xl border border-neutral-200 p-4">
      <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-2">Narrated study companion</div>
      <p className="text-xs text-neutral-500 mb-3">
        Your device voice reads this item's full study companion — works offline. For the complete volunteer-recorded
        audiobook, use the source link below (free, public domain).
      </p>
      <div className="flex items-center gap-2">
        {speaking ? (
          <Button size="sm" onClick={stop}><Square size={13} /> Stop</Button>
        ) : (
          <Button size="sm" onClick={play} disabled={!supported}><Play size={13} /> Play narration</Button>
        )}
        <Select value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-24" disabled={speaking}>
          <option value={0.9}>0.9×</option>
          <option value={1}>1×</option>
          <option value={1.15}>1.15×</option>
        </Select>
        {speaking && <span className="text-xs text-neutral-400 soft-pulse">Narrating…</span>}
      </div>
      {!supported && <p className="text-xs text-red-600 mt-2">Speech synthesis is unavailable in this browser — use the source link.</p>}
    </div>
  );
}

function Reader({ item, onClose }: { item: LibraryItem; onClose: () => void }) {
  const { state, saveLessonState, completeActivity, addNote, deleteNote, toggleBookmark } = useApp();
  const key = `library:${item.id}`;
  const savedPct = state.lessonStates[key]?.percent ?? 0;
  const video = VIDEO_IDS[item.id];
  const [tab, setTab] = useState(item.kind === "video" && VIDEO_IDS[item.id] ? "watch" : "read");
  const [page, setPage] = useState(() => Math.min(item.pages.length - 1, Math.floor((savedPct / 100) * item.pages.length)));
  const [noteText, setNoteText] = useState("");
  const [minutes, setMinutes] = useState(state.user.profile.readingTarget ?? 20);
  const [logged, setLogged] = useState(false);
  const bookmarked = state.bookmarks.includes(item.id);
  const itemNotes = state.notes.filter((n) => n.bookId === item.id);
  const pct = Math.round(((page + 1) / item.pages.length) * 100);

  useEffect(() => {
    saveLessonState(key, pct >= 100 ? "completed" : "reading", pct);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  async function logSession() {
    const ok = await completeActivity({
      category: "reading",
      refId: "reading-session",
      title: `Read ${item.title}`,
      xp: 25,
      meta: { bookId: item.id, minutes, progress: pct },
    });
    setLogged(ok);
  }

  const tabs = [
    ...(video ? [{ id: "watch", label: "▶ Watch" }] : []),
    { id: "read", label: item.kind === "video" ? "Viewing guide" : "Read" },
    { id: "about", label: "Summary & ideas" },
    { id: "notes", label: `Notes (${(LIBRARY_NOTES[item.id]?.length ?? 0) + itemNotes.length})` },
    ...(item.kind === "audiobook" ? [{ id: "audio", label: "Listen" }] : []),
  ];

  return (
    <Modal open onClose={onClose} wide title={
      <span className="flex items-center gap-2"><KindIcon kind={item.kind} /> {item.title}</span>
    }>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
          <span>{item.author}</span>·<span>{item.year}</span>·<LevelBadge level={item.difficulty} />
          <span className="rounded-full bg-neutral-100 px-2 py-0.5">{item.subject}</span>
          {item.duration && <span className="inline-flex items-center gap-1"><Clock size={11} /> {item.duration}</span>}
          <div className="flex-1" />
          <button onClick={() => toggleBookmark(item.id, item.kind)} className="inline-flex items-center gap-1 text-neutral-700 hover:text-neutral-900 cursor-pointer">
            {bookmarked ? <BookmarkCheck size={15} /> : <Bookmark size={15} />} {bookmarked ? "Saved" : "Bookmark"}
          </button>
        </div>

        <Tabs tabs={tabs} active={tab} onChange={setTab} />

        {tab === "watch" && video && (
          <div className="space-y-3">
            <div className="rounded-xl overflow-hidden border border-neutral-200 bg-neutral-950">
              <iframe
                className="w-full aspect-video"
                src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
              <span className="font-medium text-neutral-800">{video.title} · {video.channel}</span>
              <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4">
                If playback is blocked on your network, open on YouTube <ExternalLink size={11} />
              </a>
            </div>
            <p className="text-xs text-neutral-400">
              Watch actively: pause and predict before each explanation, then close the tab and write five facts from
              memory. The Viewing guide tab tells you exactly how to pair this with your lessons.
            </p>
          </div>
        )}

        {tab === "read" && (
          <div>
            <div className="flex items-center justify-between text-xs text-neutral-400 mb-3">
              <span>Page {page + 1} of {item.pages.length}</span>
              <span>{pct}% · progress saved automatically</span>
            </div>
            <Progress value={pct} className="mb-5" />
            <h3 className="font-serif text-xl font-semibold tracking-tight mb-3">{item.pages[page].h}</h3>
            {item.pages[page].body.map((p, i) => (
              <p key={i} className="text-[15px] text-neutral-700 leading-relaxed mb-3 font-serif">{p}</p>
            ))}
            {item.quote && page === item.pages.length - 1 && (
              <blockquote className="border-l-2 border-neutral-900 pl-4 my-5">
                <p className="font-serif italic text-neutral-800">“{item.quote.text}”</p>
                <cite className="text-xs text-neutral-400 not-italic mt-1 block">— {item.quote.source}</cite>
              </blockquote>
            )}
            <div className="flex items-center justify-between mt-6">
              <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>Previous</Button>
              {page < item.pages.length - 1 ? (
                <Button size="sm" onClick={() => setPage((p) => p + 1)}>Next page</Button>
              ) : (
                <span className="text-xs font-medium inline-flex items-center gap-1"><BookOpen size={13} /> Companion finished</span>
              )}
            </div>
            <div className="mt-6 rounded-xl border border-neutral-200 p-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-2">Log a reading session</div>
              <div className="flex flex-wrap items-center gap-2">
                <Input type="number" min={5} max={180} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="w-24" />
                <span className="text-xs text-neutral-500">minutes read</span>
                <div className="flex-1" />
                {logged ? (
                  <span className="text-sm font-medium">Session logged — +25 XP</span>
                ) : (
                  <Button size="sm" onClick={logSession}>Log session (+25 XP)</Button>
                )}
              </div>
              <p className="text-[11px] text-neutral-400 mt-2">Counts toward your daily reading mission ({state.user.profile.readingTarget ?? 20} min target).</p>
            </div>
          </div>
        )}

        {tab === "about" && (
          <div className="space-y-4">
            <p className="text-sm text-neutral-700 leading-relaxed">{item.summary}</p>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-2">Key ideas</div>
              <ul className="space-y-1.5">
                {item.keyIdeas.map((k, i) => (
                  <li key={i} className="text-sm text-neutral-600 flex gap-2"><span className="text-neutral-300">—</span>{k}</li>
                ))}
              </ul>
            </div>
            {item.quote && (
              <blockquote className="border-l-2 border-neutral-900 pl-4">
                <p className="font-serif italic text-neutral-800">“{item.quote.text}”</p>
                <cite className="text-xs text-neutral-400 not-italic mt-1 block">— {item.quote.source}</cite>
              </blockquote>
            )}
          </div>
        )}

        {tab === "notes" && (
          <div className="space-y-3">
            {(LIBRARY_NOTES[item.id] ?? []).length > 0 && (
              <div className="space-y-2.5">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 flex items-center gap-1.5">
                  <GraduationCap size={13} /> Academy study notes — written for you
                </div>
                {LIBRARY_NOTES[item.id].map((n, i) => (
                  <div key={i} className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5">
                    <p className="text-sm text-neutral-700 leading-relaxed">{n.replace(/^Academy note — /, "")}</p>
                  </div>
                ))}
              </div>
            )}
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 pt-2">Your notes</div>
            <Textarea value={noteText} onChange={(e) => setNoteText(e.target.value)} placeholder="Your marginalia: connections, objections, applications…" />
            <Button size="sm" disabled={!noteText.trim()} onClick={async () => { const ok = await addNote(item.id, noteText.trim()); if (ok) setNoteText(""); }}>
              Save note
            </Button>
            {itemNotes.length === 0 && <Empty title="No personal notes yet" sub="The academy notes above are yours to keep — add your own thoughts below them." />}
            {itemNotes.map((n) => (
              <div key={n.id} className="rounded-xl border border-neutral-200 p-3.5 flex gap-3">
                <div className="flex-1">
                  <p className="text-sm text-neutral-700 whitespace-pre-wrap">{n.content}</p>
                  <div className="text-[10px] text-neutral-400 mt-1.5">{new Date(n.createdAt).toLocaleString()}</div>
                </div>
                <button onClick={() => deleteNote(n.id)} className="text-neutral-300 hover:text-red-600 cursor-pointer self-start" aria-label="Delete note">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === "audio" && <AudioCompanion item={item} />}

        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-xl border border-neutral-200 px-4 py-3 text-sm font-medium hover:border-neutral-900 transition-colors"
        >
          <span className="inline-flex items-center gap-2"><KindIcon kind={item.kind} /> {item.sourceLabel}</span>
          <ExternalLink size={14} className="text-neutral-400" />
        </a>
        <p className="text-[11px] text-neutral-400">
          The in-app text is an original study companion with short public-domain quotations. The complete work is
          available free and legal at the source. Previously opened pages are cached for offline access.
        </p>
      </div>
    </Modal>
  );
}

export function LibraryView() {
  const params = useSearchParams();
  const { state } = useApp();
  const [kind, setKind] = useState<"all" | LibraryItem["kind"]>("all");
  const [subject, setSubject] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(params.get("book"));

  const items = useMemo(() => LIBRARY.filter((b) => {
    if (kind !== "all" && b.kind !== kind) return false;
    if (subject !== "all" && b.subject !== subject) return false;
    if (difficulty !== "all" && b.difficulty !== difficulty) return false;
    if (query && !`${b.title} ${b.author}`.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  }), [kind, subject, difficulty, query]);

  const open = LIBRARY.find((b) => b.id === openId);
  const history = state.activities.filter((a) => a.category === "reading").slice(-6).reverse();

  return (
    <div>
      <PageHeader
        kicker="Lifestyle"
        title="Personal Library"
        sub="Public-domain classics with original study companions, narrated audiobooks and curated free video courses — organized by subject and difficulty, with progress, notes and bookmarks."
      />
      <div className="flex flex-wrap items-center gap-2 mb-5">
        {(["all", "book", "audiobook", "video"] as const).map((k) => (
          <Chip key={k} active={kind === k} onClick={() => setKind(k)}>
            {k === "all" ? "Everything" : k === "book" ? "Books" : k === "audiobook" ? "Audiobooks" : "Video courses"}
          </Chip>
        ))}
        <div className="flex-1" />
        <Select value={subject} onChange={(e) => setSubject(e.target.value)} className="w-44">
          <option value="all">All subjects</option>
          {LIBRARY_SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
        </Select>
        <Select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="w-36">
          <option value="all">All levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </Select>
        <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search title or author…" className="w-52" />
      </div>

      {items.length === 0 ? (
        <Empty title="Nothing matches those filters" sub="Try widening the subject or difficulty." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger">
          {items.map((b) => {
            const pct = state.lessonStates[`library:${b.id}`]?.percent ?? 0;
            const marked = state.bookmarks.includes(b.id);
            return (
              <Card key={b.id} hover className="p-5 flex flex-col cursor-pointer" >
                <button onClick={() => setOpenId(b.id)} className="text-left flex-1 cursor-pointer">
                  <div className="flex items-center justify-between text-neutral-400">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]"><KindIcon kind={b.kind} /> {b.kind}</span>
                    {marked && <BookmarkCheck size={14} className="text-neutral-900" />}
                  </div>
                  <div className="font-serif text-lg font-semibold tracking-tight mt-2 leading-snug">{b.title}</div>
                  <div className="text-xs text-neutral-500 mt-1">{b.author} · {b.year}</div>
                  <div className="flex items-center gap-2 mt-2.5">
                    <LevelBadge level={b.difficulty} />
                    <span className="text-[10px] text-neutral-400">{b.subject}</span>
                  </div>
                  <p className="text-xs text-neutral-500 mt-2.5 line-clamp-2">{b.summary}</p>
                </button>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-[11px] text-neutral-400 mb-1">
                    <span>{pct >= 100 ? "Finished" : pct > 0 ? `${pct}% read` : "Not started"}</span>
                    <span>{b.pages.length} companion pages</span>
                  </div>
                  <Progress value={pct} />
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {history.length > 0 && (
        <section className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-3">Reading history</h2>
          <Card className="divide-y divide-neutral-100">
            {history.map((h) => (
              <div key={h.id} className="flex items-center justify-between px-4 py-3 text-sm">
                <span className="text-neutral-700">{h.title}</span>
                <span className="text-xs text-neutral-400">{h.day} · {typeof h.meta?.minutes === "number" ? `${h.meta.minutes} min` : ""}</span>
              </div>
            ))}
          </Card>
        </section>
      )}

      {open && <Reader key={open.id} item={open} onClose={() => setOpenId(null)} />}
    </div>
  );
}
