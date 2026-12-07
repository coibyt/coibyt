import Image from "next/image";
import { ArrowRight, CalendarCheck, ChevronRight, MapPin, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { MARKETS, kindOf, type MarketId, type ServiceSlug } from "@/lib/listings";
import { wikiCategory } from "@/lib/wiki";
import { wikiStrings } from "@/lib/wiki/strings";
import type { WikiCategoryId } from "@/lib/wiki/types";
import { areaPostPath, areaSalons, type liveAreaPosts } from "@/lib/wiki-areas";
import { AREA_HUB_SLUG, AREA_STRINGS, type AreaLocale, type WikiAreaBody } from "@/lib/wiki-areas/types";
import { Block, SERIF, rich } from "@/components/wiki/parts";

type PostCard = Awaited<ReturnType<typeof liveAreaPosts>>[number];

const CHAPTER: Record<ServiceSlug, WikiCategoryId> = {
  geelikynnet: "nail",
  ripsienpidennykset: "lash",
  kampaamo: "hair",
  parturi: "hair",
  hieronta: "spa",
  kasvohoidot: "spa",
  meikkaus: "spa",
};

/** The picture of a post: the wiki chapter's banner of its kind of service. */
export function areaImage(marketId: string, service: string, own?: string | null) {
  if (own) return own;
  const m = MARKETS[marketId as MarketId];
  const kind = m && service in m.services ? kindOf(m, service) : "kampaamo";
  return wikiCategory(CHAPTER[kind]).image;
}

const date = (d: Date | null, lang: AreaLocale) => (d ? new Intl.DateTimeFormat(lang === "fi" ? "fi-FI" : lang === "en" ? "en-GB" : "vi-VN", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Helsinki" }).format(d) : "");

export function AreaPostCard({ p, lang }: { p: PostCard; lang: AreaLocale }) {
  return (
    <Link href={areaPostPath(lang, p.slug, AREA_HUB_SLUG[lang])} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-ink-100 transition hover:-translate-y-0.5 hover:shadow-popover">
      <span className="relative block aspect-[16/9] overflow-hidden bg-primary-50">
        <Image src={areaImage(p.marketId, p.service, p.image)} alt={p.image ? p.title : ""} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-[1.04]" />
      </span>
      <span className="flex flex-1 flex-col p-4 sm:p-5">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8a6a2a]">
          <MapPin className="h-3.5 w-3.5" aria-hidden />
          {AREA_STRINGS[lang].name}
        </span>
        <span className="mt-2 line-clamp-3 text-[17px] font-extrabold leading-snug text-ink-900 group-hover:text-primary-600">{p.title}</span>
        <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-400">{p.description}</span>
        <span className="mt-auto pt-4 text-xs font-semibold text-ink-400">{date(p.publishAt, lang)}</span>
      </span>
    </Link>
  );
}

function Crumbs({ lang, last, hubLink }: { lang: AreaLocale; last: string; hubLink?: boolean }) {
  const s = wikiStrings(lang);
  const a = AREA_STRINGS[lang];
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs font-semibold text-white/60 sm:text-sm">
      <Link href="/" className="hover:text-white">{s.home}</Link>
      <ChevronRight className="h-3.5 w-3.5" aria-hidden />
      <Link href="/wiki" className="hover:text-white">{s.wiki}</Link>
      <ChevronRight className="h-3.5 w-3.5" aria-hidden />
      {hubLink ? (
        <>
          <Link href={`/wiki/${AREA_HUB_SLUG[lang]}`} className="hover:text-white">{a.name}</Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span className="line-clamp-1 text-[#e8d3a6]">{last}</span>
        </>
      ) : (
        <span className="text-[#e8d3a6]">{last}</span>
      )}
    </nav>
  );
}

/** /wiki/khu-vuc: every published post, newest first. */
export function AreaHubView({ lang, posts }: { lang: AreaLocale; posts: PostCard[] }) {
  const a = AREA_STRINGS[lang];
  return (
    <div className="overflow-x-clip">
      <section className="relative isolate overflow-hidden bg-[#1a1326] text-white">
        <Image src={wikiCategory("nail").image} alt="" fill priority sizes="100vw" className="-z-20 object-cover object-right opacity-50" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1a1326] via-[#1a1326]/90 to-[#1a1326]/40" />
        <div className="container pb-12 pt-5 sm:pb-16 sm:pt-7">
          <Crumbs lang={lang} last={a.name} />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-bold text-[#e8d3a6]">{a.posts(posts.length)}</p>
            <h1 className={`${SERIF} mt-3 text-[2rem] font-bold leading-[1.16] sm:text-5xl sm:leading-[1.12]`}>{a.title}</h1>
            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">{a.intro}</p>
          </div>
        </div>
      </section>
      <section className="container pb-20 pt-10 sm:pt-12">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <AreaPostCard p={p} lang={lang} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/** One post: the stored text, with the area's salons read live from the directory. */
export async function AreaPostView({ lang, locale, post, related }: { lang: AreaLocale; locale: string; post: { title: string; marketId: string; service: string; place: string; image: string | null; publishAt: Date | null; body: WikiAreaBody }; related: PostCard[] }) {
  const a = AREA_STRINGS[lang];
  // Prices in the post's own language, like its text.
  const live = await areaSalons(post.marketId, post.service, post.place, lang);
  const cta = live && (
    <Link href={live.listHref} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f0d9a0] via-[#e8d3a6] to-[#c9a25a] px-5 py-3 text-sm font-extrabold text-[#1a1326] shadow-card transition hover:brightness-105">
      <CalendarCheck className="h-4 w-4" aria-hidden />
      {a.seeAll(live.total)}
    </Link>
  );
  const half = Math.ceil(post.body.sections.length / 2);
  const section = (x: WikiAreaBody["sections"][number]) => (
    <section key={x.id} id={x.id} className="scroll-mt-24">
      <h2 className={`${SERIF} mt-12 text-2xl font-bold leading-tight text-ink-900 sm:text-[1.9rem]`}>{x.title}</h2>
      {x.blocks.map((b, i) => <Block key={i} block={b} lang={lang} />)}
    </section>
  );
  return (
    <div className="overflow-x-clip">
      <section className="relative isolate overflow-hidden bg-[#1a1326] text-white">
        <Image src={areaImage(post.marketId, post.service, post.image)} alt="" fill sizes="100vw" className="-z-20 object-cover object-right opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1a1326] via-[#1a1326]/90 to-[#1a1326]/40" />
        <div className="container pb-12 pt-5 sm:pb-14 sm:pt-7">
          <Crumbs lang={lang} last={post.title} hubLink />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-bold text-[#e8d3a6]">{a.published} {date(post.publishAt, lang)}</p>
            <h1 className={`${SERIF} mt-3 text-[2rem] font-bold leading-[1.16] sm:text-[2.75rem] sm:leading-[1.12]`}>{post.title}</h1>
            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg [&_strong]:text-[#e8d3a6]">{rich(post.body.intro, lang)}</p>
            {cta && <div className="mt-7">{cta}</div>}
          </div>
        </div>
      </section>

      <div className="container grid gap-10 pb-20 pt-4 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
        <article className="max-w-[720px] text-[17px] leading-[1.75] text-ink-700">
          {post.image && (
            <figure className="relative -mt-10 aspect-[16/9] overflow-hidden rounded-3xl bg-primary-50 shadow-popover ring-1 ring-ink-100 sm:-mt-12">
              <Image src={post.image} alt={post.title} fill priority sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
            </figure>
          )}
          {post.body.sections.slice(0, half).map(section)}

          {live && live.salons.length > 0 && (
            <section className="mt-12 rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-7">
              <h2 className={`${SERIF} text-2xl font-bold text-ink-900`}>{a.salons}</h2>
              <ul className="mt-4 divide-y divide-ink-100">
                {live.salons.map((x) => (
                  <li key={x.href}>
                    <Link href={x.href} className="group flex items-center gap-3 py-3">
                      <span className="min-w-0 flex-1">
                        <span className="block font-extrabold leading-snug text-ink-900 group-hover:text-primary-600">{x.name}</span>
                        {x.varaaai ? (
                          <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-bold text-primary-600"><Sparkles className="h-3.5 w-3.5" aria-hidden />{a.online}</span>
                        ) : (
                          x.area && <span className="mt-0.5 line-clamp-1 block text-xs text-ink-400">{x.area}</span>
                        )}
                      </span>
                      {x.from && <span className="shrink-0 text-sm font-bold text-ink-900">{a.from} {x.from}</span>}
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#c9a25a]" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-ink-400">{a.checked}</p>
              <div className="mt-5">{cta}</div>
            </section>
          )}

          {post.body.sections.slice(half).map(section)}

          {post.body.faq.length > 0 && (
            <section className="mt-12">
              <h2 className={`${SERIF} text-2xl font-bold text-ink-900 sm:text-[1.9rem]`}>{a.faq}</h2>
              <div className="mt-5 space-y-3">
                {post.body.faq.map(([q, ans], i) => (
                  <details key={i} className="group rounded-2xl bg-white p-4 ring-1 ring-ink-100 open:shadow-card sm:p-5">
                    <summary className="cursor-pointer list-none font-extrabold text-ink-900">{q}</summary>
                    <p className="mt-3 text-[16px] leading-relaxed">{rich(ans, lang)}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </article>

        <aside className="lg:pt-12">
          {related.length > 0 && (
            <div className="rounded-3xl bg-white p-5 ring-1 ring-ink-100 lg:sticky lg:top-24">
              <p className="text-sm font-extrabold text-ink-900">{a.latest}</p>
              <ul className="mt-3 divide-y divide-ink-100">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link href={areaPostPath(lang, p.slug, AREA_HUB_SLUG[lang])} className="block py-3 text-[15px] font-bold leading-snug text-ink-900 hover:text-primary-600">{p.title}</Link>
                  </li>
                ))}
              </ul>
              <Link href={`/wiki/${AREA_HUB_SLUG[lang]}`} className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-primary-600">{a.more}<ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
