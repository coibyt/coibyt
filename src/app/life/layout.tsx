import { sans } from "@/fonts/sans-700";
import { siteSerif as serif } from "@/lib/site-fonts";
import "../globals.css";

// VaraaAi Life (life.varaaai.com, see docs/LIFE-PLAN.md). Outside [locale] on
// purpose, like /site: its own look and no platform navbar. The middleware
// rewrites the life host to these pages; the locale comes from ?locale=.
export default function LifeLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${sans.variable} ${serif.variable}`}>
      <body className="bg-[#faf8f5] font-sans text-ink-900 antialiased">{children}</body>
    </html>
  );
}
