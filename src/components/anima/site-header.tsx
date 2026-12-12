"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Film } from "lucide-react";

const NAV = [
  { href: "#tracks", label: "مسیرها" },
  { href: "#lessons", label: "۱۰۰۰ درس" },
  { href: "#library", label: "۱ میلیون پرامپت" },
  { href: "#studio", label: "استودیو" },
  { href: "#styles", label: "۲۵ سبک" },
  { href: "#tools", label: "ابزارها" },
  { href: "#faq", label: "پرسش‌ها" },
];

export function GithubIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.05.78 2.12 0 1.53-.01 2.77-.01 3.15 0 .31.21.68.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-border/60 backdrop-blur-xl transition-colors ${
        scrolled ? "bg-background/85" : "bg-background/50"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-lg shadow-lg shadow-primary/25">
            <Film className="size-5 text-primary-foreground" />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold">انیمی‌پرامپت</span>
            <span className="block text-[10px] tracking-[0.25em] text-muted-foreground">
              ANIMAPROMPT ACADEMY
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button render={<a href="https://github.com/TheMahdiDev/AnimaPrompt" target="_blank" rel="noreferrer" />} nativeButton={false} variant="outline" size="sm" className="hidden gap-2 sm:inline-flex">
            <GithubIcon className="size-4" />
            گیت‌هاب پروژه
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="lg:hidden"
            aria-label="منو"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="text-lg">{open ? "✕" : "☰"}</span>
          </Button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border/60 bg-background/95 px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                {n.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
