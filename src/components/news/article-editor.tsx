"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, ExternalLink, ImagePlus, Loader2, Star, Trash2, X } from "lucide-react";
import { slugify } from "@/lib/slugify";
import { articleStrings } from "@/lib/article-strings";
import { RichEditor, uploadArticleImage } from "@/components/news/rich-editor";
import { SeoPanel } from "@/components/news/seo-panel";

export type EditorArticle = {
  id: string | null;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageId: string | null;
  coverAlt: string;
  categoryId: string | null;
  tags: string[];
  status: "DRAFT" | "PUBLISHED";
  publishAt: string | null;
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
  focusKeyword: string;
};

type Cat = { id: string; name: string; parentId: string | null };

const EMPTY_DOC = JSON.stringify({ type: "doc", content: [{ type: "paragraph" }] });

function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

function Box({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl bg-white p-5 ring-1 ring-ink-100">
      <h3 className="text-sm font-bold uppercase tracking-wide text-ink-500">{title}</h3>
      <div className="mt-3">{children}</div>
    </section>
  );
}

/** Writing a News article: title, address, the text with a WordPress-like
 * toolbar, and beside it publishing, cover photo, category, tags, summary
 * and the SEO checks. */
export function ArticleEditor({
  locale,
  salonSlug,
  initial,
  categories: initialCats,
  knownTags,
}: {
  locale: string;
  salonSlug: string;
  initial: EditorArticle | null;
  categories: Cat[];
  knownTags: string[];
}) {
  const S = articleStrings(locale);
  const router = useRouter();
  const [a, setA] = useState<EditorArticle>(
    initial ?? {
      id: null,
      title: "",
      slug: "",
      excerpt: "",
      content: EMPTY_DOC,
      coverImageId: null,
      coverAlt: "",
      categoryId: null,
      tags: [],
      status: "DRAFT",
      publishAt: null,
      featured: false,
      seoTitle: "",
      seoDescription: "",
      focusKeyword: "",
    },
  );
  const [slugTouched, setSlugTouched] = useState(!!initial?.slug);
  const [cats, setCats] = useState(initialCats);
  const [newCat, setNewCat] = useState<string | null>(null);
  const [tagInput, setTagInput] = useState("");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [coverBusy, setCoverBusy] = useState(false);
  const [schedule, setSchedule] = useState(toLocalInput(initial?.publishAt ?? null));
  const coverInput = useRef<HTMLInputElement>(null);

  const set = <K extends keyof EditorArticle>(k: K, v: EditorArticle[K]) => {
    setA((x) => ({ ...x, [k]: v }));
    setDirty(true);
  };

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const slug = slugTouched ? a.slug : slugify(a.title).slice(0, 120);
  const future = schedule && new Date(schedule).getTime() > Date.now() + 60_000;
  const live = a.status === "PUBLISHED" && !(a.publishAt && new Date(a.publishAt).getTime() > Date.now());
  const mains = cats.filter((c) => !c.parentId);
  const tagSuggestions = useMemo(() => {
    const q = slugify(tagInput);
    return q ? knownTags.filter((t) => slugify(t).includes(q) && !a.tags.includes(t)).slice(0, 6) : [];
  }, [tagInput, knownTags, a.tags]);

  async function save(status: "DRAFT" | "PUBLISHED") {
    if (!a.title.trim()) return setError(S.errTitle);
    setError(null);
    setSaving(true);
    const publishAt = status === "PUBLISHED" ? (schedule ? new Date(schedule).toISOString() : a.status === "PUBLISHED" && a.publishAt ? a.publishAt : new Date().toISOString()) : schedule ? new Date(schedule).toISOString() : null;
    const res = await fetch(a.id ? `/api/business/articles/${a.id}` : "/api/business/articles", {
      method: a.id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...a, slug, status, publishAt }),
    }).catch(() => null);
    const data = res?.ok ? await res.json().catch(() => null) : null;
    setSaving(false);
    if (!data?.id) return setError(res?.status === 400 ? S.errTitle : S.errSave);
    setA((x) => ({ ...x, id: data.id, slug: data.slug, status: data.status, publishAt: data.publishAt }));
    setSlugTouched(true);
    setSchedule(toLocalInput(data.publishAt));
    setDirty(false);
    setSavedAt(Date.now());
    if (!a.id) router.replace(`/${locale}/business/dashboard/news/${data.id}`);
    router.refresh();
  }

  async function remove() {
    if (!a.id || !window.confirm(S.confirmDelete)) return;
    await fetch(`/api/business/articles/${a.id}`, { method: "DELETE" });
    setDirty(false);
    router.push(`/${locale}/business/dashboard/news`);
    router.refresh();
  }

  async function addCover(files: FileList | null) {
    const f = files?.[0];
    if (!f) return;
    setCoverBusy(true);
    const url = await uploadArticleImage(f);
    setCoverBusy(false);
    if (!url) return setError(S.errImage);
    set("coverImageId", url.split("/").pop() ?? null);
  }

  async function addCategory() {
    const name = (newCat ?? "").trim();
    if (!name) return setNewCat(null);
    const res = await fetch("/api/business/article-categories", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name }) }).catch(() => null);
    const c = res?.ok ? await res.json().catch(() => null) : null;
    if (c?.id) {
      setCats((x) => [...x, c]);
      set("categoryId", c.id);
    }
    setNewCat(null);
  }

  function addTag(raw: string) {
    const t = raw.replace(/[,#]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
    if (t && !a.tags.some((x) => slugify(x) === slugify(t)) && a.tags.length < 20) set("tags", [...a.tags, t]);
    setTagInput("");
  }

  const siteUrl = `/site/${salonSlug}/news/${slug}?locale=${locale}`;

  return (
    <div className="pb-24">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <a href={`/${locale}/business/dashboard/news`} className="inline-flex items-center gap-2 text-sm font-semibold text-ink-600 hover:text-ink-900">
          <ArrowLeft className="h-4 w-4" /> {S.back}
        </a>
        <span className="text-xs font-semibold text-ink-500">
          {saving ? S.saving : dirty ? S.unsaved : savedAt ? (
            <span className="inline-flex items-center gap-1 text-emerald-700">
              <Check className="h-3.5 w-3.5" /> {S.saved}
            </span>
          ) : null}
        </span>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0 space-y-4">
          <input
            value={a.title}
            onChange={(e) => set("title", e.target.value)}
            maxLength={200}
            placeholder={S.titlePh}
            className="w-full rounded-3xl border-0 bg-white px-5 py-4 font-serif text-2xl font-semibold text-ink-900 ring-1 ring-ink-100 placeholder:text-ink-300 focus:ring-2 focus:ring-primary-300 sm:text-3xl"
          />
          <label className="flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm ring-1 ring-ink-100">
            <span className="shrink-0 font-semibold text-ink-500">{S.slugLabel}:</span>
            <span className="hidden shrink-0 text-ink-400 sm:inline">…/news/</span>
            <input
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                set("slug", slugify(e.target.value.replace(/\s/g, "-")).slice(0, 120) || e.target.value.toLowerCase());
              }}
              className="min-w-0 flex-1 border-0 bg-transparent p-0 text-sm text-primary-700 focus:ring-0"
            />
          </label>
          <RichEditor initial={a.content} onChange={(json) => set("content", json)} S={S} onError={setError} />
        </div>

        <aside className="space-y-4">
          <Box title={S.publishBox}>
            <p className="flex items-center gap-2 text-sm">
              <span className="text-ink-500">{S.statusLabel}:</span>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${live ? "bg-emerald-100 text-emerald-800" : a.status === "PUBLISHED" ? "bg-amber-100 text-amber-800" : "bg-ink-100 text-ink-700"}`}>
                {live ? S.published : a.status === "PUBLISHED" ? S.scheduled : S.draft}
              </span>
            </p>
            <label className="mt-3 block text-sm">
              <span className="font-semibold text-ink-700">{S.scheduleAt}</span>
              <input type="datetime-local" value={schedule} onChange={(e) => (setSchedule(e.target.value), setDirty(true))} className="input mt-1" />
              <span className="mt-1 block text-xs text-ink-500">{S.scheduleHint}</span>
            </label>
            <label className="mt-3 flex items-start gap-2 text-sm text-ink-700">
              <input type="checkbox" checked={a.featured} onChange={(e) => set("featured", e.target.checked)} className="mt-0.5 rounded" />
              <span className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5 shrink-0 text-amber-500" /> {S.featured}
              </span>
            </label>
            {error && <p className="mt-3 text-sm font-semibold text-red-600">{error}</p>}
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => save("PUBLISHED")} disabled={saving} className="btn-primary flex-1 justify-center">
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                {future ? S.schedule : a.status === "PUBLISHED" ? S.update : S.publish}
              </button>
              <button type="button" onClick={() => save("DRAFT")} disabled={saving} className="rounded-full px-4 py-2.5 text-sm font-semibold text-ink-700 ring-1 ring-ink-200 hover:bg-mist-50">
                {a.status === "PUBLISHED" ? S.unpublish : S.saveDraft}
              </button>
            </div>
            {a.id && (
              <div className="mt-4 flex items-center justify-between border-t border-ink-100 pt-3 text-sm">
                <a href={siteUrl} target="_blank" className="inline-flex items-center gap-1.5 font-semibold text-primary-700 hover:underline">
                  <ExternalLink className="h-4 w-4" /> {S.viewOnSite}
                </a>
                <button type="button" onClick={remove} className="inline-flex items-center gap-1 font-semibold text-red-600 hover:underline">
                  <Trash2 className="h-4 w-4" /> {S.delete}
                </button>
              </div>
            )}
          </Box>

          <Box title={S.coverTitle}>
            <input ref={coverInput} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => (addCover(e.target.files), (e.target.value = ""))} />
            {a.coverImageId ? (
              <div className="space-y-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/api/articles/images/${a.coverImageId}`} alt={a.coverAlt} className="aspect-[16/9] w-full rounded-2xl object-cover" />
                <div className="flex gap-3 text-sm font-semibold">
                  <button type="button" onClick={() => coverInput.current?.click()} className="text-primary-700 hover:underline">
                    {S.coverChange}
                  </button>
                  <button type="button" onClick={() => set("coverImageId", null)} className="text-red-600 hover:underline">
                    {S.coverRemove}
                  </button>
                </div>
                <input value={a.coverAlt} onChange={(e) => set("coverAlt", e.target.value)} maxLength={200} placeholder={S.coverAlt} className="input" />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => coverInput.current?.click()}
                disabled={coverBusy}
                className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-ink-200 text-sm font-semibold text-ink-600 hover:border-primary-300 hover:bg-primary-50/40"
              >
                {coverBusy ? <Loader2 className="h-6 w-6 animate-spin" /> : <ImagePlus className="h-6 w-6 text-primary-500" />}
                {coverBusy ? S.uploading : S.coverAdd}
              </button>
            )}
            <p className="mt-2 text-xs text-ink-500">{S.coverHint}</p>
          </Box>

          <Box title={S.categoryBox}>
            <div className="max-h-64 space-y-1 overflow-y-auto">
              <label className="flex items-center gap-2 rounded-lg px-1 py-1 text-sm text-ink-600">
                <input type="radio" name="cat" checked={!a.categoryId} onChange={() => set("categoryId", null)} />
                {S.noCategory}
              </label>
              {mains.map((m) => (
                <div key={m.id}>
                  <label className="flex items-center gap-2 rounded-lg px-1 py-1 text-sm font-semibold text-ink-800">
                    <input type="radio" name="cat" checked={a.categoryId === m.id} onChange={() => set("categoryId", m.id)} />
                    {m.name}
                  </label>
                  {cats
                    .filter((c) => c.parentId === m.id)
                    .map((c) => (
                      <label key={c.id} className="ml-6 flex items-center gap-2 rounded-lg px-1 py-1 text-sm text-ink-700">
                        <input type="radio" name="cat" checked={a.categoryId === c.id} onChange={() => set("categoryId", c.id)} />
                        {c.name}
                      </label>
                    ))}
                </div>
              ))}
            </div>
            {newCat === null ? (
              <button type="button" onClick={() => setNewCat("")} className="mt-2 text-sm font-semibold text-primary-700 hover:underline">
                {S.newCategory}
              </button>
            ) : (
              <div className="mt-2 flex gap-2">
                <input autoFocus value={newCat} onChange={(e) => setNewCat(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addCategory())} maxLength={80} placeholder={S.catNamePh} className="input flex-1" />
                <button type="button" onClick={addCategory} className="rounded-full bg-primary-700 px-3 text-sm font-semibold text-white">
                  {S.add}
                </button>
              </div>
            )}
          </Box>

          <Box title={S.tagsBox}>
            <div className="flex flex-wrap gap-1.5">
              {a.tags.map((t) => (
                <span key={t} className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-800">
                  #{t}
                  <button type="button" onClick={() => set("tags", a.tags.filter((x) => x !== t))} aria-label={S.delete}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
            <input
              value={tagInput}
              onChange={(e) => (e.target.value.endsWith(",") ? addTag(e.target.value) : setTagInput(e.target.value))}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag(tagInput))}
              onBlur={() => tagInput.trim() && addTag(tagInput)}
              placeholder={S.tagsPh}
              className="input mt-2"
            />
            {tagSuggestions.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1">
                {tagSuggestions.map((t) => (
                  <button key={t} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => addTag(t)} className="rounded-full bg-mist-100 px-2.5 py-1 text-xs text-ink-700 hover:bg-mist-200">
                    + {t}
                  </button>
                ))}
              </div>
            )}
          </Box>

          <Box title={S.excerptBox}>
            <textarea value={a.excerpt} onChange={(e) => set("excerpt", e.target.value)} maxLength={300} rows={3} placeholder={S.excerptPh} className="input" />
          </Box>

          <SeoPanel locale={locale} article={{ ...a, slug }} salonSlug={salonSlug} onChange={(k, v) => set(k, v)} />
        </aside>
      </div>
    </div>
  );
}
