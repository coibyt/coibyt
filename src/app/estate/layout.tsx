import { Be_Vietnam_Pro } from "next/font/google";
import { siteSerif as serif } from "@/lib/site-fonts";
import "../globals.css";

const sans = Be_Vietnam_Pro({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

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
