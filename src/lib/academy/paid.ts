/** Paid Academy courses (owner, 2026-12-16): the first ~70% of each course is
 * free, the rest is bought once and kept. Saved as the platform setting
 * "paidAcademy"; while it is off every lesson stays open and free. No database
 * code here, so the admin form and the pages can share it. */

export interface PaidCourse {
  id: string;
  /** Lessons open to everyone, counted from the first. */
  free: number;
  /** Price in euro cents, VAT included. */
  cents: number;
}

export interface PaidConfig {
  /** Lessons after the free ones are locked. */
  on: boolean;
  /** Courses can be bought by card. Off = only codes and gifts open them. */
  sell: boolean;
  courses: PaidCourse[];
  /** All the courses together. */
  bundleCents: number;
  /** The seven Salon Owner's Notebook courses together. */
  notebookCents: number;
  /** Secret part of the address of the locked videos, once they have been moved there. */
  videoKey: string | null;
  /** Lessons whose videos have been moved there (scripts/paid-videos.ts). */
  moved: string[];
  /** When the people who were already learning got everything for free. */
  learnersAt: string | null;
}

export const DEFAULT_PAID: PaidConfig = {
  on: false,
  sell: false,
  courses: [
    { id: "p-nail", free: 12, cents: 1900 },
    { id: "p-lash", free: 12, cents: 1900 },
    { id: "p-hair", free: 12, cents: 1900 },
    { id: "p-spa", free: 8, cents: 1500 },
    ...[1, 2, 3, 4, 5, 6, 7].map((n) => ({ id: `o-so-tay-${n}`, free: 7, cents: 500 })),
  ],
  bundleCents: 4900,
  notebookCents: 1500,
  videoKey: null,
  moved: [],
  learnersAt: null,
};

export const ALL = "all";
export const PAID_IDS = DEFAULT_PAID.courses.map((c) => c.id);
/** The seven notebook courses as one thing to buy or give. Until 2026-12-16 they were one course with this id, so older grants and codes keep working. */
export const NOTEBOOK = "o-so-tay";
export const inNotebook = (courseId: string) => courseId.startsWith(`${NOTEBOOK}-`);
/** What can be bought, given or chosen with a code, apart from everything at once. */
export const OFFER_IDS = [...PAID_IDS, NOTEBOOK];
/** Does having `owned` open `courseId`? */
export const covers = (owned: string, courseId: string) => owned === ALL || owned === courseId || (owned === NOTEBOOK && inNotebook(courseId));

/** May a discount code made for `codeCourse` be used on `courseId`? "any" = any course but not everything at once; "all" = that too. */
export const codeFits = (codeCourse: string, courseId: string) => (codeCourse === "any" ? courseId !== ALL : covers(codeCourse, courseId));

const int = (v: unknown, fallback: number, min: number, max: number) => {
  const n = Math.round(Number(v));
  return v != null && v !== "" && Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};

export function cleanPaid(raw: unknown): PaidConfig {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<PaidConfig>;
  const given = Array.isArray(r.courses) ? r.courses : [];
  return {
    on: r.on === true,
    sell: r.sell === true,
    courses: DEFAULT_PAID.courses.map((d) => {
      const g = given.find((c) => c?.id === d.id);
      return { id: d.id, free: int(g?.free, d.free, 1, 500), cents: int(g?.cents, d.cents, 100, 100_000) };
    }),
    bundleCents: int(r.bundleCents, DEFAULT_PAID.bundleCents, 100, 100_000),
    notebookCents: int(r.notebookCents, DEFAULT_PAID.notebookCents, 100, 100_000),
    videoKey: typeof r.videoKey === "string" && /^[a-z0-9]{16,64}$/.test(r.videoKey) ? r.videoKey : null,
    moved: Array.isArray(r.moved) ? r.moved.filter((m): m is string => typeof m === "string" && /^[a-z0-9-]{1,120}$/.test(m)).slice(0, 500) : [],
    learnersAt: typeof r.learnersAt === "string" ? r.learnersAt : null,
  };
}

export const euros = (cents: number, locale: string) => `${(cents / 100).toLocaleString(locale === "en" ? "en-GB" : "fi-FI", { minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 })} €`;

/** Price after a discount code, never under 50 cents (the least a card payment can be). */
export const discounted = (cents: number, percent: number) => Math.max(50, Math.round((cents * (100 - percent)) / 100));

