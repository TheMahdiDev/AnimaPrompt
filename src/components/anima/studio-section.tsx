"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { SectionHead } from "./hero";
import { FaSelect } from "./fa-select";
import {
  SUBJECTS,
  SITUATIONS,
  STYLES,
  FRAMES,
  LIGHTS,
  MOODS,
  MOTIONS,
  TOOL_CATS,
} from "@/lib/data";
import { NEG_DEFAULT, faNum } from "@/lib/engine";
import {
  MODS,
  MOD_FA,
  copyToClipboard,
  type ModId,
} from "@/lib/anima-helpers";
import { toast } from "sonner";
import { Copy, Save, Trash2, Zap, FileUp } from "lucide-react";

const ALL_TOOLS = TOOL_CATS.flatMap((c) => c.tools);

interface SavedPrompt {
  tool: string;
  en: string;
  fa: string;
  neg: string;
}

function modSuffix(mods: ModId[], imageRole: string, modelAnim: string, audioRole: string) {
  const parts: string[] = [];
  if (mods.includes("image")) {
    if (imageRole === "first")
      parts.push("use the provided image as the exact first frame and animate forward from it");
    else if (imageRole === "style")
      parts.push("match the visual style, palette and texture of the provided style-reference image");
    else
      parts.push("keep the character design identical to the provided character-reference image across all frames");
  }
  if (mods.includes("model")) {
    const anim: Record<string, string> = {
      idle: "a subtle idle animation with breathing and blinking",
      walk: "a natural walk cycle on flat ground",
      run: "an energetic run cycle with strong weight",
      jump: "a dynamic jump with anticipation and clean landing",
      attack: "a powerful action attack with follow-through",
      dance: "a playful rhythmic dance loop",
    };
    parts.push(`use the rigged 3D model as provided, preserving its original proportions and materials, and apply ${anim[modelAnim]}`);
  }
  if (mods.includes("audio")) {
    if (audioRole === "dialogue")
      parts.push("animate precise lip-sync to the provided dialogue audio, mouth shapes matching the phonemes exactly");
    else if (audioRole === "music")
      parts.push("sync cuts, motion accents and character movement to the beat of the provided music track");
    else parts.push("match the pacing and rhythm of the scene to the provided ambient audio");
  }
  return parts;
}

