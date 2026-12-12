import { TOOL_CATS } from "@/lib/data";
import { TOTAL } from "@/lib/engine";

export const ALL_TOOLS = TOOL_CATS.flatMap((c) => c.tools);
export const ALL_TOOLS_COUNT = ALL_TOOLS.length;
export const STYLES_COUNT = 25;
export { TOTAL };

export const INPUT_LABELS: Record<string, string> = {
  text: "📝 متن",
  image: "🖼️ تصویر",
  model: "🧊 مدل ۳بعدی",
  audio: "🔊 صدا",
  video: "🎥 ویدیو",
  rig: "🦴 ریگ",
};

export const MODS = [
  { id: "text", label: "📝 متن" },
  { id: "image", label: "🖼️ تصویر" },
  { id: "model", label: "🧊 مدل سه‌بعدی" },
  { id: "audio", label: "🔊 صدا" },
] as const;

export type ModId = (typeof MODS)[number]["id"];

export const MOD_FA: Record<string, string> = {
  text: "متن",
  image: "تصویر",
  model: "مدل سه‌بعدی",
  audio: "صدا",
};

export function copyToClipboard(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
  } finally {
    document.body.removeChild(ta);
  }
  return Promise.resolve();
}
