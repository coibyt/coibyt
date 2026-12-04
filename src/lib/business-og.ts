/** Link preview and Google text of the salon owner pages: /business, /business/apply
 * and /business/dashboard (which sends a visitor who isn't signed in to /business/apply).
 * The banner is drawn by scripts/og/build-academy-og.mjs (business). Other interface
 * languages keep the landing page's own words and the general VaraaAi banner. */
import type { Metadata } from "next";
import { businessLandingStrings } from "@/lib/business-landing/strings";
import { ogImage } from "@/lib/og-image";
import { alternatesFor } from "@/lib/seo";

const COPY: Record<string, { title: string; description: string }> = {
  vi: {
    title: "Phần mềm quản lý salon miễn phí, nhận lịch 24/7 | VaraaAi",
    description: "Cho tiệm nail, tóc, mi, spa: khách tự đặt lịch online, nhắc lịch tự động, thẻ tích điểm, báo cáo doanh thu. Không phí ẩn, đăng ký trong 5 phút.",
  },
  en: {
    title: "Free Salon Software with 24/7 Online Booking | VaraaAi",
    description: "For nail, hair, lash and spa salons: online booking, automatic reminders, loyalty cards and income reports. No hidden fees, ready in 5 minutes.",
  },
  fi: {
    title: "Ilmainen ajanvarausjärjestelmä salongille | VaraaAi",
    description: "Kynsi-, hius-, ripsi- ja kauneushoitoloille: nettiajanvaraus 24/7, automaattiset muistutukset, kanta-asiakaskortit ja raportit. Valmis 5 minuutissa.",
  },
};

export function businessMetadata(locale: string): Metadata {
  const own = COPY[locale];
  const { hero } = businessLandingStrings(locale);
  const title = own?.title ?? `${hero.title} ${hero.titleAccent} — VaraaAi`;
  const description = own?.description ?? hero.subtitle;
  const image = own ? { url: `/og/academy-business-${locale}.jpg`, width: 1200, height: 630, alt: title } : ogImage(locale);
  return {
    title,
    description,
    // The sign-up form counts as part of /business on Google, not as a second page for the same search.
    alternates: alternatesFor("/business", locale),
    openGraph: { title, description, siteName: "VaraaAi", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
