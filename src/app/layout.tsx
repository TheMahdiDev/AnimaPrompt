import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const vazirmatn = localFont({
  src: [
    { path: "../fonts/Vazirmatn-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Vazirmatn-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/Vazirmatn-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../fonts/Vazirmatn-Bold.woff2", weight: "700", style: "normal" },
    { path: "../fonts/Vazirmatn-ExtraBold.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-vazir",
  display: "swap",
});

export const metadata: Metadata = {
  title: "انیمی‌پرامپت | AnimaPrompt — آکادمی پرامپت‌نویسی انیمیشن و انیمه",
  description:
    "۱٬۰۰۰ درس ساختاریافته، ۱٬۰۰۰٬۰۰۰ پرامپت آماده و استودیو چندوجهی برای پرامپت‌نویسی حرفه‌ای به ایجنت‌های هوش مصنوعی، برای ساخت انیمیشن، کارتون و انیمه در سبک‌های مختلف سه‌بعدی.",
};

export const viewport: Viewport = {
  themeColor: "#070b18",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} dark h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        {children}
        <Toaster position="bottom-center" richColors dir="rtl" />
      </body>
    </html>
  );
}
