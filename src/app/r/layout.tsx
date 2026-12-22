import { Be_Vietnam_Pro } from "next/font/google";
import { siteSerif as serif } from "@/lib/site-fonts";
import "../globals.css";
import "../moja.css";

const sans = Be_Vietnam_Pro({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

// The invite page a client's short link opens (/r/<key>): the salon's own look, like /site,
// without the platform chrome.
export default function InviteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${sans.variable} ${serif.variable}`}>
      <body className="bg-white font-sans text-ink-900">{children}</body>
    </html>
  );
}
