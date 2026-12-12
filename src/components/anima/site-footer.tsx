"use client";

import { Separator } from "@/components/ui/separator";
import { Heart, Send, Globe, Clapperboard } from "lucide-react";
import { GithubIcon } from "./site-header";

const socials = [
  { href: "https://t.me/TheMahdiDev", label: "تلگرام", icon: Send },
  { href: "https://TheMahdiDev.vercel.app", label: "وب‌سایت", icon: Globe },
  { href: "https://github.com/TheMahdiDev", label: "گیت‌هاب", icon: GithubIcon },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/30 py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent">
                <Clapperboard className="size-5 text-primary-foreground" />
              </span>
              <span className="leading-tight">
                <span className="block font-extrabold">انیمی‌پرامپت</span>
                <span className="block text-[10px] tracking-[0.25em] text-muted-foreground">
                  ANIMAPROMPT ACADEMY
                </span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              آکادمی پرامپت‌نویسی انیمیشن، کارتون و انیمه · ۱٬۰۰۰ درس · ۱٬۰۰۰٬۰۰۰ پرامپت · استودیو
              چندوجهی با ورودی متن، تصویر، مدل سه‌بعدی و صدا.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
              <a
                className="rounded-lg border border-border/70 px-3 py-1.5 hover:text-foreground"
                href="https://AnimaPrompt.vercel.app"
                target="_blank"
                rel="noreferrer"
              >
                AnimaPrompt.vercel.app
              </a>
              <a
                className="rounded-lg border border-border/70 px-3 py-1.5 hover:text-foreground"
                href="https://github.com/TheMahdiDev/AnimaPrompt"
                target="_blank"
                rel="noreferrer"
              >
                github.com/TheMahdiDev/AnimaPrompt
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold">لینک‌های پروژه</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a href="#tracks" className="hover:text-foreground">
                  مسیرهای آموزشی و ۱٬۰۰۰ درس
                </a>
              </li>
              <li>
                <a href="#library" className="hover:text-foreground">
                  کتابخانه ۱٬۰۰۰٬۰۰۰ پرامپت
                </a>
              </li>
              <li>
                <a href="#studio" className="hover:text-foreground">
                  استودیو پرامپت چندوجهی
                </a>
              </li>
              <li>
                <a href="#tools" className="hover:text-foreground">
                  ابزارهای حرفه‌ای صنعت
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold">ساخته شده توسط مهدی ولایتی</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              توسعه‌دهنده و طراح این پروژه. برای ارتباط و مشاهدهٔ کارهای بیشتر:
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noreferrer" title={s.label}>
                  <span className="flex items-center gap-2 rounded-xl border border-border/70 bg-secondary/50 px-3.5 py-2 text-sm font-medium transition hover:border-primary/60 hover:text-foreground">
                    <s.icon className="size-4" />
                    {s.label}
                  </span>
                </a>
              ))}
            </div>
            <p className="num-ltr mt-4 text-xs text-muted-foreground" dir="ltr">
              t.me/TheMahdiDev · TheMahdiDev.vercel.app · github.com/TheMahdiDev
            </p>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between gap-3 text-center text-xs leading-6 text-muted-foreground md:flex-row md:text-right">
          <p>
            این یک اپلیکیشن آموزشی مستقل است؛ هیچ فایلی از شما آپلود نمی‌شود و وابسته به هیچ استودیو
            یا سرویس بیرونی نیست. پرامپت‌ها انگلیسی‌اند چون مدل‌های ویدیویی بهترین پاسخ را به
            انگلیسی می‌دهند — ترجمهٔ فارسی هر پرامپت کنارش آمده است.
          </p>
          <p className="flex items-center gap-1.5 whitespace-nowrap">
            ساخته شده توسط مهدی ولایتی
            <Heart className="size-3.5 fill-red-500 text-red-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
