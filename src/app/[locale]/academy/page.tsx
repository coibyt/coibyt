import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Route } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { AcademyPath } from "@/components/academy/academy-path";
import { AcademyBar, Shortcuts } from "@/components/academy/shop/academy-bar";
import { Banner, type Slide } from "@/components/academy/shop/banner";
import { AcademyVisit, ContinueLearning } from "@/components/academy/shop/home-client";
import { SHELF, SHELF_ITEM, Shelf, ShelfHead } from "@/components/academy/shop/shelf";
import { ArticleCard } from "@/components/wiki/parts";
import { getPaid } from "@/lib/academy/access";
import { academyMainImage, academyTabOg, isAudience } from "@/lib/academy/og";
import { NOTEBOOK, euros, inNotebook, paidText } from "@/lib/academy/paid";
import { topicLink, type ShopCourse } from "@/lib/academy/shop";
import { mostWatched, shopCourses } from "@/lib/academy/shop-server";
import { shopStrings } from "@/lib/academy/shop-strings";
import { academyStrings } from "@/lib/academy/strings";
import { SITE, alternatesFor, jsonLd, localizedUrl } from "@/lib/seo";
import { contentLocale, latestArticles } from "@/lib/wiki";
import { wikiStrings } from "@/lib/wiki/strings";

type Params = Promise<{ locale: string }>;
type Search = Promise<{ tab?: string | string[] }>;

export async function generateMetadata({ params, searchParams }: { params: Params; searchParams: Search }): Promise<Metadata> {
  const { locale } = await params;
  const paid = (await getPaid()).on;
  const s = paid ? paidText(academyStrings(locale)) : academyStrings(locale);
  // A shared ?tab= link previews with that tab's own banner, title and text.
  const { tab } = await searchParams;
  if (isAudience(tab)) {
    const og = paid && tab !== "customer" ? paidText(academyTabOg(tab, locale)) : academyTabOg(tab, locale);
    return {
      title: og.title,
      description: og.description,
      alternates: alternatesFor("/academy", locale),
      openGraph: { title: og.title, description: og.description, url: `${localizedUrl(locale, "/academy")}?tab=${tab}`, siteName: "VaraaAi", type: "website", images: [og.image] },
      twitter: { card: "summary_large_image", title: og.title, description: og.description, images: [og.image.url] },
    };
  }
  const image = academyMainImage(locale, s.metaTitle);
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: alternatesFor("/academy", locale),
    openGraph: { title: s.metaTitle, description: s.metaDescription, url: localizedUrl(locale, "/academy"), siteName: "VaraaAi", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title: s.metaTitle, description: s.metaDescription, images: [image.url] },
  };
}

const capital = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** "Học nail online: sơn gel, builder gel" → title and text of a banner. */
function slideOf(c: ShopCourse): Slide {
  const [title, ...rest] = c.name.split(":");
  return { id: c.id, href: `/academy/khoa-hoc/${c.slug}`, image: c.image, title: title.trim(), text: capital(rest.join(":").trim()) || c.title, price: c.price };
}

/** VaraaAi Academy's front page, laid out like a course shop (owner, 2026-12-17):
 * banner, shortcuts, what people watch most, sets, courses by topic, articles.
 * Every course is on /academy/khoa-hoc; progress and badges on /academy/lo-trinh. */
