import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowDown, CheckCircle2, Info, MapPin, MonitorPlay } from "lucide-react";
import { currentActor, loadProject, projectState } from "@/lib/estate/server";
import { shortMoney } from "@/lib/estate/money";
import { estateLocale, estateStrings } from "@/lib/estate/strings";
import { EstatePortal } from "@/components/estate/portal";
import { EstateGuideLink } from "@/components/estate/estate-chrome";
import { EstateLogo, LangSwitch } from "@/components/estate/estate-chrome";
import { estatePro, staffUrl } from "@/lib/estate/plan";
import { manageStrings } from "@/lib/estate/manage-strings";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ locale?: string }> };

const IMG: Record<string, string> = { OW: "villa", WP: "townhouse", HL: "shophouse" };

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = estateLocale((await searchParams).locale);
  const project = await loadProject(slug);
  if (!project) return {};
  const title = `${project.name} · ${project.plan.tagline[locale]}`;
  return {
    title,
    description: project.plan.intro[locale].slice(0, 160),
    // The demo is a sample, not a real offer: keep it out of search results.
    robots: project.isDemo ? { index: false, follow: true } : undefined,
    openGraph: { title, images: heroOf(project) ? [heroOf(project)] : [] },
  };
}

function heroOf(p: { isDemo: boolean; plan: { heroImageId?: string | null } }) {
  return p.isDemo ? "/estate/marlowe/hero.jpg" : p.plan.heroImageId ? `/api/estate/image/${p.plan.heroImageId}` : "";
}

