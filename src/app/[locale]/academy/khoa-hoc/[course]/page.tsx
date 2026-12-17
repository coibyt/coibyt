import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Award, BookOpen, Check, ChevronDown, ChevronRight, Clock, Globe, GraduationCap, Infinity as InfinityIcon, Lock, PlayCircle, Smartphone, Users } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { coursePageData, coursePageSlugs } from "@/lib/academy";
import { getPaid, paidLabels } from "@/lib/academy/access";
import { NOTEBOOK, euros, inNotebook, paidText } from "@/lib/academy/paid";
import { paidStrings } from "@/lib/academy/paid-strings";
import { coursePageStrings } from "@/lib/academy/course-page-strings";
import { fmtDuration } from "@/lib/academy/progress";
import { pick } from "@/lib/academy/types";
import { courseReviews } from "@/lib/academy/community";
import { accountStrings } from "@/lib/academy/account-strings";
import { topicLink, type ShopTopic } from "@/lib/academy/shop";
import { longDuration, mostWatched, shopCourses } from "@/lib/academy/shop-server";
import { shopStrings } from "@/lib/academy/shop-strings";
import { CourseReviews, FollowCourseButton } from "@/components/academy/course-community";
import { AcademyBar } from "@/components/academy/shop/academy-bar";
import { ShopCard, Stars } from "@/components/academy/shop/course-card";
import { BuyBar, ReadMore } from "@/components/academy/shop/course-page-client";
import { SaveHeart } from "@/components/academy/shop/save-heart";
import { SITE, absoluteUrl, alternatesFor, faqJsonLd, jsonLd, localizedUrl, metaDescription } from "@/lib/seo";

type Params = Promise<{ locale: string; course: string }>;

/** Course pages are static; the learner ratings in them are refreshed every 10 minutes. */
export const revalidate = 600;

