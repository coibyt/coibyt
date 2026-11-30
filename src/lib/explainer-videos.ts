import { videoUrl } from "@/lib/media";

/** The short explainer videos on /loyalty-lite and /business (src/components/explainer-video.tsx).
 *
 * The .mp4 files are not in git: they are uploaded to /media (scripts/upload-media.sh, src/lib/media.ts) under
 * the same path they have in public/ ("/explainer/x.mp4"). Posters (.jpg) and captions (.vtt) are in
 * public/explainer/. A page without a video in its language shows the English one; a page with no video at
 * all shows nothing. */

export type ExplainerPage = "loyalty-lite" | "business";

export interface ExplainerVideo {
  /** Name sent with the play / finished events. */
  name: string;
  src: string;
  /** Landscape picture for the card on the page. */
  poster: string;
  captions: string | null;
  lang: string;
  /** Portrait (9:16) videos open as a tall player. */
  vertical: boolean;
  eyebrow: string;
  title: string;
  sub: string;
  /** Short label for the small "watch" button. */
  watch: string;
  play: string;
  close: string;
  replay: string;
  /** Button shown when the video has finished. */
  cta: string;
}

type Lang = "vi" | "en" | "fi";

/** The files of each video, per language. */
const FILES: Record<ExplainerPage, Partial<Record<Lang, { file: string; seconds: number; vertical: boolean; poster: string; captions: boolean }>>> = {
  "loyalty-lite": {
    vi: { file: "loyalty-lite-vi", seconds: 44, vertical: true, poster: "loyalty-lite", captions: true },
    en: { file: "loyalty-lite-en", seconds: 44, vertical: true, poster: "loyalty-lite-en", captions: true },
    fi: { file: "loyalty-lite-fi", seconds: 53, vertical: true, poster: "loyalty-lite-fi", captions: true },
  },
  business: {
    vi: { file: "business-vi", seconds: 54, vertical: true, poster: "business", captions: true },
    en: { file: "business-en", seconds: 52, vertical: true, poster: "business-en", captions: true },
    fi: { file: "business-fi", seconds: 64, vertical: true, poster: "business-fi", captions: true },
  },
};

const TEXT: Record<ExplainerPage, Record<Lang, { eyebrow: (s: number) => string; title: string; sub: string; watch: (s: number) => string; cta: string }>> = {
  "loyalty-lite": {
    vi: {
      eyebrow: (s) => `Video ${s} giây`,
      title: "Xem thẻ tích điểm hoạt động thế nào",
      sub: "Tạo thẻ, cấp cho khách, quét mã QR và đóng dấu.",
      watch: (s) => `Xem video ${s} giây`,
      cta: "Tạo thẻ miễn phí",
    },
    en: {
      eyebrow: (s) => `${s}-second video`,
      title: "See how the loyalty cards work",
      sub: "Create the card, give it to customers, scan the QR and stamp.",
      watch: (s) => `Watch the ${s}-second video`,
      cta: "Create free cards",
    },
    fi: {
      eyebrow: (s) => `${s} sekunnin video`,
      title: "Katso, miten kanta-asiakaskortit toimivat",
      sub: "Luo kortti, anna se asiakkaalle, skannaa QR-koodi ja leimaa.",
      watch: (s) => `Katso ${s} sekunnin video`,
      cta: "Luo ilmaiset kortit",
    },
  },
  business: {
    vi: {
      eyebrow: (s) => `Video ${s} giây`,
      title: "Xem VaraaAi làm gì cho salon của bạn",
      sub: "Đặt lịch 24/7, nhắc lịch tự động, thẻ tích điểm, đánh giá Google — đăng ký chỉ 5 phút.",
      watch: (s) => `Xem video ${s} giây`,
      cta: "Đăng ký salon miễn phí",
    },
    en: {
      eyebrow: (s) => `${s}-second video`,
      title: "See what VaraaAi does for your salon",
      sub: "24/7 booking, automatic reminders, loyalty cards, Google reviews — sign-up takes 5 minutes.",
      watch: (s) => `Watch the ${s}-second video`,
      cta: "Register your salon free",
    },
    fi: {
      eyebrow: (s) => `${s} sekunnin video`,
      title: "Katso, mitä VaraaAi tekee salongillesi",
      sub: "Ajanvaraus 24/7, automaattiset muistutukset, kanta-asiakaskortit, Google-arvostelut — rekisteröityminen vie 5 minuuttia.",
      watch: (s) => `Katso ${s} sekunnin video`,
      cta: "Rekisteröi salonki ilmaiseksi",
    },
  },
};

const COMMON: Record<Lang, { play: string; close: string; replay: string }> = {
  vi: { play: "Phát video", close: "Đóng video", replay: "Xem lại" },
  en: { play: "Play video", close: "Close video", replay: "Watch again" },
  fi: { play: "Toista video", close: "Sulje video", replay: "Katso uudelleen" },
};

/** The explainer video of a page in this language, or null when there is none yet. */
export function explainerVideo(page: ExplainerPage, locale: string): ExplainerVideo | null {
  const files = FILES[page];
  const own = locale === "vi" || locale === "en" || locale === "fi" ? locale : "en";
  // The video's own language decides the texts around it, so they always match what is heard.
  const lang: Lang | null = files[own] ? own : files.en ? "en" : null;
  if (!lang) return null;
  const f = files[lang]!;
  const t = TEXT[page][lang];
  return {
    name: `${page}-${lang}`,
    src: videoUrl(`/explainer/${f.file}.mp4`),
    poster: `/explainer/${f.poster}.jpg`,
    captions: f.captions ? `/explainer/${f.file}.vtt` : null,
    lang,
    vertical: f.vertical,
    eyebrow: t.eyebrow(f.seconds),
    title: t.title,
    sub: t.sub,
    watch: t.watch(f.seconds),
    cta: t.cta,
    ...COMMON[lang],
  };
}
