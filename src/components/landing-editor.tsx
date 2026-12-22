"use client";

import { SITE_DESIGNS, type SiteDesign } from "@/lib/site-designs";
import { useEffect, useState, type ReactNode } from "react";
import { useLocale } from "next-intl";
import {
  BookOpen,
  Check,
  ChevronDown,
  Images,
  LayoutTemplate,
  Lightbulb,
  Loader2,
  MessageSquareQuote,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { LandingSectionCard, type LandingLayout, type LandingSectionValue } from "@/components/landing-section-card";
import { LandingHighlightsManager, type HighlightRow } from "@/components/landing-highlights-manager";
import { HeroSlidesManager, ImageSlotsManager } from "@/components/hero-slides-manager";
import { landingEditorStrings } from "@/lib/landing-editor-strings";
import { pickableThemes, themeColor, type SiteThemeKey } from "@/lib/site-theme";

export interface LandingData {
  id: string;
  theme: SiteThemeKey;
  design: Design;
  heroLayout: LandingLayout;
  heroEyebrow: string | null;
  heroTitle: string | null;
  heroText: string | null;
  heroButtonLabel: string | null;
  heroButtonTarget: LandingSectionValue["buttonTarget"];
  heroButtonUrl: string | null;
  introEnabled: boolean;
  introLayout: LandingLayout;
  introTitle: string | null;
  introText: string | null;
  introButtonLabel: string | null;
  introButtonTarget: LandingSectionValue["buttonTarget"];
  introButtonUrl: string | null;
  highlightsEnabled: boolean;
  highlightsTitle: string | null;
  servicesEnabled: boolean;
  servicesTitle: string | null;
  teamEnabled: boolean;
  reviewsEnabled: boolean;
  galleryEnabled: boolean;
  galleryTitle: string | null;
  heroImageUrl: string | null;
  heroSlideUrls: (string | null)[];
  introImageUrl: string | null;
  galleryUrls: (string | null)[];
  highlights: HighlightRow[];
  counts: { services: number; staff: number; reviews: number };
}

type Design = SiteDesign;

type Toggle = "introEnabled" | "highlightsEnabled" | "servicesEnabled" | "teamEnabled" | "reviewsEnabled" | "galleryEnabled";

async function putLanding(body: Record<string, unknown>) {
  return fetch("/api/business/landing", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

/** `templateMode`: the salon's website came from a website template
 * (/business/dashboard/website), so the design style picker is hidden. */
export function LandingEditor({ landing, templateMode = false }: { landing: LandingData; templateMode?: boolean }) {
  const L = landingEditorStrings(useLocale());
  const router = useRouter();

  const [theme, setTheme] = useState<SiteThemeKey>(landing.theme);
  const [savingTheme, setSavingTheme] = useState<SiteThemeKey | null>(null);
  const [design, setDesign] = useState(landing.design);
  const [savingDesign, setSavingDesign] = useState<string | null>(null);
  const [toggles, setToggles] = useState<Record<Toggle, boolean>>({
    introEnabled: landing.introEnabled,
    highlightsEnabled: landing.highlightsEnabled,
    servicesEnabled: landing.servicesEnabled,
    teamEnabled: landing.teamEnabled,
    reviewsEnabled: landing.reviewsEnabled,
    galleryEnabled: landing.galleryEnabled,
  });

  const [hero, setHero] = useState<LandingSectionValue>({
    layout: landing.heroLayout,
    eyebrow: landing.heroEyebrow ?? "",
    title: landing.heroTitle ?? "",
    text: landing.heroText ?? "",
    buttonLabel: landing.heroButtonLabel ?? "",
    buttonTarget: landing.heroButtonTarget,
    buttonUrl: landing.heroButtonUrl ?? "",
  });
  const [intro, setIntro] = useState<LandingSectionValue>({
    layout: landing.introLayout,
    title: landing.introTitle ?? "",
    text: landing.introText ?? "",
    buttonLabel: landing.introButtonLabel ?? "",
    buttonTarget: landing.introButtonTarget,
    buttonUrl: landing.introButtonUrl ?? "",
  });
  const [savingHero, setSavingHero] = useState(false);
  const [savingIntro, setSavingIntro] = useState(false);

  async function pickTheme(next: SiteThemeKey) {
    if (next === theme) return;
    const prev = theme;
    setTheme(next);
    setSavingTheme(next);
    const res = await putLanding({ theme: next }).catch(() => null);
    setSavingTheme(null);
    if (!res?.ok) setTheme(prev);
  }

  async function pickDesign(next: Design) {
    if (next === design) return;
    const prev = design;
    setDesign(next);
    setSavingDesign(next);
    const res = await putLanding({ design: next }).catch(() => null);
    setSavingDesign(null);
    if (!res?.ok) setDesign(prev);
  }

  async function toggle(key: Toggle, value: boolean) {
    setToggles((t) => ({ ...t, [key]: value }));
    const res = await putLanding({ [key]: value }).catch(() => null);
    if (!res?.ok) setToggles((t) => ({ ...t, [key]: !value }));
  }

  async function saveHero() {
    setSavingHero(true);
    await putLanding({
      heroLayout: hero.layout,
      heroEyebrow: hero.eyebrow,
      heroTitle: hero.title,
      heroText: hero.text,
      heroButtonLabel: hero.buttonLabel,
      heroButtonTarget: hero.buttonTarget,
      heroButtonUrl: hero.buttonUrl,
    });
    setSavingHero(false);
    router.refresh();
  }

  async function saveIntro() {
    setSavingIntro(true);
    await putLanding({
      introLayout: intro.layout === "FULL" ? "IMAGE_LEFT" : intro.layout,
      introTitle: intro.title,
      introText: intro.text,
      introButtonLabel: intro.buttonLabel,
      introButtonTarget: intro.buttonTarget,
      introButtonUrl: intro.buttonUrl,
    });
    setSavingIntro(false);
    router.refresh();
  }

  const layoutLabels = { FULL: L.layoutFull };
  // The design and colour pickers stay folded until the owner opens them.
  const [designOpen, setDesignOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  // Opened from the "Look" link of the related-settings list.
  useEffect(() => {
    if (window.location.hash === "#giao-dien") setThemeOpen(true);
  }, []);

  return (
    <div className="space-y-8">
      {/* ---------- Design ---------- */}
      {!templateMode && (<section className="card space-y-5 p-5 sm:p-6">
        <button type="button" onClick={() => setDesignOpen((v) => !v)} aria-expanded={designOpen} className="flex w-full items-start justify-between gap-3 text-left">
          <span className="min-w-0">
            <span className="block text-lg font-bold text-ink-900">{L.designTitle}</span>
            <span className="mt-1 block text-sm text-ink-400">{designOpen ? L.designHint : `${L.current}: ${L.designs[design]?.[0] ?? design} · ${L.tapToChange}`}</span>
          </span>
          <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-ink-400 transition-transform ${designOpen ? "rotate-180" : ""}`} />
        </button>
        {designOpen && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {SITE_DESIGNS.map((key) => {
            const on = design === key;
            const [name, mood] = L.designs[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => pickDesign(key)}
                className={`group relative overflow-hidden rounded-2xl border text-left transition-all ${
                  on ? "border-primary-500 ring-4 ring-primary-100" : "border-ink-100 hover:-translate-y-0.5 hover:shadow-card"
                }`}
              >
                <DesignMiniature design={key} theme={theme} />
                <div className="flex items-start justify-between gap-2 bg-white px-4 py-3">
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink-900">{name}</span>
                    <span className="block text-xs text-ink-400">{mood}</span>
                  </span>
                  {savingDesign === key ? (
                    <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-primary-500" />
                  ) : on ? (
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-500 text-white">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>
        )}
      </section>)}

      {/* ---------- Theme ---------- */}
      <section id="giao-dien" className="card scroll-mt-24 space-y-5 p-5 sm:p-6">
        <button type="button" onClick={() => setThemeOpen((v) => !v)} aria-expanded={themeOpen} className="flex w-full items-start justify-between gap-3 text-left">
          <span className="min-w-0">
            <span className="block text-lg font-bold text-ink-900">{L.themeTitle}</span>
            <span className="mt-1 block text-sm text-ink-400">{themeOpen ? L.themeHint : `${L.current}: ${L.themes[theme]?.[0] ?? theme} · ${L.tapToChange}`}</span>
          </span>
          <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-ink-400 transition-transform ${themeOpen ? "rotate-180" : ""}`} />
        </button>
        {themeOpen && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {pickableThemes(landing.theme).map((key) => {
            const on = theme === key;
            const [name, mood] = L.themes[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => pickTheme(key)}
                className={`group relative overflow-hidden rounded-2xl border text-left transition-all ${
                  on ? "border-primary-500 ring-4 ring-primary-100" : "border-ink-100 hover:-translate-y-0.5 hover:shadow-card"
                }`}
              >
                <ThemeMiniature theme={key} />
                <div className="flex items-start justify-between gap-2 bg-white px-3 py-2.5">
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-ink-900">{name}</span>
                    <span className="block truncate text-[11px] text-ink-400">{mood}</span>
                  </span>
                  {savingTheme === key ? (
                    <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-primary-500" />
                  ) : on ? (
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-500 text-white">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>
        )}
      </section>

      {/* ---------- Sections ---------- */}
      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-bold text-ink-900">{L.sectionsTitle}</h2>
          <p className="mt-1 text-sm text-ink-400">{L.sectionsHint}</p>
        </div>

        <Panel icon={LayoutTemplate} title={L.heroName} description={L.heroDesc} badge={L.always} defaultOpen>
          <p className="mb-5 flex items-start gap-2 rounded-2xl bg-peach-50 px-4 py-3 text-xs text-ink-700">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-coral-500" />
            {L.tip}
          </p>
          <LandingSectionCard
            imageSlot="hero"
            initialImageUrl={landing.heroImageUrl}
            value={hero}
            onChange={(patch) => setHero((h) => ({ ...h, ...patch }))}
            onSave={saveHero}
            saving={savingHero}
            imageArea={<HeroSlidesManager initialUrls={landing.heroSlideUrls} />}
            layouts={["FULL", "IMAGE_RIGHT", "IMAGE_LEFT", "TEXT_ONLY"]}
            layoutLabels={layoutLabels}
            eyebrowLabel={L.eyebrow}
            eyebrowPlaceholder={L.eyebrowPh}
          />
        </Panel>

        <Panel
          icon={BookOpen}
          title={L.introName}
          description={L.introDesc}
          enabled={toggles.introEnabled}
          onToggle={(v) => toggle("introEnabled", v)}
          L={L}
        >
          <LandingSectionCard
            imageSlot="intro"
            initialImageUrl={landing.introImageUrl}
            value={intro}
            onChange={(patch) => setIntro((i) => ({ ...i, ...patch }))}
            onSave={saveIntro}
            saving={savingIntro}
            layouts={["IMAGE_LEFT", "IMAGE_RIGHT", "TEXT_ONLY"]}
            layoutLabels={layoutLabels}
          />
        </Panel>

        <Panel
          icon={Sparkles}
          title={L.servicesName}
          description={L.servicesDesc}
          badge={L.auto}
          count={landing.counts.services}
          enabled={toggles.servicesEnabled}
          onToggle={(v) => toggle("servicesEnabled", v)}
          L={L}
        >
          <TitleField initial={landing.servicesTitle} field="servicesTitle" label={L.sectionTitle} saveLabel={L.save} />
          <Link href="/business/dashboard/services" className="mt-4 inline-flex text-sm font-semibold text-primary-600 hover:underline">
            {L.servicesLink} →
          </Link>
        </Panel>

        <Panel
          icon={Star}
          title={L.highlightsName}
          description={L.highlightsDesc}
          count={landing.highlights.length}
          enabled={toggles.highlightsEnabled}
          onToggle={(v) => toggle("highlightsEnabled", v)}
          L={L}
        >
          <LandingHighlightsManager
            landingPageId={landing.id}
            sectionTitle={landing.highlightsTitle ?? ""}
            sectionEnabled={landing.highlightsEnabled}
            highlights={landing.highlights}
            embedded
          />
        </Panel>

        <Panel
          icon={Images}
          title={L.galleryName}
          description={L.galleryDesc}
          count={landing.galleryUrls.filter(Boolean).length}
          enabled={toggles.galleryEnabled}
          onToggle={(v) => toggle("galleryEnabled", v)}
          L={L}
        >
          <div className="space-y-5">
            <TitleField initial={landing.galleryTitle} field="galleryTitle" label={L.sectionTitle} saveLabel={L.save} />
            <ImageSlotsManager
              initialUrls={landing.galleryUrls}
              slotPrefix="gallery-"
              count={8}
              label={L.galleryPhotos}
              hint={L.galleryHint}
            />
          </div>
        </Panel>

        <Panel
          icon={Users}
          title={L.teamName}
          description={L.teamDesc}
          badge={L.auto}
          count={landing.counts.staff}
          enabled={toggles.teamEnabled}
          onToggle={(v) => toggle("teamEnabled", v)}
          L={L}
        >
          <Link href="/business/dashboard/staff" className="inline-flex text-sm font-semibold text-primary-600 hover:underline">
            {L.teamLink} →
          </Link>
        </Panel>

        <Panel
          icon={MessageSquareQuote}
          title={L.reviewsName}
          description={L.reviewsDesc}
          badge={L.auto}
          count={landing.counts.reviews}
          enabled={toggles.reviewsEnabled}
          onToggle={(v) => toggle("reviewsEnabled", v)}
          L={L}
        >
          <Link href="/business/dashboard/reviews" className="inline-flex text-sm font-semibold text-primary-600 hover:underline">
            {L.reviewsLink} →
          </Link>
        </Panel>
      </section>
    </div>
  );
}

/** A tiny drawing of the public site in one palette. */
/** A tiny sketch of each home page design in the chosen colours. */
function DesignMiniature({ design, theme }: { design: Design; theme: SiteThemeKey }) {
  const c = (k: Parameters<typeof themeColor>[1]) => themeColor(theme, k);
  if (design === "ATELIER")
    return (
      <div className="flex h-28 gap-2 px-3 pt-3" style={{ background: c("bg") }}>
        <span className="flex flex-1 flex-col gap-1 pt-2">
          <span className="h-[3px] w-6" style={{ background: c("gold") }} />
          <span className="h-2.5 w-full rounded-[2px]" style={{ background: c("ink") }} />
          <span className="h-2.5 w-4/5 rounded-[2px]" style={{ background: c("ink") }} />
          <span className="h-2.5 w-3/5 rounded-[2px]" style={{ background: c("gold"), opacity: 0.8 }} />
          <span className="mt-1.5 h-3 w-12 rounded-full" style={{ background: c("accent") }} />
        </span>
        <span className="relative w-[42%]">
          <span className="absolute inset-x-0 top-0 h-20 rounded-md" style={{ background: c("surface"), boxShadow: `inset 0 0 0 1px ${c("line")}` }} />
          <span className="absolute -left-2 top-12 h-9 w-9 rounded-md" style={{ background: c("gold"), opacity: 0.6, border: `2px solid ${c("bg")}` }} />
        </span>
      </div>
    );
  if (design === "SERENE")
    return (
      <div className="flex h-28 flex-col items-center gap-1.5 px-4 pt-3" style={{ background: c("surface") }}>
        <span className="h-1.5 w-24 rounded-full" style={{ background: c("ink"), opacity: 0.8 }} />
        <span className="h-1 w-16 rounded-full" style={{ background: c("muted"), opacity: 0.5 }} />
        <span className="mt-1 flex items-end gap-1.5">
          <span className="h-10 w-7 rounded-t-full" style={{ background: c("gold"), opacity: 0.55 }} />
          <span className="h-14 w-10 rounded-t-full" style={{ background: c("accent") }} />
          <span className="h-9 w-7 rounded-t-full" style={{ background: c("gold"), opacity: 0.55 }} />
        </span>
        <span className="-mx-4 mt-auto h-2.5 w-[calc(100%+2rem)]" style={{ background: c("accent") }} />
      </div>
    );
  if (design === "GLOSS")
    return (
      <div className="flex h-28 items-center justify-center gap-1.5 px-3" style={{ background: c("bg") }}>
        <span className="h-16 w-8 rounded-full" style={{ background: c("gold"), opacity: 0.6 }} />
        <span className="h-20 w-10 rounded-full" style={{ background: c("accent") }} />
        <span className="h-16 w-8 rounded-full" style={{ background: c("surface"), boxShadow: `inset 0 0 0 1px ${c("line")}` }} />
      </div>
    );
  if (design === "BARBER")
    return (
      <div className="relative h-28 overflow-hidden" style={{ background: c("deep") }}>
        <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: `repeating-linear-gradient(45deg, ${c("accent")} 0 5px, #f4efe6 5px 10px, #1e2a44 10px 15px, #f4efe6 15px 20px)` }} />
        <span className="absolute left-3 top-6 h-3.5 w-24 rounded-[1px]" style={{ background: c("deepInk") }} />
        <span className="absolute left-3 top-11 h-3.5 w-16 rounded-[1px]" style={{ background: c("deepInk") }} />
        <span className="absolute left-3 top-[4.25rem] h-4 w-14" style={{ background: c("accent") }} />
        <span className="absolute right-3 top-7 h-14 w-14 rounded-full border-2" style={{ borderColor: c("gold") }} />
        <span className="absolute inset-x-0 bottom-0 h-1.5" style={{ background: `repeating-linear-gradient(45deg, ${c("accent")} 0 5px, #f4efe6 5px 10px, #1e2a44 10px 15px, #f4efe6 15px 20px)` }} />
      </div>
    );
  if (design === "ZEN")
    return (
      <div className="flex h-28 items-center gap-3 px-4" style={{ background: c("bg") }}>
        <span className="flex flex-1 flex-col gap-1.5">
          <span className="h-1.5 w-full rounded-full" style={{ background: c("ink"), opacity: 0.7 }} />
          <span className="h-1.5 w-3/4 rounded-full" style={{ background: c("ink"), opacity: 0.7 }} />
          <span className="mt-2 h-3 w-12 rounded-full" style={{ background: c("deep") }} />
        </span>
        <span className="h-20 w-14 rounded-t-full" style={{ background: c("accent"), opacity: 0.75, outline: `1px solid ${c("accent")}`, outlineOffset: 3 }} />
      </div>
    );
  if (design === "ORIENT")
    return (
      <div className="flex h-28 flex-col items-center px-3 pt-2" style={{ background: c("bg") }}>
        <span className="flex items-end gap-1.5">
          <span className="h-10 w-7 rounded-t-full" style={{ background: c("surface"), boxShadow: `inset 0 0 0 1px ${c("line")}` }} />
          <span className="h-16 w-11 rounded-t-full" style={{ background: c("accent"), border: `2px solid ${c("card")}` }} />
          <span className="h-10 w-7 rounded-t-full" style={{ background: c("surface"), boxShadow: `inset 0 0 0 1px ${c("line")}` }} />
        </span>
        <span className="mt-1.5 h-2.5 w-14 rounded-full" style={{ background: c("accent") }} />
        <span className="-mx-3 mt-auto h-2 w-[calc(100%+1.5rem)]" style={{ background: c("deep") }} />
      </div>
    );
  if (design === "STUDIO")
    return (
      <div
        className="flex h-28 items-center gap-3 px-3"
        style={{ background: c("bg"), backgroundImage: `linear-gradient(${c("line")} 1px, transparent 1px), linear-gradient(90deg, ${c("line")} 1px, transparent 1px)`, backgroundSize: "14px 14px" }}
      >
        <span className="flex flex-1 flex-col gap-1.5">
          <span className="h-1 w-8" style={{ background: c("accent") }} />
          <span className="h-2.5 w-full rounded-[1px]" style={{ background: c("ink") }} />
          <span className="h-2.5 w-2/3 rounded-[1px]" style={{ background: c("ink") }} />
          <span className="mt-1 h-3.5 w-12 rounded-[2px]" style={{ background: c("ink") }} />
        </span>
        <span className="h-20 w-[42%] rounded-[3px]" style={{ background: c("accent"), opacity: 0.6 }} />
      </div>
    );
  if (design === "CLINIC")
    return (
      <div className="flex h-28 items-center gap-3 px-3" style={{ background: c("bg") }}>
        <span className="flex flex-1 flex-col gap-1.5">
          <span className="h-2 w-10 rounded-full" style={{ background: c("accent"), opacity: 0.3 }} />
          <span className="h-2.5 w-full rounded-sm" style={{ background: c("ink") }} />
          <span className="h-2.5 w-3/4 rounded-sm" style={{ background: c("ink") }} />
          <span className="mt-1 h-4 w-14 rounded-md" style={{ background: c("accent") }} />
        </span>
        <span className="relative h-20 w-[42%] rounded-xl" style={{ background: c("surface"), boxShadow: `inset 0 0 0 1px ${c("line")}` }}>
          <span className="absolute -bottom-1 -left-2 h-5 w-12 rounded-md" style={{ background: c("card"), boxShadow: `0 0 0 1px ${c("line")}` }} />
        </span>
      </div>
    );
  if (design === "PRO")
    return (
      <div className="flex h-28 flex-col" style={{ background: c("deep") }}>
        <span className="flex flex-1 gap-3 px-3 pt-3">
          <span className="flex flex-1 flex-col gap-1.5">
            <span className="h-2.5 w-full rounded-sm" style={{ background: c("deepInk") }} />
            <span className="h-2.5 w-2/3 rounded-sm" style={{ background: c("deepInk") }} />
            <span className="mt-1 h-3.5 w-12 rounded-sm" style={{ background: c("gold") }} />
          </span>
          <span className="flex w-[38%] items-end gap-1.5 pb-2">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-5 flex-1 border-t" style={{ borderColor: c("deepInk") }} />
            ))}
          </span>
        </span>
        <span className="mx-3 h-8 rounded-t-md" style={{ background: c("accent"), opacity: 0.7 }} />
      </div>
    );
  if (design === "MAGAZINE")
    return (
      <div className="relative h-28 overflow-hidden p-1.5" style={{ background: c("bg") }}>
        <span className="relative block h-full overflow-hidden" style={{ background: c("deep") }}>
          <span className="absolute inset-x-2 top-2 h-5" style={{ background: c("deepInk"), opacity: 0.9 }} />
          <span className="absolute left-2 top-9 h-px w-[calc(100%-1rem)]" style={{ background: c("deepInk"), opacity: 0.5 }} />
          <span className="absolute bottom-3 left-2 h-2 w-16" style={{ background: c("deepInk") }} />
          <span className="absolute bottom-6 left-2 h-2 w-20" style={{ background: c("deepInk") }} />
          <span className="absolute bottom-3 right-2 flex w-8 flex-col gap-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-1 w-full" style={{ background: c("accent") }} />
            ))}
          </span>
        </span>
      </div>
    );
  if (design === "BRUTAL")
    return (
      <div className="relative h-28 overflow-hidden" style={{ background: c("bg") }}>
        <span className="absolute left-2 top-4 h-4 w-24" style={{ background: c("ink") }} />
        <span className="absolute left-2 top-10 h-4 w-16" style={{ background: c("accent"), border: `2px solid ${c("ink")}` }} />
        <span className="absolute left-2 top-[4.4rem] h-5 w-14" style={{ background: c("ink"), boxShadow: `3px 3px 0 ${c("accent")}` }} />
        <span className="absolute right-3 top-3 h-20 w-16 rotate-3" style={{ background: c("surface"), border: `3px solid ${c("ink")}`, boxShadow: `5px 5px 0 ${c("ink")}` }} />
        <span className="absolute right-14 top-1 h-8 w-8 rounded-full" style={{ background: c("accent"), border: `2px solid ${c("ink")}` }} />
      </div>
    );
  if (design === "NEON")
    return (
      <div className="relative h-28 overflow-hidden" style={{ background: c("bg") }}>
        <span className="absolute -left-4 -top-4 h-20 w-20 rounded-full blur-xl" style={{ background: c("accent"), opacity: 0.6 }} />
        <span className="absolute -bottom-6 right-6 h-20 w-20 rounded-full blur-xl" style={{ background: c("gold"), opacity: 0.5 }} />
        <span className="absolute left-3 top-6 h-3 w-24 rounded-sm" style={{ background: c("ink"), boxShadow: `0 0 10px ${c("accent")}` }} />
        <span className="absolute left-3 top-11 h-3 w-16 rounded-sm" style={{ background: c("ink"), boxShadow: `0 0 10px ${c("accent")}` }} />
        <span className="absolute left-3 top-[4.3rem] h-4 w-14 rounded-full" style={{ background: c("accent"), boxShadow: `0 0 12px ${c("accent")}` }} />
        <span className="absolute right-3 top-3 h-20 w-14 rounded-xl" style={{ border: `2px solid ${c("accent")}`, boxShadow: `0 0 12px ${c("accent")}` }} />
      </div>
    );
  if (design === "BENTO")
    return (
      <div className="grid h-28 grid-cols-4 grid-rows-3 gap-1 p-1.5" style={{ background: c("bg") }}>
        <span className="col-span-2 row-span-2 rounded-lg" style={{ background: c("card"), boxShadow: `inset 0 0 0 1px ${c("line")}` }} />
        <span className="col-span-2 row-span-2 rounded-lg" style={{ background: c("surface") }} />
        <span className="rounded-lg" style={{ background: c("accent") }} />
        <span className="rounded-lg" style={{ background: c("deep") }} />
        <span className="rounded-lg" style={{ background: c("card"), boxShadow: `inset 0 0 0 1px ${c("line")}` }} />
        <span className="rounded-lg" style={{ background: c("gold"), opacity: 0.6 }} />
      </div>
    );
  if (design === "WAVE")
    return (
      <div className="relative h-28 overflow-hidden" style={{ background: `linear-gradient(${c("deep")}, ${c("accent")})` }}>
        <span className="absolute left-1/2 top-6 h-2.5 w-24 -translate-x-1/2 rounded-full" style={{ background: c("deepInk") }} />
        <span className="absolute left-1/2 top-10 h-2.5 w-16 -translate-x-1/2 rounded-full" style={{ background: c("deepInk") }} />
        <span className="absolute left-1/2 top-[3.8rem] h-4 w-14 -translate-x-1/2 rounded-full" style={{ background: c("gold") }} />
        {[12, 30, 78].map((l, i) => (
          <span key={l} className="absolute h-2 w-2 rounded-full border" style={{ left: `${l}%`, top: `${30 + i * 18}%`, borderColor: c("deepInk") }} />
        ))}
        <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-4 w-full" aria-hidden>
          <path d="M0 5C15 0 35 0 50 5s35 5 50 0v5H0Z" fill={c("bg")} />
        </svg>
      </div>
    );
  if (design === "SPLIT")
    return (
      <div className="flex h-28" style={{ background: c("bg") }}>
        <span className="w-[45%]" style={{ background: c("accent"), opacity: 0.75 }} />
        <span className="flex flex-1 flex-col justify-center gap-1.5 px-3">
          <span className="h-1.5 w-8 rounded-full" style={{ background: c("accent") }} />
          <span className="h-2.5 w-full rounded-sm" style={{ background: c("ink") }} />
          <span className="h-2.5 w-2/3 rounded-sm" style={{ background: c("ink") }} />
          <span className="mt-1 h-4 w-14 rounded-full" style={{ background: c("accent") }} />
          <span className="mt-1 h-px w-full" style={{ background: c("line") }} />
          <span className="h-px w-full" style={{ background: c("line") }} />
        </span>
      </div>
    );
  if (design === "COLLAGE")
    return (
      <div className="relative h-28 overflow-hidden" style={{ background: c("bg"), backgroundImage: `radial-gradient(${c("line")} 1px, transparent 1px)`, backgroundSize: "8px 8px" }}>
        <span className="absolute left-3 top-6 h-2.5 w-20 rounded-full" style={{ background: c("ink") }} />
        <span className="absolute left-3 top-10 h-2.5 w-14 rounded-full" style={{ background: c("ink") }} />
        <span className="absolute left-3 top-16 h-4 w-14 -rotate-2 rounded" style={{ background: c("accent") }} />
        <span className="absolute right-12 top-3 h-14 w-12 -rotate-6 bg-white p-1 pb-3 shadow">
          <span className="block h-full w-full" style={{ background: c("surface") }} />
        </span>
        <span className="absolute right-2 top-9 h-14 w-12 rotate-6 bg-white p-1 pb-3 shadow">
          <span className="block h-full w-full" style={{ background: c("accent"), opacity: 0.6 }} />
        </span>
        <span className="absolute bottom-2 left-24 h-6 w-7 rotate-3 bg-[#fff3a8] shadow" />
      </div>
    );
  if (design === "SPORT")
    return (
      <div className="relative h-28 overflow-hidden" style={{ background: c("deep") }}>
        <span className="absolute -right-4 top-0 h-full w-10 -skew-x-12" style={{ background: c("accent") }} />
        <span className="absolute left-3 top-5 h-4 w-24 -skew-x-12" style={{ background: c("deepInk") }} />
        <span className="absolute left-3 top-11 h-4 w-16 -skew-x-12" style={{ background: c("deepInk") }} />
        <span className="absolute left-3 top-[4.4rem] h-3.5 w-12" style={{ background: c("accent") }} />
        <span className="absolute inset-x-0 bottom-0 h-3" style={{ background: c("accent") }} />
      </div>
    );
  if (design === "SHOP")
    return (
      <div className="flex h-28 flex-col" style={{ background: c("bg") }}>
        <span className="h-2 w-full" style={{ background: c("deep") }} />
        <span className="flex flex-1 gap-1.5 p-2">
          <span className="relative flex-[2] rounded-md" style={{ background: c("accent"), opacity: 0.8 }}>
            <span className="absolute bottom-2 left-2 h-2 w-12 rounded-full" style={{ background: c("card") }} />
          </span>
          <span className="flex flex-1 flex-col gap-1.5">
            <span className="flex-1 rounded-md" style={{ background: c("gold"), opacity: 0.6 }} />
            <span className="flex-1 rounded-md" style={{ background: c("surface"), boxShadow: `inset 0 0 0 1px ${c("line")}` }} />
          </span>
        </span>
        <span className="flex gap-1.5 px-2 pb-2">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-5 flex-1 rounded-sm" style={{ background: c("card"), boxShadow: `inset 0 0 0 1px ${c("line")}` }} />
          ))}
        </span>
      </div>
    );
  if (design === "PLAYFUL")
    return (
      <div className="relative h-28 overflow-hidden" style={{ background: c("bg") }}>
        <span className="absolute left-3 top-6 h-2.5 w-20 rounded-full" style={{ background: c("ink") }} />
        <span className="absolute left-3 top-10 h-2.5 w-14 rounded-full" style={{ background: c("ink") }} />
        <span className="absolute left-3 top-16 h-4 w-14 rounded-full" style={{ background: c("accent") }} />
        <span className="absolute right-3 top-3 h-20 w-20" style={{ background: c("accent"), opacity: 0.75, borderRadius: "60% 40% 55% 45% / 50% 60% 40% 50%" }} />
        <span className="absolute right-14 top-14 h-9 w-9" style={{ background: c("gold"), borderRadius: "45% 55% 40% 60% / 55% 45% 60% 40%", border: `2px solid ${c("bg")}` }} />
        <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-3 w-full" aria-hidden>
          <path d="M0 5C15 10 30 0 50 4s35 6 50 0v6H0Z" fill={c("surface")} />
        </svg>
      </div>
    );
  return (
    <div className="relative h-28 overflow-hidden" style={{ background: c("deep") }}>
      <span className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${c("deep")} 35%, ${c("accent")} 140%)` }} />
      <span className="absolute left-4 top-6 h-2 w-24 rounded-full" style={{ background: c("deepInk") }} />
      <span className="absolute left-4 top-10 h-2 w-16 rounded-full" style={{ background: c("deepInk"), opacity: 0.7 }} />
      <span className="absolute left-4 top-16 h-4 w-16 rounded-full" style={{ background: c("accent") }} />
      <span className="absolute inset-x-4 bottom-0 h-4 rounded-t-lg" style={{ background: c("card") }} />
    </div>
  );
}

function ThemeMiniature({ theme }: { theme: SiteThemeKey }) {
  const c = (k: Parameters<typeof themeColor>[1]) => themeColor(theme, k);
  return (
    <div className="relative h-28 overflow-hidden" style={{ background: c("bg") }}>
      <div className="flex h-4 items-center justify-between px-2" style={{ background: c("deep") }}>
        <span className="h-1 w-6 rounded-full" style={{ background: c("gold") }} />
        <span className="h-1 w-4 rounded-full opacity-50" style={{ background: c("deepInk") }} />
      </div>
      <div className="absolute right-0 top-4 h-full w-[42%]" style={{ background: c("surface") }} />
      <div className="relative flex gap-2 px-2.5 pt-3">
        <div className="flex-1 space-y-1.5 pt-1">
          <span className="block h-[3px] w-7 rounded-full" style={{ background: c("gold") }} />
          <span className="block h-2 w-full rounded-sm" style={{ background: c("ink") }} />
          <span className="block h-2 w-3/4 rounded-sm" style={{ background: c("ink") }} />
          <span className="block h-1 w-full rounded-full opacity-40" style={{ background: c("muted") }} />
          <span className="mt-2 block h-3.5 w-12 rounded-full" style={{ background: c("accent") }} />
        </div>
        <div
          className="h-[4.25rem] w-11 rounded-b-md rounded-t-full"
          style={{ background: `linear-gradient(160deg, ${c("accent")}, ${c("gold")})`, opacity: 0.85 }}
        />
      </div>
    </div>
  );
}

function Panel({
  icon: Icon,
  title,
  description,
  badge,
  count,
  enabled,
  onToggle,
  defaultOpen = false,
  L,
  children,
}: {
  icon: typeof Star;
  title: string;
  description: string;
  badge?: string;
  count?: number;
  enabled?: boolean;
  onToggle?: (v: boolean) => void;
  defaultOpen?: boolean;
  L?: ReturnType<typeof landingEditorStrings>;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const off = enabled === false;
  return (
    <div className={`overflow-hidden rounded-3xl border bg-white transition-shadow ${open ? "border-ink-100 shadow-card" : "border-ink-100"}`}>
      <div className="flex items-center gap-3 p-4 sm:gap-4 sm:p-5">
        <button type="button" onClick={() => setOpen((v) => !v)} className="flex min-w-0 flex-1 items-center gap-3 text-left sm:gap-4">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors ${
              off ? "bg-mist-100 text-ink-400" : "bg-primary-50 text-primary-600"
            }`}
          >
            <Icon className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-2">
              <span className={`font-semibold ${off ? "text-ink-400" : "text-ink-900"}`}>{title}</span>
              {badge && <span className="rounded-full bg-mist-100 px-2 py-0.5 text-[10px] font-semibold text-ink-700">{badge}</span>}
              {count !== undefined && count > 0 && L && (
                <span className="text-xs text-ink-400">
                  · {count} {L.items}
                </span>
              )}
            </span>
            <span className="mt-0.5 block text-xs text-ink-400 sm:text-sm">{description}</span>
          </span>
          <ChevronDown className={`h-5 w-5 shrink-0 text-ink-400 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        {onToggle && (
          <button
            type="button"
            role="switch"
            aria-checked={!!enabled}
            aria-label={enabled ? L?.shown : L?.hidden}
            title={enabled ? L?.shown : L?.hidden}
            onClick={() => onToggle(!enabled)}
            className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${enabled ? "bg-primary-500" : "bg-ink-100"}`}
          >
            <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${enabled ? "left-6" : "left-1"}`} />
          </button>
        )}
      </div>
      {open && <div className={`border-t border-ink-100 p-4 sm:p-6 ${off ? "opacity-60" : ""}`}>{children}</div>}
    </div>
  );
}

function TitleField({
  initial,
  field,
  label,
  saveLabel,
}: {
  initial: string | null;
  field: "servicesTitle" | "galleryTitle";
  label: string;
  saveLabel: string;
}) {
  const [value, setValue] = useState(initial ?? "");
  const [state, setState] = useState<"idle" | "saving" | "saved">("idle");
  async function save() {
    setState("saving");
    await putLanding({ [field]: value });
    setState("saved");
    setTimeout(() => setState("idle"), 1800);
  }
  return (
    <div>
      <label className="label">{label}</label>
      <div className="flex gap-2">
        <input className="input flex-1" value={value} maxLength={150} onChange={(e) => setValue(e.target.value)} />
        <button type="button" onClick={save} disabled={state === "saving"} className="btn-outline shrink-0 !px-4 text-sm">
          {state === "saving" ? <Loader2 className="h-4 w-4 animate-spin" /> : state === "saved" ? <Check className="h-4 w-4" /> : null}
          {saveLabel}
        </button>
      </div>
    </div>
  );
}
