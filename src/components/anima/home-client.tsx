"use client";

import { useState } from "react";
import { SiteHeader } from "./site-header";
import { Hero } from "./hero";
import { TracksSection, LessonsSection } from "./tracks-lessons";
import { LibrarySection } from "./library-section";
import { StudioSection } from "./studio-section";
import { StylesSection } from "./styles-section";
import { ToolsSection } from "./tools-section";
import { FaqSection } from "./faq-section";
import { SiteFooter } from "./site-footer";

export function HomeClient() {
  const [sel, setSel] = useState({ t: 0, c: 0 });
  const [styleIdx, setStyleIdx] = useState(0);

  const pickTrack = (t: number) => {
    setSel({ t, c: 0 });
    document.getElementById("lessons")?.scrollIntoView({ behavior: "smooth" });
  };

  const useStyle = (i: number) => {
    setStyleIdx(i);
    document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => window.dispatchEvent(new Event("scroll")), 400);
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <TracksSection onPickTrack={pickTrack} />
        <LessonsSection sel={sel} setSel={setSel} />
        <LibrarySection />
        <StudioSection styleIdx={styleIdx} setStyleIdx={setStyleIdx} />
        <StylesSection onUseStyle={useStyle} />
        <ToolsSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}
