import { sans } from "@/fonts/sans-700";
import { siteSerif as serif } from "@/lib/site-fonts";
import "../globals.css";
import "../moja.css";

// The invite page a client's short link opens (/r/<key>): the salon's own look, like /site,
// without the platform chrome.
export default function InviteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${sans.variable} ${serif.variable}`}>
      <body className="bg-white font-sans text-ink-900">{children}</body>
    </html>
  );
}
