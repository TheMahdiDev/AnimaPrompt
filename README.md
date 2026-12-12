# 🎬 انیمی‌پرامپت — AnimaPrompt Academy

پلتفرم آموزش و تولید پرامپت برای انیمیشن، کارتون و انیمهٔ سه‌بعدی — ساخته‌شده با **Next.js 16 + shadcn/ui + Tailwind CSS v4**.

**ساخته شده توسط مهدی ولایتی**
- تلگرام: [t.me/TheMahdiDev](https://t.me/TheMahdiDev)
- وب‌سایت: [TheMahdiDev.vercel.app](https://TheMahdiDev.vercel.app)
- گیت‌هاب: [github.com/TheMahdiDev](https://github.com/TheMahdiDev)

**لینک‌های پروژه:**
- [AnimaPrompt.vercel.app](https://AnimaPrompt.vercel.app)
- [github.com/TheMahdiDev/AnimaPrompt](https://github.com/TheMahdiDev/AnimaPrompt)

---

## ✨ امکانات

| بخش | توضیح |
| --- | --- |
| 🎓 **۱۰ مسیر آموزشی** | از مبانی تا سبک‌های کوانتوم‌مکانیکی — ۱۰۰ فصل تخصصی |
| 📚 **۱٬۰۰۰ درس** | هر فصل ۱۰ درس با پوشش کامل، پرامپت انگلیسی آماده و نکتهٔ طلایی |
| 🎲 **موتور ۱٬۰۰۰٬۰۰۰ پرامپت** | ۱۰ سوژه × ۲۰ موقعیت × ۲۵ سبک × ۲۰ نما × ۱۰ نور = یک میلیون پرامپت یکتا با فیلتر و شمارهٔ ID |
| 🛠 **استودیو چندوجهی** | ترکیب ورودی متن + تصویر + مدل سه‌بعدی + صدا، خروجی فارسی/انگلیسی، پارامترهای طول/فریم‌ریت/نسبت، Negative Prompt، ذخیره و حذف پرامپت‌ها |
| 🎨 **۲۵ سبک حرفه‌ای** | گالری سبک‌های سه‌بعدی، انیمه و کارتون با اعمال مستقیم روی استودیو |
| 🔧 **جعبه‌ابزار صنعت** | ابزارهای واقعی (Runway، Pika، Luma، Kling، Hailuo، Sora و…) دسته‌بندی‌شده با نکات پرامپت‌نویسی اختصاصی هر ابزار |
| ❓ **پرسش‌های پرتکرار** | ۸ پرسش کلیدی دربارهٔ حقوقی، ابزارها و مسیر یادگیری |

## 🚀 اجرا

```bash
npm install
npm run dev      # http://localhost:3000
```

بیلد تولیدی:

```bash
npm run build
npm start
```

## 🧱 پشتهٔ فناوری

- **Next.js 16** (App Router, Turbopack, Cache Components) — کل صفحه کاملاً استاتیک رندر می‌شود
- **shadcn/ui** (نسخهٔ Base-UI) — Button, Card, Badge, Select, Dialog, Accordion, Slider, Tabs, ScrollArea, Sonner, Separator, Tooltip
- **Tailwind CSS v4** با تم تاریک سینمایی (oklch) و RTL کامل
- **Vazirmatn** — فونت فارسی به‌صورت local-font (بدون درخواست شبکه)
- **lucide-react** — آیکون‌ها

## 📁 ساختار

```
src/
├── app/
│   ├── layout.tsx          # RTL + فونت + Toaster + متادیتا
│   ├── page.tsx            # صفحهٔ اصلی
│   └── globals.css         # تم سینمایی + کلاس‌های کمکی
├── components/anima/
│   ├── site-header.tsx     # نوار ناوبری چسبان
│   ├── hero.tsx            # هیرو + آمار
│   ├── tracks-lessons.tsx  # ۱۰ مسیر + مرورگر ۱٬۰۰۰ درس
│   ├── library-section.tsx # موتور ۱٬۰۰۰٬۰۰۰ پرامپت
│   ├── studio-section.tsx  # استودیو چندوجهی
│   ├── styles-section.tsx  # گالری ۲۵ سبک
│   ├── tools-section.tsx   # جعبه‌ابزار
│   ├── faq-section.tsx     # پرسش‌ها
│   ├── site-footer.tsx     # اعتبار + لینک‌ها
│   └── fa-select.tsx       # سلکت با برچسب فارسی
└── lib/
    ├── data.ts             # کل ماتریس محتوا (درس‌ها، سبک‌ها، ابزارها…)
    └── engine.ts           # دیکودر قطعی پرامپت + فیلتر + صفحه‌بندی
```

## 🧠 موتور پرامپت

هر شماره از ۰ تا ۹۹۹٬۹۹۹ به‌صورت قطعی (deterministic) به یک پرامپت یکتا نگاشت می‌شود:

```
i → سوژه + موقعیت + سبک + نما + نور + مود + حرکت + fps
AP-0000001 … AP-1000000
```

فیلترها (سوژه، موقعیت، سبک، نما، نور) روی فضای یک‌میلیونی اعمال می‌شوند و نتایج صفحه‌بندی می‌شوند.