export default async function AcademyPage({ params, searchParams }: { params: Params; searchParams: Search }) {
  const { locale } = await params;
  // Shared /academy?tab=… links are about one learning path.
  const { tab } = await searchParams;
  if (isAudience(tab)) return <AcademyPath locale={locale} tab={tab} />;

  const s = shopStrings(locale);
  const [config, courses] = await Promise.all([getPaid(), shopCourses(locale)]);
  const a = academyStrings(locale);
  const more = { href: "/academy/khoa-hoc", label: s.more };
  const inTopic = (t: ShopCourse["topic"]) => courses.filter((c) => c.topic === t);
  const notebook = inTopic("notebook");
  const sold = courses.filter((c) => c.cents > 0);
  const soldNotebook = sold.filter((c) => inNotebook(c.id));
  const selling = config.on && config.sell;

  const slides: Slide[] = ["p-nail", "p-lash", NOTEBOOK, "p-hair", "p-spa", "o-start"].flatMap((id) => {
    if (id === NOTEBOOK) {
      const cover = notebook[notebook.length - 1];
      if (!cover) return [];
      return [{ id, href: topicLink("notebook"), image: cover.image, title: s.notebook, text: s.comboNotebookBody(notebook.length, notebook.reduce((n, c) => n + c.lessons.length, 0)), price: selling ? `${s.comboNotebook}: ${euros(config.notebookCents, locale)}` : cover.price }];
    }
    const c = courses.find((x) => x.id === id);
    return c ? [slideOf(c)] : [];
  });

  // Sets cost less than their courses bought one by one; both sums come from the real prices.
  const combos = !selling
    ? []
    : [
        { href: "/academy/khoa-hoc-cua-toi#mua", title: s.comboAll, body: s.comboAllBody, list: sold, cents: config.bundleCents, images: [...sold.filter((c) => !inNotebook(c.id)).slice(0, 3), ...soldNotebook.slice(1, 2)] },
        { href: `/academy/khoa-hoc-cua-toi?khoa=${NOTEBOOK}#mua`, title: s.comboNotebook, body: s.comboNotebookBody, list: soldNotebook, cents: config.notebookCents, images: soldNotebook.slice(0, 4) },
      ]
        .map((c) => ({ ...c, single: c.list.reduce((n, x) => n + x.cents, 0), lessons: c.list.reduce((n, x) => n + x.lessons.length, 0) }))
        .filter((c) => c.list.length > 1 && c.cents < c.single);

  const articles = latestArticles(locale).slice(0, 4);
  const ws = wikiStrings(contentLocale(locale));

  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: config.on ? paidText(a.metaTitle) : a.metaTitle,
    itemListElement: courses.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: localizedUrl(locale, `/academy/khoa-hoc/${c.slug}`), name: c.name })),
    publisher: { "@type": "Organization", name: "VaraaAi", url: SITE },
  };

  return (
    <div className="overflow-x-clip bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(list)} />
      <AcademyVisit />
      <AcademyBar courses={courses} locale={locale} home mine={config.on} />

      <div className="container space-y-10 pb-20 pt-4 sm:space-y-14 sm:pt-6">
        <div className="space-y-6 sm:space-y-8">
          <Banner slides={slides} cta={s.slideCta} prev={s.prev} next={s.next} />
          <Shortcuts courses={courses} locale={locale} />
        </div>

        <ContinueLearning courses={courses} locale={locale} />

        <Shelf title={s.top} courses={mostWatched(courses).slice(0, 8)} locale={locale} more={more} />

        {combos.length > 0 && (
          <section>
            <ShelfHead title={s.combos} />
            <ul className="mt-3 grid gap-4 sm:mt-4 sm:gap-5 lg:grid-cols-2">
              {combos.map((c) => (
                <li key={c.href} className="group relative flex flex-col overflow-hidden rounded-3xl bg-[#2f2544] text-white sm:flex-row">
                  <span className="grid shrink-0 grid-cols-4 sm:w-[44%] sm:grid-cols-2">
                    {c.images.map((x) => (
                      <span key={x.id} className="relative block aspect-[4/3] sm:aspect-auto sm:min-h-[110px]">
                        <Image src={x.image} alt="" fill sizes="(min-width: 640px) 22vw, 25vw" className="object-cover object-[70%_center]" />
                      </span>
                    ))}
                  </span>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-extrabold leading-snug sm:text-xl">
                      <Link href={c.href} className="after:absolute after:inset-0 after:content-['']">
                        {c.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[#d9cdee]">{c.body(c.list.length, c.lessons)}</p>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                      <p>
                        <span className="flex items-center gap-2.5">
                          <span className="text-2xl font-extrabold text-[#f0d9a0] sm:text-3xl">{euros(c.cents, locale)}</span>
                          <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-sm font-bold">−{Math.round((1 - c.cents / c.single) * 100)}%</span>
                        </span>
                        <span className="text-sm text-[#d9cdee]">{s.single(euros(c.single, locale))}</span>
                      </p>
                      <span className="inline-flex min-h-[44px] items-center rounded-full bg-gradient-to-b from-[#f3e3bd] to-[#d9b977] px-5 text-[15px] font-extrabold text-primary-900 transition group-hover:brightness-105">{s.comboCta}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <Shelf title={s.notebook} courses={notebook.slice(0, 4)} locale={locale} more={{ href: topicLink("notebook"), label: s.more }} />
        <Shelf title={s.owner} courses={inTopic("owner").slice(0, 4)} locale={locale} more={{ href: topicLink("owner"), label: s.more }} />
        <Shelf title={s.customer} courses={inTopic("customer").slice(0, 4)} locale={locale} more={{ href: topicLink("customer"), label: s.more }} />

        {articles.length > 0 && (
          <section>
            <ShelfHead title={s.reading} more={{ href: "/wiki", label: s.more }} />
            <ul className={SHELF}>
              {articles.map((x) => (
                <li key={x.slug} className={SHELF_ITEM}>
                  <ArticleCard a={x} s={ws} sizes="(min-width: 1024px) 25vw, 70vw" />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="flex flex-col gap-5 rounded-3xl bg-[#fbf4e2] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-2xl">
            <h2 className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-ink-900 sm:text-2xl">
              <Route className="h-6 w-6 shrink-0 text-[#b08a3e]" aria-hidden />
              {s.pathTitle}
            </h2>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-700">{s.pathBody}</p>
          </div>
          <Link href="/academy/lo-trinh" className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-primary-500 px-6 text-[15px] font-extrabold text-white transition hover:bg-primary-600">
            {s.pathCta}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
