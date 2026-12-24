import { sans } from "@/fonts/sans";
import { siteSerif as serif } from "@/lib/site-fonts";
import "../globals.css";

// VaraaAi Estate (estate.varaaai.com): real-estate inventory and launch
// portal. Outside [locale] like /life, with its own look; the language comes
// from ?locale= (Vietnamese by default).
export default function EstateLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${sans.variable} ${serif.variable}`}>
      <body className="bg-[#f7f4ee] font-sans text-ink-900 antialiased">{children}</body>
    </html>
  );
}
