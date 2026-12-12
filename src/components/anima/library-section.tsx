"use client";

import { useCallback, useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionHead } from "./hero";
import { FaSelect } from "./fa-select";
import { SUBJECTS, SITUATIONS, STYLES, FRAMES, LIGHTS } from "@/lib/data";
import { decodeIdx, faNum, filteredIds, matchCount, Filter, TOTAL } from "@/lib/engine";
import { copyToClipboard } from "@/lib/anima-helpers";
import { toast } from "sonner";
import { Copy, Dices, RotateCcw, ChevronRight, ChevronLeft } from "lucide-react";

const PER = 12;

type Field = "s" | "su" | "st" | "fr" | "li";

const FIELDS: { key: Field; label: string; items: { fa: string }[]; all: string }[] = [
  { key: "s", label: "سوژه / کاراکتر", items: SUBJECTS, all: "همه (۱۰ سوژه)" },
  { key: "su", label: "موقعیت / اکشن", items: SITUATIONS, all: "همه (۲۰ موقعیت)" },
  { key: "st", label: "سبک", items: STYLES, all: "همه (۲۵ سبک)" },
  { key: "fr", label: "فریم / نما", items: FRAMES, all: "همه (۲۰ نما)" },
  { key: "li", label: "نورپردازی", items: LIGHTS, all: "همه (۱۰ نور)" },
];

export function LibrarySection() {
  const [filter, setFilter] = useState<Filter>({ s: null, su: null, st: null, fr: null, li: null });
  const [page, setPage] = useState(0);
  const [random, setRandom] = useState<number[] | null>(null);

  const count = useMemo(() => matchCount(filter), [filter]);
  const ids = useMemo(() => (random ? random : filteredIds(filter)), [filter, random]);
  const pages = Math.max(1, Math.ceil(ids.length / PER));
  const p = Math.min(page, pages - 1);
  const slice = ids.slice(p * PER, p * PER + PER);

  const setField = useCallback((k: Field, v: string) => {
    setRandom(null);
    setFilter((f) => ({ ...f, [k]: v === "" || v === "all" ? null : Number(v) }));
    setPage(0);
  }, []);

  const shuffle = () => {
    const arr: number[] = [];
    while (arr.length < PER) {
      const r = Math.floor(Math.random() * TOTAL);
      if (!arr.includes(r)) arr.push(r);
    }
    setFilter({ s: null, su: null, st: null, fr: null, li: null });
    setRandom(arr);
    setPage(0);
  };

  return (
    <section id="library" className="py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          kicker="PROMPT LIBRARY"
          title={
            <>
              کتابخانه <span className="grad-text">۱٬۰۰۰٬۰۰۰ پرامپت</span> آماده
            </>
          }
          desc={
            <>
              موتور ترکیبیاتی سایت، ۵ بُعد حرفه‌ای را کنار هم می‌چیند:{" "}
              <b>۱۰ سوژه × ۲۰ موقعیت × ۲۵ سبک × ۲۰ نما × ۱۰ نورپردازی = دقیقاً ۱٬۰۰۰٬۰۰۰ پرامپت
              یکتا</b>
              . هر شماره، یک پرامپت پایدار و قابل‌بازتولید است؛ برای موقعیت‌ها و فریم‌های مختلف
              فیلتر بزنید.
            </>
          }
        />

        <Card className="mb-6 border-border/70 bg-card/70 backdrop-blur">
          <CardContent className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-5">
            {FIELDS.map((f) => (
              <div key={f.key} className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground">{f.label}</label>
                <FaSelect
                  className="w-full bg-card"
                  value={filter[f.key] === null ? "all" : String(filter[f.key])}
                  onValueChange={(v) => setField(f.key, v ?? "all")}
                  options={{
                    all: f.all,
                    ...Object.fromEntries(f.items.map((it, i) => [String(i), it.fa])),
                  }}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="mb-5 flex flex-wrap items-center justify-center gap-3">
          <Button onClick={shuffle} className="gap-2">
            <Dices className="size-4" />
            ۱۲ پرامپت تصادفی
          </Button>
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => {
              setFilter({ s: null, su: null, st: null, fr: null, li: null });
              setRandom(null);
              setPage(0);
            }}
          >
            <RotateCcw className="size-4" />
            بازنشانی فیلترها
          </Button>
          <Badge variant="secondary" className="px-4 py-2 text-sm">
            مطابق فیلتر فعلی: <b className="num-ltr">{faNum(count)}</b> پرامپت از{" "}
            <span className="num-ltr">{faNum(TOTAL)}</span>
          </Badge>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {slice.map((i) => {
            const pr = decodeIdx(i);
            return (
              <Card key={i} className="border-border/70 bg-card/70 backdrop-blur">
                <CardContent className="space-y-3 p-5">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="num-ltr font-bold text-primary">#{pr.id}</span>
                    <span className="num-ltr">{faNum(pr.fps)}fps</span>
                  </div>
                  <div className="prompt-box">{pr.en}</div>
                  <div className="prompt-fa">{pr.fa}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {[pr.subj, pr.sit, pr.style, pr.frame, pr.light].map((c, k) => (
                      <Badge key={k} variant="secondary" className="text-[11px]">
                        {c}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      copyToClipboard(pr.en);
                      toast.success("پرامپت کپی شد");
                    }}
                  >
                    <Copy className="size-4" />
                    کپی پرامپت
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Button
            variant="outline"
            size="sm"
            disabled={p === 0}
            onClick={() => {
              setRandom(null);
              setPage(p - 1);
            }}
          >
            <ChevronRight className="size-4" />
            قبلی
          </Button>
          <span className="num-ltr text-sm text-muted-foreground">
            صفحه {faNum(p + 1)} از {faNum(pages)}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={p >= pages - 1}
            onClick={() => {
              setRandom(null);
              setPage(p + 1);
            }}
          >
            بعدی
            <ChevronLeft className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