export function generateStaticParams() {
  return coursePageSlugs().map((course) => ({ course }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, course } = await params;
  const d = coursePageData(course, locale);
  if (!d) return {};
  const paid = !!(await paidLabels(locale))?.[d.course.id];
  const seo = paid ? paidText(d.seo) : d.seo;
  const title = pick(seo.metaTitle, locale);
  const description = metaDescription(pick(seo.metaDescription, locale), 160);
  const path = `/academy/khoa-hoc/${d.seo.slug}`;
  const og = { url: absoluteUrl(d.og)!, width: 1200, height: 630, alt: pick(seo.headline, locale) };
  return {
    title: { absolute: title },
    description,
    keywords: seo.keywords,
    alternates: alternatesFor(path, locale),
    openGraph: { title, description, url: localizedUrl(locale, path), siteName: "VaraaAi", type: "website", images: [og] },
    twitter: { card: "summary_large_image", title, description, images: [og.url] },
  };
}

const isoDuration = (seconds: number) => `PT${Math.floor(seconds / 3600)}H${Math.floor((seconds % 3600) / 60)}M`;

const LANG_NAMES: Record<string, string> = { vi: "Tiếng Việt", en: "English", fi: "Suomi" };
const CARD = "rounded-3xl bg-white p-5 ring-1 ring-ink-100 sm:p-7";
const H2 = "text-xl font-extrabold tracking-tight text-ink-900 sm:text-2xl";

/** A course page, laid out like a course shop (owner, 2026-12-17): dark heading, a card
 * with the video, price and buttons, what you will learn, introduction, contents with
 * the lessons that can be tried, related courses, reviews and questions. */
export default async function CoursePage({ params }: { params: Params }) {
  const { locale, course } = await params;
  const d = coursePageData(course, locale);
  if (!d) notFound();
  const s = coursePageStrings(locale);
  const as = accountStrings(locale);
  // Once courses are sold, the part after the free lessons is locked and the texts stop saying it is all free.
  const [labels, paidConfig, courses] = await Promise.all([paidLabels(locale), getPaid(), shopCourses(locale)]);
  const paid = labels?.[d.course.id] ?? null;
  const price = paid && paidConfig.sell ? paidConfig.courses.find((c) => c.id === d.course.id)!.cents / 100 : null;
  const ps = paidStrings(locale);
  const sh = shopStrings(locale);
  const me = courses.find((c) => c.id === d.course.id)!;
  const topicName: Record<ShopTopic, string> = { trade: sh.trade, owner: sh.owner, notebook: sh.notebook, customer: sh.customer };
  const related = [...courses.filter((c) => c.topic === me.topic), ...mostWatched(courses)].filter((c, i, all) => c.id !== me.id && all.indexOf(c) === i).slice(0, 3);
  const order = d.topics.flatMap((t) => t.lessons.map((l) => l.slug));
  const closed = (slug: string) => !!paid && order.indexOf(slug) >= paid.free;
  const seo = paid ? paidText(d.seo) : d.seo;
  const rated = await courseReviews(d.course.id);
  const { summary } = rated;
  const headline = pick(seo.headline, locale);
  const path = `/academy/khoa-hoc/${seo.slug}`;
  const total = d.lessons.length;
  const time = longDuration(d.seconds, locale);
  const faq = seo.faq.map((f) => [pick(f.q, locale), pick(f.a, locale)] as const);
  const langLabel = d.langs.map((l) => LANG_NAMES[l]).join(", ");

  // The recording this page plays: its own language when there is one, else English, else the original.
  const courseLang = d.langs.includes(locale) ? locale : locale !== "vi" && d.langs.includes("en") ? "en" : "vi";
  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: pick(seo.metaTitle, locale),
    description: pick(seo.metaDescription, locale),
    url: localizedUrl(locale, path),
    image: [absoluteUrl(d.image)],
    inLanguage: courseLang,
    isAccessibleForFree: !paid,
    educationalLevel: pick(seo.level, locale),
    keywords: seo.keywords.join(", "),
    provider: { "@type": "Organization", name: "VaraaAi Academy", url: SITE, sameAs: SITE },
    offers: [{ "@type": "Offer", category: paid ? "Partially Free" : "Free", price: price ?? 0, priceCurrency: "EUR", availability: "https://schema.org/InStock", url: localizedUrl(locale, path) }],
    hasCourseInstance: [
      {
        "@type": "CourseInstance",
        courseMode: "Online",
        courseWorkload: isoDuration(d.seconds),
        inLanguage: courseLang,
      },
    ],
    syllabusSections: d.topics.map((t) => ({ "@type": "Syllabus", name: t.title, description: t.lessons.map((l) => l.title).join(" · ") })),
    teaches: seo.outcomes.map((o) => pick(o, locale)),
    // Real learner ratings only, and only once there are some.
    ...(summary.count > 0
      ? {
          aggregateRating: { "@type": "AggregateRating", ratingValue: summary.average, ratingCount: summary.count, bestRating: 5, worstRating: 1 },
          review: rated.reviews.slice(0, 3).map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.name },
            datePublished: r.date,
            reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 },
            ...(r.comment ? { reviewBody: r.comment } : {}),
          })),
        }
      : {}),
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: s.academy, item: localizedUrl(locale, "/academy") },
      { "@type": "ListItem", position: 2, name: sh.all, item: localizedUrl(locale, "/academy/khoa-hoc") },
      { "@type": "ListItem", position: 3, name: d.title, item: localizedUrl(locale, path) },
    ],
  };
  const videoLd = d.intro && {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${s.introVideo}: ${headline}`,
    description: pick(seo.tagline, locale),
    thumbnailUrl: [absoluteUrl(d.intro.poster)],
    contentUrl: absoluteUrl(d.intro.src),
    uploadDate: `${d.intro.published}T08:00:00+02:00`,
    duration: `PT${Math.floor(d.intro.seconds / 60)}M${Math.round(d.intro.seconds % 60)}S`,
    inLanguage: "vi",
    publisher: { "@type": "Organization", name: "VaraaAi", url: SITE, logo: { "@type": "ImageObject", url: `${SITE}/icons/icon-512.png` } },
  };

  const facts: [typeof Clock, string, string][] = [
    [Clock, s.duration, time],
    [BookOpen, s.syllabus, s.syllabusValue(d.live, total)],
    [Globe, s.language, langLabel],
    [GraduationCap, s.level, pick(seo.level, locale)],
    [Smartphone, s.device, ""],
    [InfinityIcon, s.lifetime, ""],
    // A standalone course (Tositeo) is not part of a track certificate.
    ...(d.course.standalone ? [] : [[Award, s.certificate, ""] as [typeof Clock, string, string]]),
  ];

  const startHref = d.first ? `/academy/${d.first}` : "/academy";
  const buyHref = `/academy/khoa-hoc-cua-toi?khoa=${d.course.id}${price ? "#mua" : ""}`;
  // The set this course is part of, when that is the better buy.
  const set = !price ? null : inNotebook(d.course.id) ? { href: `/academy/khoa-hoc-cua-toi?khoa=${NOTEBOOK}#mua`, text: sh.inSet(euros(paidConfig.notebookCents, locale)) } : { href: "/academy/khoa-hoc-cua-toi#mua", text: sh.inAll(euros(paidConfig.bundleCents, locale)) };
  const MAIN = "flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-primary-500 px-5 text-base font-extrabold text-white transition hover:bg-primary-600";

  const sideCard = (
    <div className="overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_-20px_rgba(26,19,38,0.45)] ring-1 ring-ink-100">
      {d.intro ? (
        <video className="aspect-video w-full bg-black object-cover" controls preload="none" playsInline poster={d.intro.poster} aria-label={s.introVideo}>
          <source src={d.intro.src} type="video/mp4" />
          <track kind="subtitles" src={d.intro.captions} srcLang="vi" label="Tiếng Việt" />
        </video>
      ) : (
        <Link href={startHref} aria-label={paid ? sh.tryFirst : sh.startFree} className="group relative block aspect-video overflow-hidden">
          <Image src={d.image} alt="" fill sizes="(min-width: 1024px) 380px, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
          <span className="absolute inset-0 flex items-center justify-center bg-black/20">
            <PlayCircle className="h-16 w-16 text-white drop-shadow-lg transition group-hover:scale-110" />
          </span>
        </Link>
      )}
      <div className="p-5 sm:p-6">
        <p className={`font-extrabold ${price ? "text-4xl text-ink-900" : `text-emerald-700 ${paid ? "text-2xl" : "text-3xl"}`}`}>{me.price}</p>
        <p className="mt-1 text-sm text-ink-400">{paid ? (price ? ps.onceNote : ps.lockCode) : s.freeNote}</p>

        <div id="mua-khoa" className="mt-4 space-y-2.5">
          {price ? (
            <>
              <Link href={buyHref} className={MAIN}>
                {sh.buyNow}
              </Link>
              <Link href={startHref} className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#fbf4e2] px-5 text-base font-extrabold text-primary-900 ring-1 ring-[#e8d3a6] transition hover:bg-[#f3e3bd]">
                <PlayCircle className="h-5 w-5 text-[#8a6a2a]" />
                {sh.tryN(paid!.free)}
              </Link>
            </>
          ) : (
            <Link href={startHref} className={MAIN}>
              <PlayCircle className="h-5 w-5" />
              {paid ? sh.tryFirst : sh.startFree}
            </Link>
          )}
        </div>
        {set && (
          <Link href={set.href} className="mt-3 flex min-h-[44px] items-center justify-center text-center text-sm font-bold text-primary-600 underline underline-offset-4">
            {set.text}
          </Link>
        )}

        <ul className="mt-4 space-y-2.5 border-t border-ink-100 pt-4 text-sm text-ink-700">
          {facts.map(([Icon, label, value]) => (
            <li key={label} className="flex items-start gap-2.5">
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#b08a3e]" />
              <span>
                {label}
                {value && (
                  <>
                    : <strong className="font-bold text-ink-900">{value}</strong>
                  </>
                )}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-4 space-y-1 border-t border-ink-100 pt-3">
          <SaveHeart courseId={d.course.id} locale={locale} label className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl text-sm font-bold text-ink-700 transition hover:bg-primary-50" />
          <FollowCourseButton courseId={d.course.id} locale={locale} />
          {paid && (
            <Link href={`/academy/khoa-hoc-cua-toi?khoa=${d.course.id}`} className="flex min-h-[44px] items-center justify-center text-center text-sm font-semibold text-ink-400 hover:text-primary-600">
              {ps.lockCode}
            </Link>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="overflow-x-clip bg-mist-50/60">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(courseLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(crumbs)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqJsonLd(faq))} />
      {videoLd && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(videoLd)} />}
      <AcademyBar courses={courses} locale={locale} mine={paidConfig.on} />

      <section className="bg-[#1a1326] text-white">
        <div className="container pb-8 pt-5 lg:pb-12 lg:pt-7">
          <div className="lg:max-w-[calc(100%-420px)]">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-1 text-[13px] font-semibold text-[#e8d3a6]">
              <Link href="/academy" className="py-1 hover:text-white">
                {s.academy}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/50" aria-hidden />
              <Link href={topicLink(me.topic)} className="py-1 hover:text-white">
                {topicName[me.topic]}
              </Link>
            </nav>
            <h1 className="mt-3 text-balance text-2xl font-extrabold leading-tight tracking-tight sm:text-[2.1rem]">{headline}</h1>
            <p className="mt-3 text-[15px] leading-relaxed text-white/80 sm:text-base">{pick(seo.tagline, locale)}</p>
            <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-white/85">
              {summary.count > 0 && (
                <li>
                  <a href="#danh-gia" className="flex items-center gap-1.5 hover:text-white">
                    <Stars value={summary.average} />
                    <span className="font-extrabold">{summary.average.toFixed(1)}</span>
                    <span className="text-white/65">({as.reviewsCount(summary.count)})</span>
                  </a>
                </li>
              )}
              {me.learners !== null && (
                <li className="flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-[#e8d3a6]" aria-hidden />
                  {sh.learners(me.learners)}
                </li>
              )}
              <li className="flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-[#e8d3a6]" aria-hidden />
                {sh.lessons(d.live)} · {time}
              </li>
              <li className="flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-[#e8d3a6]" aria-hidden />
                {langLabel}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="container grid gap-6 pb-20 pt-5 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10 lg:pt-8">
        {/* the card: under the heading on phones, on the right over the heading on a computer */}
        <aside className="lg:col-start-2 lg:row-start-1 lg:-mt-44">
          <div className="lg:sticky lg:top-20">{sideCard}</div>
        </aside>

        <div className="min-w-0 space-y-6 lg:col-start-1 lg:row-start-1">
          <section className={CARD}>
            <h2 className={H2}>{s.learnTitle}</h2>
            <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {seo.outcomes.map((o, i) => (
                <li key={i} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink-700">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden />
                  {pick(o, locale)}
                </li>
              ))}
            </ul>
          </section>

          <section className={CARD}>
            <h2 className={`${H2} mb-4`}>{s.aboutTitle}</h2>
            <ReadMore locale={locale}>
              <div className="space-y-4 text-[15px] leading-relaxed text-ink-700 sm:text-base">
                {seo.intro.map((x, i) => (
                  <p key={i}>{pick(x, locale)}</p>
                ))}
                <h3 className="pt-2 text-lg font-extrabold text-ink-900">{s.forWhoTitle}</h3>
                <ul className="list-disc space-y-1.5 pl-5">
                  {seo.forWho.map((w, i) => (
                    <li key={i}>{pick(w, locale)}</li>
                  ))}
                </ul>
                <h3 className="pt-2 text-lg font-extrabold text-ink-900">{s.aboutUsTitle}</h3>
                <p>{labels ? paidText(s.aboutUs) : s.aboutUs}</p>
              </div>
            </ReadMore>
          </section>

          <section id="noi-dung" className={`scroll-mt-24 ${CARD}`}>
            <h2 className={H2}>{s.syllabusTitle}</h2>
            <p className="mt-1.5 text-sm font-semibold text-ink-400">{d.topics.length > 1 ? s.syllabusMeta(d.topics.length, total, time) : `${sh.lessons(total)} · ${time}`}</p>
            <div className="mt-4 divide-y divide-ink-100 overflow-hidden rounded-2xl ring-1 ring-ink-100">
              {d.topics.map((topic, ti) => (
                <details key={topic.title + ti} open={ti === 0} className="group">
                  <summary className="flex cursor-pointer list-none items-center gap-3 bg-mist-50 px-4 py-3.5 [&::-webkit-details-marker]:hidden">
                    <ChevronDown className="h-4 w-4 shrink-0 text-ink-400 transition group-open:rotate-180" />
                    <span className="min-w-0 flex-1 font-bold text-ink-900">
                      {d.topics.length > 1 && `${ti + 1}. `}
                      {topic.title}
                    </span>
                    <span className="shrink-0 text-[13px] text-ink-400">{s.topicLessons(topic.lessons.length)}</span>
                  </summary>
                  <ul className="divide-y divide-ink-100 border-t border-ink-100">
                    {topic.lessons.map((l) => (
                      <li key={l.slug}>
                        {l.live ? (
                          <Link href={`/academy/${l.slug}`} className="flex items-center gap-3 px-4 py-3 transition hover:bg-primary-50/50">
                            {closed(l.slug) ? <Lock className="h-5 w-5 shrink-0 text-ink-300" /> : <PlayCircle className="h-5 w-5 shrink-0 text-primary-500" />}
                            <span className="min-w-0 flex-1">
                              <span className="block text-[15px] font-semibold leading-snug text-ink-900">{l.title}</span>
                              {l.style && <span className="mt-0.5 block text-[13px] text-ink-400">{l.style === "theory" ? s.theory : s.practice}</span>}
                              {paid && !closed(l.slug) && <span className="mt-0.5 block text-[13px] font-bold text-primary-600 sm:hidden">{sh.trial}</span>}
                            </span>
                            {paid && !closed(l.slug) && <span className="hidden shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold text-primary-600 ring-1 ring-primary-200 sm:inline">{sh.trial}</span>}
                            <span className="shrink-0 text-[13px] tabular-nums text-ink-400">{fmtDuration(l.seconds)}</span>
                          </Link>
                        ) : (
                          <div className="flex items-center gap-3 px-4 py-3 text-ink-400">
                            <Lock className="h-4 w-4 shrink-0" />
                            <span className="min-w-0 flex-1 text-sm">{l.title}</span>
                            <span className="shrink-0 rounded-full bg-ink-100 px-2 py-0.5 text-[11px] font-bold">{s.soon}</span>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </section>

          {related.length > 0 && (
            <section className={CARD}>
              <h2 className={H2}>{s.relatedTitle}</h2>
              <ul className="mt-4 grid gap-x-5 gap-y-7 min-[480px]:grid-cols-2 xl:grid-cols-3">
                {related.map((c, i) => (
                  <li key={c.id} className={i === 2 ? "min-[480px]:hidden xl:block" : undefined}>
                    <ShopCard c={c} locale={locale} sizes="(min-width: 1024px) 270px, (min-width: 480px) 45vw, 90vw" />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* learner reviews (real ratings from learners who finished a lesson) */}
          <CourseReviews courseId={d.course.id} locale={locale} firstLesson={d.first} initial={rated} />

          <section className={CARD}>
            <h2 className={H2}>{s.faqTitle}</h2>
            <div className="mt-3 divide-y divide-ink-100">
              {faq.map(([q, a], i) => (
                <details key={i} className="group py-3.5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-ink-900 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-[15px] font-bold sm:text-base">{q}</h3>
                    <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-ink-400 transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-700">{a}</p>
                </details>
              ))}
            </div>
          </section>

          <p className="flex flex-wrap items-center gap-2 text-[13px] text-ink-400">
            <span className="font-bold text-ink-700">{sh.tags}:</span>
            {seo.keywords.map((k) => (
              <span key={k} className="rounded-full bg-white px-3 py-1 ring-1 ring-ink-100">
                {k}
              </span>
            ))}
          </p>
        </div>
      </div>

      <BuyBar watch="mua-khoa" price={me.price} note={price ? sh.tryN(paid!.free) : null} href={price ? buyHref : startHref} label={price ? sh.buyNow : paid ? sh.tryFirst : sh.startFree} />
    </div>
  );
}