// ── The course texts were written while everything was free ──
// Once courses are sold, these turn "free" into what is true then: the first part is free.
const RULES: [RegExp, string][] = [
  [/không cần tạo tài khoản và hoàn toàn miễn phí/g, "phần đầu học thử miễn phí, không cần tài khoản"],
  [/Khóa học miễn phí, không cần tạo tài khoản/g, "Phần đầu học thử miễn phí, không cần tạo tài khoản"],
  [/, miễn phí, không cần (đăng ký|tạo tài khoản)/g, ", phần đầu học thử miễn phí, không cần $1"],
  [/(^|[.!?] )Miễn phí, không cần (đăng ký|đăng nhập)/g, "$1Phần đầu miễn phí, không cần $2"],
  [/Học miễn phí trên điện thoại/g, "Phần đầu học miễn phí trên điện thoại"],
  [/Khóa học video miễn phí/g, "Khóa học video"],
  [/bài giảng video miễn phí/g, "bài giảng video"],
  [/học được thật mà không tốn tiền/g, "học được thật"],
  [/ở đâu miễn phí mà vẫn bài bản/g, "ở đâu cho bài bản"],
  [/(online|nghề tóc) miễn phí/g, "$1"],
  [/It is free and needs no sign-up\./g, "The first lessons are free and need no sign-up."],
  [/It is free, works on your phone and needs no account\./g, "The first lessons are free and need no account, and it all works on your phone."],
  [/It is free, needs no account and works on your phone/g, "The first lessons are free and need no account, and it all works on your phone"],
  [/^Free, no sign-in needed/g, "First part free, no sign-in needed"],
  [/Learn free on your phone/g, "The first part is free on your phone"],
  [/, at no cost\?/g, "?"],
  [/ for free\b/gi, ""],
  [/^Free (online|video) (\w)/gi, "$1 $2"],
  [/the free video library/g, "the video library"],
  [/Kurssi on ilmainen eikä vaadi rekisteröitymistä\./g, "Ensimmäiset oppitunnit ovat ilmaisia eivätkä vaadi rekisteröitymistä."],
  [/Kurssi on ilmainen, (?:toimii puhelimella eikä vaadi tiliä|ei vaadi tiliä ja toimii puhelimella)/g, "Ensimmäiset oppitunnit ovat ilmaisia eivätkä vaadi tiliä, ja kurssi toimii puhelimella"],
  [/^Ilmainen, ei kirjautumista/g, "Alkuosa ilmainen, ei kirjautumista"],
  [/Opi ilmaiseksi puhelimella/g, "Alkuosan opit ilmaiseksi puhelimella"],
  [/verkossa kunnolla ja maksutta/g, "verkossa kunnolla"],
  [/ ilmaiseksi ja perusteellisesti/g, " perusteellisesti"],
  [/verkossa ilmaiseksi/g, "verkossa"],
  [/^Ilmaiset (\w)/g, "$1"],
  [/^Ilmainen (\w)/g, "$1"],
  [/^Maksuttomia (\w)/g, "$1"],
  [/ maksuton videokirjasto/g, " videokirjasto"],
  [/ — (?:miễn phí|free|ilmaiseksi) \|/g, " |"],
  [/Miễn phí, học ngay trên điện thoại/g, "Phần đầu miễn phí, học ngay trên điện thoại"],
  [/Free, on your phone\./g, "The first part is free, on your phone."],
  [/Ilmainen, puhelimella\./g, "Alkuosa ilmainen, puhelimella."],
  [/bài viết miễn phí về/g, "bài viết về"],
  [/^A free library/g, "A library"],
  [/^Maksuton (\w)/g, "$1"],
  [/ · (?:Miễn phí|Free|Ilmainen)$/g, ""],
  [/(học tập|tiến độ học|progress|edistymisesi)\. (?:Miễn phí|Free|Maksutta)\.$/g, "$1."],
];

/** One text, or everything in an object, with the "free" claims corrected. */
export function paidText<T>(value: T): T {
  if (typeof value === "string") {
    const out = RULES.reduce((t, [re, to]) => t.replace(re, to), value as string);
    return (out !== value && /^[a-zäö]/.test(out) && /^[A-ZÄÖ]/.test(value) ? out[0].toUpperCase() + out.slice(1) : out) as T;
  }
  if (Array.isArray(value)) return value.map((v) => paidText(v)) as T;
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, paidText(v)])) as T;
  return value;
}
