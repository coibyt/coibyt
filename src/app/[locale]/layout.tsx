import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Be_Vietnam_Pro } from "next/font/google";
import { routing } from "@/i18n/routing";
import { isValidLocale } from "@/i18n/is-valid-locale";
import { SessionProvider } from "@/components/session-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { LocaleAutoDetect } from "@/components/locale-auto-detect";
import { PwaRegister } from "@/components/pwa-register";
import { InstallAppBanner } from "@/components/install-app-banner";
import { BookingAlarm } from "@/components/booking-alarm";
import { SiteVisitTracker } from "@/components/site-visit-tracker";
import "../globals.css";
import { ogImage } from "@/lib/og-image";
import { siteThemeFor } from "@/lib/platform-season";
import { SiteSeasonStrip } from "@/components/site-season-strip";
import { OwnerContactFloat } from "@/components/owner-contact";
import { WheelFloat } from "@/components/wheel/wheel-float";
import { publicWheel, wheelRunning } from "@/lib/wheel/config";
import { getWheel } from "@/lib/wheel/server";
import { CookieConsent } from "@/components/cookie-consent";
import { CONSENT_BOOT_SCRIPT } from "@/lib/consent";

const GOOGLE_TAG_ID = "GT-PL3VR4KX";
const META_PIXEL_ID = "7997185890363074";

const RTL_LOCALES = new Set(["ar", "he"]);

// Be Vietnam Pro is purpose-built for Vietnamese diacritics while still
// reading as a clean, modern geometric sans in English — the closest
// available match to timma.fi's "Sofia Pro" that also fully supports our
// primary-language content.
const sans = Be_Vietnam_Pro({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("meta");
  return {
    // Lets pages give share images as plain paths.
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://varaaai.com"),
    title: t("title"),
    description: t("description"),
    openGraph: { siteName: "VaraaAi", type: "website", images: [ogImage(locale)] },
    twitter: { card: "summary_large_image", images: [ogImage(locale).url] },
  };
}

export const viewport: Viewport = {
  themeColor: "#624f89",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// The navbar reads the session on every page (sign in/up vs. account menu),
// so no page under this layout has a meaningful "static" version shared by
// every visitor. Without this, Next's build-time prerendering can bake in
// whatever `auth()` resolved to at BUILD time (typically "signed out") as
// permanent static HTML — silently showing every real visitor a stale,
// wrong session state. Force per-request rendering everywhere instead.
export const dynamic = "force-dynamic";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const messages = await getMessages();
  // Admin › Giao diện mùa lễ: the holiday strip, for public pages and dashboards.
  const [seasonSite, seasonDashboard, wheel] = await Promise.all([siteThemeFor("site"), siteThemeFor("dashboard"), getWheel()]);
  const season = { site: seasonSite, dashboard: seasonDashboard };

  return (
    <html lang={locale} dir={RTL_LOCALES.has(locale) ? "rtl" : "ltr"} className={sans.variable}>
      <head>
        {/* Cookie consent first (Consent Mode v2): visitors in Europe start with
            ad and analytics storage denied until they choose in <CookieConsent>. */}
        <script dangerouslySetInnerHTML={{ __html: CONSENT_BOOT_SCRIPT }} />
        {/* Google tag (gtag.js) for Google Ads. Left out of the /embed pages on purpose —
            those render inside salons' own websites. */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `gtag('js', new Date());
gtag('config', '${GOOGLE_TAG_ID}');`,
          }}
        />
        {/* Meta Pixel for Facebook/Instagram Ads — same /embed exclusion
            reasoning as the Google tag above. It waits for consent too. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('consent', window.__varaaaiConsent && window.__varaaaiConsent.granted ? 'grant' : 'revoke');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <NextIntlClientProvider messages={messages}>
          <SessionProvider>
            <LocaleAutoDetect />
            <PwaRegister />
            <SiteVisitTracker />
            <Navbar />
            <SiteSeasonStrip locale={locale} site={season.site} dashboard={season.dashboard} />
            <main className="flex-1">{children}</main>
            <Footer />
            <OwnerContactFloat locale={locale} />
            <InstallAppBanner locale={locale} />
            <BookingAlarm locale={locale} global />
            {/* The lucky wheel, only while the admin has it switched on. */}
            {wheelRunning(wheel) && <WheelFloat wheel={publicWheel(wheel, false)} locale={locale} />}
            <CookieConsent locale={locale} />
          </SessionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
