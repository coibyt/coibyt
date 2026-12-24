import { sans } from "@/fonts/sans-700";
import { siteSerif as serif } from "@/lib/site-fonts";
import "../globals.css";
import "../moja.css";

// Deliberately outside [locale]: a salon's public site is its own branded
// page, not part of the VaraaAi platform chrome — same reasoning as /embed,
// which is why locale here comes from a `?locale=` param (see site-content.ts)
// instead of a URL segment, and there's no platform Navbar/Footer.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${sans.variable} ${serif.variable}`}>
      <body className="bg-white font-sans text-ink-900">{children}</body>
    </html>
  );
}
