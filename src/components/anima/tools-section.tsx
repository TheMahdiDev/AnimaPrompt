"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHead } from "./hero";
import { TOOL_CATS } from "@/lib/data";
import { ALL_TOOLS_COUNT, INPUT_LABELS } from "@/lib/anima-helpers";
import { faNum } from "@/lib/engine";
import { Lightbulb } from "lucide-react";

export function ToolsSection() {
  return (
    <section id="tools" className="border-y border-border/60 bg-card/25 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          kicker="PROFESSIONAL TOOLKIT"
          title="جعبه‌ابزار حرفه‌ای — از ایده تا رندر نهایی"
          desc={`ابزارهای واقعی و شناخته‌شدهٔ صنعت (${faNum(ALL_TOOLS_COUNT)} ابزار در قالب پایپ‌لاین کامل)، دسته‌بندی‌شده بر اساس نقش در خط تولید انیمیشن. برای هر ابزار، نوع ورودی‌های پشتیبانی‌شده و مهم‌ترین نکتهٔ پرامپت‌نویسی آن آمده است. الگوهای پرامپتی این دوره قابل انتقال به هزاران ابزار مشابه دیگر است.`}
        />
        <div className="space-y-12">
          {TOOL_CATS.map((cat) => (
            <div key={cat.name}>
              <h3 className="mb-5 flex items-center gap-2 text-xl font-bold">
                <span className="text-2xl">{cat.icon}</span>
                {cat.name}
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cat.tools.map((t) => (
                  <Card
                    key={t.n}
                    className="border-border/70 bg-card/70 backdrop-blur transition hover:border-primary/50"
                  >
                    <CardContent className="space-y-3 p-5">
                      <h4 className="font-bold">🔧 {t.n}</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {t.in.map((m) => (
                          <Badge key={m} variant="secondary" className="text-xs">
                            {INPUT_LABELS[m] ?? m}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-sm leading-7 text-muted-foreground">{t.d}</p>
                      <div className="flex gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-[13px] leading-6 text-amber-300">
                        <Lightbulb className="mt-0.5 size-4 shrink-0" />
                        <span>{t.tip}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