export default async function EstateProjectPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const locale = estateLocale((await searchParams).locale);
  const s = estateStrings(locale);
  const project = await loadProject(slug);
  if (!project) notFound();
  const plan = project.plan;
  const actor = await currentActor(project);
  if (!project.published && actor.role === "CUSTOMER") notFound();
  const pro = estatePro(project);
  const m = manageStrings(locale);
  const hero = heroOf(project);
  const state = await projectState(project.id, actor);
  const lots = state.lots;
  const sold = lots.filter((l) => l.status === "SOLD").length;
  const soldPct = lots.length ? Math.round((sold / lots.length) * 100) : 0;
  const path = `/estate/${slug}`;

  return (
    <main>
      {/* hero */}
      <section className="relative isolate min-h-[88vh] overflow-hidden text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {hero ? <img src={hero} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" /> : <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#2a2433] via-[#3b3247] to-[#6b5320]" />}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/20 to-[#1d1a24]/95" />
        <header className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <EstateLogo dark />
          <LangSwitch locale={locale} path={path} dark />
        </header>
        <div className="mx-auto flex max-w-7xl flex-col justify-end px-4 pb-10 pt-[22vh] sm:px-6">
          {project.isDemo && (
            <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur">
              <Info className="h-3.5 w-3.5" /> {s.demoBadge}
            </span>
          )}
          {plan.location[locale] && (
            <p className="flex items-center gap-1.5 text-sm text-white/80">
              <MapPin className="h-4 w-4" /> {plan.location[locale]}
            </p>
          )}
          <h1 className="mt-2 font-serif text-5xl font-bold leading-[1.05] sm:text-7xl">{project.name}</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/85 sm:text-xl">{plan.tagline[locale]}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#plan" className="inline-flex items-center gap-2 rounded-full bg-[#e8d3a6] px-6 py-3.5 font-bold text-ink-900 shadow-xl">
              {s.bookTour} <ArrowDown className="h-4 w-4" />
            </a>
            {pro && (
              <a href={`${path}/live?locale=${locale}`} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 font-bold backdrop-blur">
                <MonitorPlay className="h-4 w-4" /> {s.liveScreen}
              </a>
            )}
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/15 backdrop-blur sm:grid-cols-3 lg:grid-cols-6">
            {[
              [s.stats.area, plan.totalArea],
              [s.stats.lots, String(lots.length)],
              [s.stats.zones, String(plan.zones.length)],
              [s.stats.handover, plan.handover[locale]],
              [s.stats.developer, plan.developer],
              [s.soldPct, `${soldPct}%`],
            ]
              .filter(([, v]) => v)
              .map(([k, v]) => (
              <div key={k} className="bg-black/20 px-4 py-3.5">
                <dt className="text-[11px] uppercase tracking-wider text-white/60">{k}</dt>
                <dd className="mt-0.5 text-lg font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* intro and zones */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b08a3e]">{plan.developer}</p>
            <h2 className="mt-2 font-serif text-4xl font-bold text-ink-900">{plan.tagline[locale]}</h2>
          </div>
          <div>
            <p className="text-ink-600">{plan.intro[locale]}</p>
            {plan.legal[locale] && (
              <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-ink-700">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {plan.legal[locale]}
              </p>
            )}
          </div>
        </div>
        {project.isDemo && (
          <p className="mt-6 flex items-start gap-2 rounded-2xl bg-[#fbf6ea] p-4 text-sm text-[#6b5320] ring-1 ring-[#e8d3a6]">
            <Info className="mt-0.5 h-4 w-4 shrink-0" /> {s.demoNote}
          </p>
        )}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {plan.zones.map((z) => {
            const zl = lots.filter((l) => l.zone === z.key);
            const free = zl.filter((l) => l.status === "AVAILABLE").length;
            const from = zl.length ? Math.min(...zl.map((l) => l.price)) : 0;
            return (
              <article key={z.key} className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink-100">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {project.isDemo || hero ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={project.isDemo ? `/estate/marlowe/${IMG[z.key] ?? "villa"}.jpg` : hero} alt={z.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  ) : (
                    <div className="h-full w-full" style={{ background: `linear-gradient(135deg, ${z.color}, #1d1a24)` }} />
                  )}
                  <span className="absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: z.color }}>
                    {s.kinds[z.kind]}
                  </span>
                  {!z.open && <span className="absolute right-3 top-3 rounded-full bg-ink-900/80 px-3 py-1 text-xs font-bold text-white">{s.closedZone}</span>}
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-2xl font-bold text-ink-900">{z.name}</h3>
                  {z.text[locale] && <p className="mt-1 text-sm text-ink-600">{z.text[locale]}</p>}
                  <div className="mt-4 flex items-end justify-between gap-2 border-t border-ink-100 pt-3">
                    <span>
                      <span className="block text-[11px] uppercase tracking-wider text-ink-400">{s.listPrice}</span>
                      <b className="text-lg text-ink-900">{from ? `${shortMoney(from, locale)}+` : "—"}</b>
                    </span>
                    <span className="text-right text-sm">
                      <b className="text-emerald-700">{z.open ? free : 0}</b>
                      <span className="text-ink-500">/{zl.length} {s.free.toLowerCase()}</span>
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* live plan */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-6 max-w-3xl">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> Live
            </p>
            <h2 className="mt-2 font-serif text-4xl font-bold text-ink-900">{s.planTitle}</h2>
            <p className="mt-2 text-ink-600">{s.planText}</p>
          </div>
          <EstatePortal
            slug={slug}
            plan={plan}
            initial={{ ...state, zones: plan.zones, actor }}
            locale={locale}
            isDemo={project.isDemo}
            pro={pro}
            team={{
              signIn: staffUrl(`/auth/sign-in?callbackUrl=${encodeURIComponent(`/estate/${slug}?locale=${locale}`)}`),
              manage: staffUrl(`/estate/dashboard/${slug}?locale=${locale}`),
              signInLabel: m.staffLogin,
              manageLabel: m.manage,
            }}
          />
          <div className="mt-8 flex justify-center">
            <EstateGuideLink locale={locale} id="web-du-an" />
          </div>
        </div>
      </section>

      {project.isDemo && (
      <>
      {/* lake banner */}
      <section className="relative isolate overflow-hidden py-24 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/estate/marlowe/lake.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1d1a24]/90 via-[#1d1a24]/50 to-transparent" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="max-w-xl font-serif text-4xl font-bold">{s.amenities.lake}</h2>
          <ul className="mt-5 grid max-w-xl grid-cols-2 gap-2 text-sm">
            {["lake", "club", "school", "mall", "oakGreen", "willowGreen"].map((k) => (
              <li key={k} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#e8d3a6]" /> {s.amenities[k]}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* the system */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="font-serif text-4xl font-bold text-ink-900">{s.featuresTitle}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.features.map(([t, d], i) => (
            <div key={t} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink-100">
              <span className="font-serif text-3xl font-bold text-[#b08a3e]">0{i + 1}</span>
              <h3 className="mt-2 font-bold text-ink-900">{t}</h3>
              <p className="mt-1 text-sm text-ink-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      </>
      )}

      <footer className="bg-[#1d1a24] py-10 text-white/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 text-sm sm:px-6">
          {project.isDemo || !pro ? <EstateLogo dark /> : <span className="font-serif text-lg font-bold text-white">{project.name}</span>}
          <span>
            © {new Date().getFullYear()} {plan.developer || project.name}
            {project.isDemo ? ` · ${s.demoBadge}` : ""}
          </span>
        </div>
      </footer>
    </main>
  );
}
