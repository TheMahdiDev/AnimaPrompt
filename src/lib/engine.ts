import { SUBJECTS, SITUATIONS, STYLES, FRAMES, LIGHTS, MOODS, MOTIONS, FPS, NEG_DEFAULT, TRACKS, ASPECTS } from "./data";

export { NEG_DEFAULT };

export const TOTAL =
  SUBJECTS.length * SITUATIONS.length * STYLES.length * FRAMES.length * LIGHTS.length; // 1,000,000
export const LESSON_TOTAL = TRACKS.length * 10 * 10; // 1,000

export const faNum = (n: number | string) => Number(n).toLocaleString("fa-IR");

export interface Decoded {
  idx: number; id: string; en: string; fa: string;
  subj: string; sit: string; style: string; frame: string; light: string; fps: number;
}

/** Deterministic decoder: index → unique prompt (each index always yields the same prompt). */
export function decodeIdx(i: number): Decoded {
  const s = i % SUBJECTS.length,
    su = Math.floor(i / SUBJECTS.length) % SITUATIONS.length,
    st = Math.floor(i / (SUBJECTS.length * SITUATIONS.length)) % STYLES.length,
    fr = Math.floor(i / (SUBJECTS.length * SITUATIONS.length * STYLES.length)) % FRAMES.length,
    li = Math.floor(i / (SUBJECTS.length * SITUATIONS.length * STYLES.length * FRAMES.length)) % LIGHTS.length;
  const md = (i * 7 + 3) % MOODS.length,
    mo = (i * 11 + 5) % MOTIONS.length,
    fps = FPS[(i + 1) % 3];
  const S = SUBJECTS[s], SU = SITUATIONS[su], ST = STYLES[st], FR = FRAMES[fr], LI = LIGHTS[li],
    MD = MOODS[md], MO = MOTIONS[mo];
  const en = `${S.en} ${SU.en}. ${ST.en}. ${FR.en}, ${LI.en}, ${MD.en} atmosphere, ${MO.en}, ${fps}fps, highly detailed, professional animation quality, consistent character design.`;
  const fa = `${S.fa} ${SU.fa}. سبک: ${ST.fa} | نما: ${FR.fa} | نور: ${LI.fa} | حال‌وهوا: ${MD.fa} | حرکت: ${MO.fa} | ${faNum(fps)} فریم بر ثانیه، کیفیت انیمیشن حرفه‌ای.`;
  return {
    idx: i, id: "AP-" + String(i + 1).padStart(7, "0"), en, fa,
    subj: S.fa, sit: SU.fa, style: ST.fa, frame: FR.fa, light: LI.fa, fps,
  };
}

export const lessonNo = (t: number, c: number, l: number) => t * 100 + c * 10 + l + 1;
export const lessonTitle = (t: number, c: number, l: number) =>
  `${TRACKS[t].ch[c].t} — ${ASPECTS[l].t}`;

/** Sample prompt attached to each lesson (deterministic). */
export const lessonPrompt = (t: number, c: number, l: number) =>
  decodeIdx(Math.floor(((t * 100 + c * 10 + l) * 977 + 31) % TOTAL));

export interface Filter { s: number | null; su: number | null; st: number | null; fr: number | null; li: number | null }

export function matchCount(f: Filter): number {
  const n = (sel: number | null, size: number) => (sel === null ? size : 1);
  return n(f.s, SUBJECTS.length) * n(f.su, SITUATIONS.length) * n(f.st, STYLES.length) *
    n(f.fr, FRAMES.length) * n(f.li, LIGHTS.length);
}

export function filteredIds(f: Filter, cap = 100000): number[] {
  const out: number[] = [];
  for (let i = 0; i < TOTAL; i++) {
    const s = i % SUBJECTS.length; if (f.s !== null && s !== f.s) continue;
    const su = Math.floor(i / SUBJECTS.length) % SITUATIONS.length; if (f.su !== null && su !== f.su) continue;
    const st = Math.floor(i / (SUBJECTS.length * SITUATIONS.length)) % STYLES.length; if (f.st !== null && st !== f.st) continue;
    const fr = Math.floor(i / (SUBJECTS.length * SITUATIONS.length * STYLES.length)) % FRAMES.length; if (f.fr !== null && fr !== f.fr) continue;
    const li = Math.floor(i / (SUBJECTS.length * SITUATIONS.length * STYLES.length * FRAMES.length)) % LIGHTS.length; if (f.li !== null && li !== f.li) continue;
    out.push(i);
    if (out.length >= cap) break;
  }
  return out;
}
