"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SectionHead } from "./hero";
import { TRACKS, ASPECTS } from "@/lib/data";
import {
  faNum,
  lessonNo,
  lessonPrompt,
  decodeIdx,
  LESSON_TOTAL,
} from "@/lib/engine";
import { copyToClipboard } from "@/lib/anima-helpers";
import { toast } from "sonner";
import { ChevronRight, ChevronLeft, Copy, Search, GraduationCap } from "lucide-react";

const LEVEL_VARIANT: Record<string, "default" | "secondary" | "outline"> = {
  مقدماتی: "secondary",
  متوسط: "default",
  پیشرفته: "outline",
};

export function TracksSection({ onPickTrack }: { onPickTrack: (t: number) => void }) {
  return (
    <section id="tracks" className="py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          kicker="LEARNING TRACKS"
          title="۱۰ مسیر آموزشی — از مبتدی تا استودیو"
          desc="هر مسیر ۱۰ فصل دارد و هر فصل ۱۰ درس؛ در مجموع ۱٬۰۰۰ درس. مسیرها را به‌ترتیب طی کنید یا مستقیم سراغ موضوع مورد نیازتان بروید. روی هر مسیر کلیک کنید تا فصل‌های آن در مرورگر درس‌ها باز شود."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {TRACKS.map((tr, i) => (
            <Card
              key={i}
              onClick={() => onPickTrack(i)}
              className="cursor-pointer border-border/70 bg-card/70 backdrop-blur transition hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10"
            >
              <CardContent className="flex h-full flex-col gap-3 p-5">
                <div className="text-3xl">{tr.icon}</div>
                <h3 className="text-[15px] font-bold leading-7">
                  مسیر {faNum(i + 1)} · {tr.title}
                </h3>
                <p className="text-[13px] leading-6 text-muted-foreground">{tr.desc}</p>
                <div className="mt-auto flex items-center justify-between pt-1">
                  <Badge variant={LEVEL_VARIANT[tr.level] ?? "secondary"}>سطح {tr.level}</Badge>
                  <span className="text-xs text-muted-foreground">۱۰ فصل · ۱۰۰ درس</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function LessonDialog({
  pos,
  onNav,
  onClose,
}: {
  pos: { t: number; c: number; l: number } | null;
  onNav: (delta: 1 | -1) => void;
  onClose: () => void;
}) {
  if (!pos) return null;
  const tr = TRACKS[pos.t];
  const ch = tr.ch[pos.c];
  const a = ASPECTS[pos.l];
  const no = lessonNo(pos.t, pos.c, pos.l);
  const p = lessonPrompt(pos.t, pos.c, pos.l);
  const pts = [ch.c[0], ch.c[(pos.l + 2) % 5], ch.c[(pos.l + 3) % 5]];

  return (
    <Dialog open onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-h-[88vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <div className="text-xs leading-6 text-muted-foreground">
            {tr.icon} مسیر {faNum(pos.t + 1)} — {tr.title} · فصل {faNum(pos.c + 1)} ·{" "}
            <b className="text-foreground">درس {faNum(no)} از {faNum(LESSON_TOTAL)}</b>
          </div>
          <DialogTitle className="text-right text-lg leading-8">
            {ch.t} — {a.t}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-5 text-sm leading-8">
          <p>{a.body(ch.t)}</p>
          <ul className="space-y-2.5 rounded-2xl border border-border/70 bg-secondary/30 p-4">
            {pts.map((x, i) => (
              <li key={i} className="flex gap-2">
                <GraduationCap className="mt-1 size-4 shrink-0 text-primary" />
                <span>
                  <b>نکته کلیدی:</b> {x}
                </span>
              </li>
            ))}
            <li className="flex gap-2">
              <GraduationCap className="mt-1 size-4 shrink-0 text-amber-400" />
              <span>
                <b>نکتهٔ حرفه‌ای:</b> {a.tip}
              </span>
            </li>
            <li>
              <b>پرامپت نمونهٔ این درس:</b> شمارهٔ {p.id} از کتابخانه
            </li>
          </ul>
          <div>
            <div className="prompt-box">{p.en}</div>
            <div className="prompt-fa">{p.fa}</div>
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() => {
                copyToClipboard(p.en);
                toast.success("پرامپت نمونه کپی شد");
              }}
            >
              <Copy className="size-4" />
              کپی پرامپت نمونه
            </Button>
          </div>
          <div className="rounded-2xl border border-primary/40 bg-primary/10 p-4">
            <b>✍️ تمرین عملی این درس:</b> {a.ex(ch.t)}
          </div>
          <div className="flex items-center justify-between gap-3">
            <Button variant="secondary" size="sm" onClick={() => onNav(-1)}>
              <ChevronRight className="size-4" />
              درس قبلی
            </Button>
            <Button size="sm" onClick={() => onNav(1)}>
              درس بعدی
              <ChevronLeft className="size-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function LessonsSection({
  sel,
  setSel,
}: {
  sel: { t: number; c: number };
  setSel: (v: { t: number; c: number }) => void;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<{ t: number; c: number; l: number } | null>(null);
  const searching = query.trim().length >= 2;

  const results = useMemo(() => {
    if (!searching) return [];
    const q = query.trim();
    const res: { t: number; c: number; l: number; title: string }[] = [];
    for (let t = 0; t < TRACKS.length; t++)
      for (let c = 0; c < 10; c++)
        for (let l = 0; l < 10; l++) {
          const title = `${TRACKS[t].ch[c].t} — ${ASPECTS[l].t}`;
          if (title.includes(q)) {
            res.push({ t, c, l, title });
            if (res.length >= 40) return res;
          }
        }
    return res;
  }, [query, searching]);

  const flat = sel.t * 100 + sel.c * 10;
  const tr = TRACKS[sel.t];
  const ch = tr.ch[sel.c];

  const nav = (delta: 1 | -1) => {
    if (!open) return;
    const f = open.t * 100 + open.c * 10 + open.l;
    const nf = (f + delta + LESSON_TOTAL) % LESSON_TOTAL;
    setOpen({ t: Math.floor(nf / 100), c: Math.floor(nf / 10) % 10, l: nf % 10 });
  };

  return (
    <section id="lessons" className="border-y border-border/60 bg-card/25 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead
          kicker="LESSON BROWSER"
          title="مرورگر ۱٬۰۰۰ درس"
          desc="مسیر و فصل را انتخاب کنید یا بین همهٔ درس‌ها جست‌وجو کنید. هر درس شامل توضیح کامل، نکات کلیدی، یک پرامپت نمونهٔ انگلیسی با ترجمهٔ فارسی و تمرین عملی است."
        />

        <div className="relative mb-5">
          <Search className="absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جست‌وجو در عنوان ۱٬۰۰۰ درس (مثلاً: لیپ‌سینک، کلوزآپ، وکسل...)"
            className="h-12 bg-card/70 pr-11 text-sm"
          />
        </div>

        {!searching && (
          <>
            <div className="mb-3 flex flex-wrap justify-center gap-2">
              {TRACKS.map((t, i) => (
                <button
                  key={i}
                  onClick={() => setSel({ t: i, c: 0 })}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    i === sel.t
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border/70 bg-card/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t.icon} {t.title}
                </button>
              ))}
            </div>
            <div className="mb-2 flex flex-wrap justify-center gap-2">
              {tr.ch.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setSel({ t: sel.t, c: i })}
                  className={`rounded-full border px-3 py-1.5 text-xs transition ${
                    i === sel.c
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border/70 bg-card/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  فصل {faNum(i + 1)}: {c.t}
                </button>
              ))}
            </div>
            <div className="mb-4 text-center text-xs text-muted-foreground">
              {tr.icon} مسیر {faNum(sel.t + 1)} — {tr.title} | فصل {faNum(sel.c + 1)}: {ch.t}
            </div>
          </>
        )}

        <div className="rounded-2xl border border-border/70 bg-card/60 p-2 backdrop-blur">
          <ScrollArea className="h-[420px] pr-2">
            {searching
              ? results.map((r) => {
                  const no = lessonNo(r.t, r.c, r.l);
                  return (
                    <button
                      key={`${r.t}-${r.c}-${r.l}`}
                      onClick={() => setOpen(r)}
                      className="flex w-full items-start gap-3 rounded-xl px-4 py-3 text-right transition hover:bg-secondary/60"
                    >
                      <span className="num-ltr mt-0.5 shrink-0 rounded-lg bg-primary/15 px-2.5 py-1 text-xs font-bold text-primary">
                        {faNum(no)}
                      </span>
                      <span className="min-w-0">
                        <b className="block text-sm leading-6">{r.title}</b>
                        <span className="block text-xs text-muted-foreground">
                          مسیر {faNum(r.t + 1)} · فصل {faNum(r.c + 1)} · {TRACKS[r.t].ch[r.c].t}
                        </span>
                      </span>
                    </button>
                  );
                })
              : ASPECTS.map((a, l) => {
                  const no = lessonNo(sel.t, sel.c, l);
                  return (
                    <button
                      key={l}
                      onClick={() => setOpen({ t: sel.t, c: sel.c, l })}
                      className="flex w-full items-start gap-3 rounded-xl px-4 py-3 text-right transition hover:bg-secondary/60"
                    >
                      <span className="num-ltr mt-0.5 shrink-0 rounded-lg bg-primary/15 px-2.5 py-1 text-xs font-bold text-primary">
                        {faNum(no)}
                      </span>
                      <span className="min-w-0">
                        <b className="block text-sm leading-6">{ch.t} — {a.t}</b>
                        <span className="block text-xs text-muted-foreground">
                          درس {faNum(no)} از {faNum(LESSON_TOTAL)} · فصل {faNum(sel.c + 1)} ·{" "}
                          {tr.title}
                        </span>
                      </span>
                    </button>
                  );
                })}
          </ScrollArea>
        </div>
        {searching && results.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            درسی با این عنوان پیدا نشد — واژه دیگری را امتحان کنید.
          </p>
        )}
        <div className="mt-3 flex justify-center">
          <Button variant="ghost" size="sm" onClick={() => setQuery("")}>
            پاک‌کردن جست‌وجو
          </Button>
        </div>
      </div>
      <LessonDialog pos={open} onNav={nav} onClose={() => setOpen(null)} />
    </section>
  );
}

export { decodeIdx };
