"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SectionHead } from "./hero";
import { STYLES } from "@/lib/data";
import { Puzzle } from "lucide-react";

export function StylesSection({ onUseStyle }: { onUseStyle: (i: number) => void }) {
  return (
    <section id="styles" className="py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          kicker="25 PROFESSIONAL STYLES"
          title="گالری ۲۵ سبک حرفه‌ای سه‌بعدی، انیمه و کارتون"
          desc="برای هر سبک، عبارت انگلیسی کلیدی پرامپت را می‌بینید — همین عبارت‌ها قلب توصیف سبک در ابزارهای مختلف‌اند. با دکمهٔ پایین هر کارت، سبک مستقیم در استودیو انتخاب می‌شود."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {STYLES.map((s, i) => (
            <Card
              key={i}
              className="group border-border/70 bg-card/70 backdrop-blur transition hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
            >
              <CardContent className="flex h-full flex-col gap-3 p-5">
                <h3 className="flex items-center gap-2 font-bold leading-7">
                  <Puzzle className="size-4 shrink-0 text-primary" />
                  {s.fa}
                </h3>
                <div className="prompt-box text-[13px]">{s.en}</div>
                <p className="text-[13px] leading-6 text-muted-foreground">{s.d}</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-auto w-full"
                  onClick={() => onUseStyle(i)}
                >
                  استفاده در استودیو ←
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