export function StudioSection({
  styleIdx,
  setStyleIdx,
}: {
  styleIdx: number;
  setStyleIdx: (i: number) => void;
}) {
  const [mods, setMods] = useState<ModId[]>(["text"]);
  const [idea, setIdea] = useState("");
  const [imageRole, setImageRole] = useState("first");
  const [modelAnim, setModelAnim] = useState("idle");
  const [audioRole, setAudioRole] = useState("dialogue");
  const [imgName, setImgName] = useState<string | null>(null);
  const [modelName, setModelName] = useState<string | null>(null);
  const [audioName, setAudioName] = useState<string | null>(null);
  const [subject, setSubject] = useState("");
  const [frame, setFrame] = useState("0");
  const [light, setLight] = useState("0");
  const [mood, setMood] = useState("0");
  const [motion, setMotion] = useState("0");
  const [tool, setTool] = useState("-1");
  const [dur, setDur] = useState(4);
  const [fps, setFps] = useState("24");
  const [aspect, setAspect] = useState("16:9");
  const [out, setOut] = useState<{
    en: string; fa: string; neg: string; params: string[]; tool: string;
  } | null>(null);
  const [saved, setSaved] = useState<SavedPrompt[]>([]);

  useEffect(() => {
    try {
      setSaved(JSON.parse(localStorage.getItem("ap_saved") || "[]"));
    } catch {
      setSaved([]);
    }
  }, []);

  const toggleMod = (m: ModId) => {
    setMods((cur) => {
      if (cur.includes(m)) return m === "text" ? cur : cur.filter((x) => x !== m);
      return [...cur, m];
    });
  };

  const generate = () => {
    const style = STYLES[styleIdx], frameI = FRAMES[Number(frame)], lightI = LIGHTS[Number(light)],
      moodI = MOODS[Number(mood)], motionI = MOTIONS[Number(motion)];
    const subj = subject.trim() || SUBJECTS[0].en;
    const isCustom = !SUBJECTS.some((s) => s.en === subj || s.fa === subj);
    const segs: string[] = [];
    if (idea.trim()) segs.push(`Scene: ${idea.trim()}.`);
    segs.push(isCustom ? `${subj}.` : `${subj} ${SITUATIONS[0].en}.`);
    segs.push(`${style.en}.`);
    segs.push(`${frameI.en}, ${lightI.en}, ${moodI.en} atmosphere, ${motionI.en}.`);
    const suffix = modSuffix(mods, imageRole, modelAnim, audioRole);
    if (suffix.length) segs.push(suffix.map((m) => m[0].toUpperCase() + m.slice(1)).join("; ") + ".");
    segs.push(`${dur} seconds, ${fps}fps, ${aspect} aspect ratio, highly detailed, professional animation quality, consistent character design.`);
    const en = segs.join(" ");

    const faSegs: string[] = [];
    if (idea.trim()) faSegs.push(`ایدهٔ شما: ${idea.trim()}`);
    if (isCustom) faSegs.push("سوژهٔ سفارشی شما (به انگلیسی بهتر جواب می‌دهد)");
    else faSegs.push(`${SUBJECTS[0].fa}، ${SITUATIONS[0].fa}`);
    faSegs.push(`سبک: ${style.fa} | نما: ${frameI.fa} | نور: ${lightI.fa} | حال‌وهوا: ${moodI.fa} | حرکت: ${motionI.fa}`);
    if (mods.length)
      faSegs.push(`ورودی‌های فعال: ${MODS.filter((m) => mods.includes(m.id)).map((m) => MOD_FA[m.id]).join(" + ")}`);
    faSegs.push(`${faNum(dur)} ثانیه، ${faNum(Number(fps))} فریم بر ثانیه، نسبت ${aspect}، کیفیت انیمیشن حرفه‌ای`);

    const params = [`${faNum(dur)} ثانیه`, `${faNum(Number(fps))}fps`, `نسبت ${aspect}`];
    if (!mods.includes("text")) params.push("بدون ورودی متنی");
    const t = tool !== "-1" ? ALL_TOOLS[Number(tool)] : null;
    setOut({ en, fa: faSegs.join(" — "), neg: NEG_DEFAULT, params, tool: t ? t.n : "عمومی" });
  };

  const persist = (list: SavedPrompt[]) => {
    setSaved(list);
    localStorage.setItem("ap_saved", JSON.stringify(list.slice(0, 20)));
  };

  const selectCls = "w-full bg-card";
  const files: { id: ModId; accept: string; name: string | null; set: (v: string | null) => void }[] = [
    { id: "image", accept: "image/*", name: imgName, set: setImgName },
    { id: "model", accept: ".glb,.gltf,.fbx,.obj", name: modelName, set: setModelName },
    { id: "audio", accept: "audio/*", name: audioName, set: setAudioName },
  ];

  return (
    <section id="studio" className="border-y border-border/60 bg-card/25 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          kicker="MULTIMODAL PROMPT STUDIO"
          title="استودیو ساخت پرامپت چندوجهی"
          desc="ورودی‌های فعال را انتخاب کنید — متن، تصویر، مدل سه‌بعدی و صدا — و پرامپت نهایی را برای ابزار مقصد بسازید. این استودیو کاملاً مرورگری است: فایل‌ها جایی آپلود نمی‌شوند؛ فقط الگوی حرفه‌ای پرامپت برای هر نوع ورودی تولید می‌شود."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-border/70 bg-card/70 backdrop-blur">
            <CardContent className="space-y-5 p-6">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold">۱) ورودی‌های فعال (هر چند کدام را می‌خواهید)</label>
                <div className="grid grid-cols-4 gap-2">
                  {MODS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => toggleMod(m.id)}
                      className={`rounded-xl border px-2 py-2.5 text-xs font-semibold transition ${
                        mods.includes(m.id)
                          ? "border-primary bg-primary/20 text-foreground shadow shadow-primary/20"
                          : "border-border/70 bg-card text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold">ایده صحنه (فارسی یا انگلیسی)</label>
                <Textarea
                  rows={3}
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  placeholder="مثلاً: پسری با ردای سرخ در شب بارانی از دست نگهبان‌های بازار فرار می‌کند..."
                  className="bg-card"
                />
              </div>

              {files.map((f) =>
                mods.includes(f.id) ? (
                  <div key={f.id} className="space-y-2 rounded-2xl border border-border/70 bg-secondary/25 p-4">
                    {f.id === "image" && (
                      <>
                        <label className="text-sm font-semibold">فایل تصویر (فریم اول یا مرجع)</label>
                        <div className="flex items-center gap-2">
                          <Button render={<label className="cursor-pointer gap-2" />} nativeButton={false} variant="secondary" size="sm">
                              <FileUp className="size-4" />
                              انتخاب فایل
                              <input
                                type="file"
                                accept={f.accept}
                                className="hidden"
                                onChange={(e) => f.set(e.target.files?.[0]?.name ?? null)}
                              />
                          </Button>
                          {f.name && <span className="truncate text-xs text-muted-foreground">📎 {f.name}</span>}
                        </div>
                        <FaSelect value={imageRole} onValueChange={(v) => setImageRole(v ?? "first")} className={selectCls} options={{ first: "فریم اول ویدیو (حرکت از این تصویر شروع شود)", style: "مرجع سبک (فقط حس بصری گرفته شود)", char: "مرجع کاراکتر (طراحی شخصیت ثابت بماند)" }} />
                      </>
                    )}
                    {f.id === "model" && (
                      <>
                        <label className="text-sm font-semibold">فایل مدل سه‌بعدی (GLB / GLTF / FBX / OBJ)</label>
                        <div className="flex items-center gap-2">
                          <Button render={<label className="cursor-pointer gap-2" />} nativeButton={false} variant="secondary" size="sm">
                              <FileUp className="size-4" />
                              انتخاب فایل
                              <input
                                type="file"
                                accept={f.accept}
                                className="hidden"
                                onChange={(e) => f.set(e.target.files?.[0]?.name ?? null)}
                              />
                          </Button>
                          {f.name && <span className="truncate text-xs text-muted-foreground">📎 {f.name}</span>}
                        </div>
                        <FaSelect value={modelAnim} onValueChange={(v) => setModelAnim(v ?? "idle")} className={selectCls} options={{ idle: "ای‌دل (حرکت تنفس و مکث)", walk: "راه‌رفتن", run: "دویدن", jump: "پرش", attack: "حمله اکشن", dance: "رقص" }} />
                      </>
                    )}
                    {f.id === "audio" && (
                      <>
                        <label className="text-sm font-semibold">فایل صدا (دیالوگ / موسیقی / افکت)</label>
                        <div className="flex items-center gap-2">
                          <Button render={<label className="cursor-pointer gap-2" />} nativeButton={false} variant="secondary" size="sm">
                              <FileUp className="size-4" />
                              انتخاب فایل
                              <input
                                type="file"
                                accept={f.accept}
                                className="hidden"
                                onChange={(e) => f.set(e.target.files?.[0]?.name ?? null)}
                              />
                          </Button>
                          {f.name && <span className="truncate text-xs text-muted-foreground">📎 {f.name}</span>}
                        </div>
                        <FaSelect value={audioRole} onValueChange={(v) => setAudioRole(v ?? "dialogue")} className={selectCls} options={{ dialogue: "دیالوگ — لیپ‌سینک دقیق دهان و صدا", music: "موسیقی — سینک کات‌ها با ریتم", ambience: "افکت محیط — ریتم صحنه با صدا هماهنگ شود" }} />
                      </>
                    )}
                  </div>
                ) : null
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">۲) سوژه اصلی (اختیاری)</label>
                  <Input
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="مثلاً: a young samurai with a glowing katana"
                    className="num-ltr bg-card"
                    dir="ltr"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">ابزار مقصد</label>
                  <FaSelect value={tool} onValueChange={(v) => setTool(v ?? "-1")} className={selectCls} options={{ "-1": "عمومی (هر ابزار)", ...Object.fromEntries(ALL_TOOLS.map((t, i) => [String(i), t.n])) }} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">سبک</label>
                  <FaSelect value={String(styleIdx)} onValueChange={(v) => setStyleIdx(Number(v ?? 0))} className={selectCls} options={Object.fromEntries(STYLES.map((s, i) => [String(i), s.fa]))} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">فریم / نما</label>
                  <FaSelect value={frame} onValueChange={(v) => setFrame(v ?? "0")} className={selectCls} options={Object.fromEntries(FRAMES.map((s, i) => [String(i), s.fa]))} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">نورپردازی</label>
                  <FaSelect value={light} onValueChange={(v) => setLight(v ?? "0")} className={selectCls} options={Object.fromEntries(LIGHTS.map((s, i) => [String(i), s.fa]))} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">حال‌وهوا</label>
                  <FaSelect value={mood} onValueChange={(v) => setMood(v ?? "0")} className={selectCls} options={Object.fromEntries(MOODS.map((s, i) => [String(i), s.fa]))} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">حرکت و ریتم</label>
                  <FaSelect value={motion} onValueChange={(v) => setMotion(v ?? "0")} className={selectCls} options={Object.fromEntries(MOTIONS.map((s, i) => [String(i), s.fa]))} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">فریم‌ریت</label>
                  <FaSelect value={fps} onValueChange={(v) => setFps(v ?? "24")} className={selectCls} options={{ "24": "24 (سینمایی)", "30": "30", "60": "60 (روان‌تر)" }} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">نسبت تصویر</label>
                  <FaSelect value={aspect} onValueChange={(v) => setAspect(v ?? "16:9")} className={selectCls} options={{ "16:9": "16:9 سینمایی", "9:16": "9:16 عمودی", "1:1": "1:1 مربع", "21:9": "21:9 اولتراواید" }} />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold">
                  مدت (ثانیه): <span className="num-ltr text-primary">{faNum(dur)}</span>
                </label>
                <Slider
                  value={[dur]}
                  min={2}
                  max={10}
                  step={1}
                  onValueChange={(v) => setDur(Array.isArray(v) ? v[0] : Number(v))}
                  className="max-w-full [&_[data-slot=slider-thumb]]:size-5"
                />
              </div>

              <Button size="lg" className="w-full gap-2 text-base" onClick={generate}>
                <Zap className="size-5" />
                ساخت پرامپت نهایی
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-5">
            {out && (
              <Card className="border-primary/50 bg-card/80 backdrop-blur">
                <CardContent className="space-y-4 p-6">
                  <div className="kicker">FINAL PROMPT</div>
                  <h3 className="font-bold">پرامپت آمادهٔ تحویل به ابزار</h3>
                  <div className="prompt-box">{out.en}</div>
                  <div className="prompt-fa">{out.fa}</div>
                  <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4">
                    <div className="mb-2 text-sm font-bold text-red-300">🚫 پرامپت منفی</div>
                    <div className="prompt-box text-red-100">{out.neg}</div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {out.params.map((p, i) => (
                      <Badge key={i} variant="secondary">
                        {p}
                      </Badge>
                    ))}
                  </div>
                  <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-[13px] leading-6 text-amber-300">
                    {tool !== "-1"
                      ? `نکته برای ${ALL_TOOLS[Number(tool)].n}: ${ALL_TOOLS[Number(tool)].tip}`
                      : "نکتهٔ عمومی: ساختار سوژه ← اکشن ← سبک ← نما ← نور ← مود را رعایت کنید و پرامپت منفی را همیشه ضمیمه کنید."}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      onClick={() => {
                        copyToClipboard(out.en);
                        toast.success("پرامپت کپی شد");
                      }}
                    >
                      <Copy className="size-4" />
                      کپی پرامپت
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        copyToClipboard(out.neg);
                        toast.success("پرامپت منفی کپی شد");
                      }}
                    >
                      کپی منفی
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => {
                        persist([out, ...saved]);
                        toast.success("ذخیره شد");
                      }}
                    >
                      <Save className="size-4" />
                      ذخیره
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
            {saved.length > 0 && (
              <Card className="border-border/70 bg-card/70 backdrop-blur">
                <CardContent className="space-y-3 p-6">
                  <div className="flex items-center justify-between">
                    <b className="text-sm">💾 پرامپت‌های ذخیره‌شده</b>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        persist([]);
                        toast.success("پاک شد");
                      }}
                    >
                      <Trash2 className="size-4" />
                      پاک‌کردن همه
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {saved.map((s, i) => (
                      <div key={i} className="rounded-xl border border-border/70 bg-secondary/25 p-3">
                        <div className="flex items-center justify-between">
                          <b className="text-xs text-primary">{s.tool}</b>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-7"
                            onClick={() => {
                              const l = [...saved];
                              l.splice(i, 1);
                              persist(l);
                            }}
                            aria-label="حذف"
                          >
                            <Trash2 className="size-3.5" />
                          </Button>
                        </div>
                        <div className="prompt-box mt-2 text-[12px]">{s.en}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
