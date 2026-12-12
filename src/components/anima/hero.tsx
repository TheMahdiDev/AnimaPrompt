"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ALL_TOOLS_COUNT, STYLES_COUNT } from "@/lib/anima-helpers";
import { faNum, TOTAL } from "@/lib/engine";
import { Sparkles, Library, Wand2 } from "lucide-react";

export function Hero() {
  const stats = [
    { b: faNum(1000), s: "درس ساختاریافته" },
    { b: faNum(100), s: "فصل تخصصی" },
    { b: faNum(10), s: "مسیر آموزشی" },
    { b: faNum(TOTAL), s: "پرامپت آمادهٔ یکتا" },
    { b: faNum(STYLES_COUNT), s: "سبک حرفه‌ای" },
    { b: faNum(ALL_TOOLS_COUNT), s: "ابزار صنعت" },
  ];

  return (
    <section id="home" className="px-4 pb-14 pt-16 sm:pt-24">
      <div className="mx-auto max-w-5xl text-center">
        <Badge variant="secondary" className="mb-6 gap-2 rounded-full px-4 py-1.5 text-sm">
          <Sparkles className="size-4 text-primary" />
          نسخهٔ کامل — بدون نیاز به ثبت‌نام، کاملاً مرورگری
        </Badge>
        <h1 className="text-balance text-4xl font-extrabold leading-[1.35] sm:text-5xl lg:text-6xl lg:leading-[1.3]">
          پرامپت‌نویسی حرفه‌ای برای{" "}
          <span className="grad-text">انیمیشن، کارتون و انیمه</span> سه‌بعدی در هر سبکی
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-pretty leading-8 text-muted-foreground sm:text-lg">
          از صفر تا سطح استودیو: چطور به ایجنت‌ها و مدل‌های ویدیویی دستور بدهیم تا انیمیشن حرفه‌ای
          بسازند. با ۱۰ مسیر آموزشی، ۱٬۰۰۰ درس ساختاریافته، موتور ۱٬۰۰۰٬۰۰۰ پرامپت آماده و استودیو
          پرامپت چندوجهی با ورودی متن، تصویر، مدل سه‌بعدی و صدا.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button render={<a href="#tracks" />} nativeButton={false} size="lg" className="gap-2 text-base shadow-lg shadow-primary/30">
            <Wand2 className="size-5" />
            شروع یادگیری
          </Button>
          <Button render={<a href="#library" />} nativeButton={false} size="lg" variant="outline" className="gap-2 text-base">
            <Library className="size-5" />
            کتابخانه ۱ میلیون پرامپت
          </Button>
          <Button render={<a href="#studio" />} nativeButton={false} size="lg" variant="secondary" className="gap-2 text-base">
              <Sparkles className="size-5" />
              استودیو ساخت پرامپت
          </Button>
        </div>
        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3">
          {stats.map((r) => (
            <div
              key={r.s}
              className="rounded-2xl border border-border/70 bg-card/60 px-4 py-5 backdrop-blur"
            >
              <div className="num-ltr text-2xl font-extrabold text-primary sm:text-3xl">{r.b}</div>
              <div className="mt-1 text-xs text-muted-foreground sm:text-sm">{r.s}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHead({
  kicker,
  title,
  desc,
  children,
}: {
  kicker: string;
  title: React.ReactNode;
  desc?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <div className="kicker">{kicker}</div>
      <h2 className="mt-3 text-balance text-3xl font-extrabold leading-snug sm:text-4xl">{title}</h2>
      {desc && <p className="mt-4 text-pretty leading-8 text-muted-foreground">{desc}</p>}
      {children}
    </div>
  );
}
