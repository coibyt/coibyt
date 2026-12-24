import { sans } from "@/fonts/sans-700";
import { siteSerif as serif } from "@/lib/site-fonts";
import "../globals.css";

// A points gift card (/g/<code>), opened from its QR code: the salon's card, without the
// platform chrome.
export default function GiftCardLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${sans.variable} ${serif.variable}`}>
      <body className="bg-white font-sans text-ink-900">{children}</body>
    </html>
  );
}
