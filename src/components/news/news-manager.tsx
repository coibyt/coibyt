"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ExternalLink, FileText, FolderTree, Newspaper, PenLine, Plus, Search, Star, Trash2 } from "lucide-react";
import { articleStrings, type ArticleStrings } from "@/lib/article-strings";
import { slugify } from "@/lib/slugify";

type Row = { id: string; title: string; slug: string; status: string; publishAt: string | null; updatedAt: string; wordCount: number; coverImageId: string | null; featured: boolean; categoryId: string | null };
type Cat = { id: string; name: string; slug: string; parentId: string | null; description: string | null; count: number };

function statusOf(r: Row) {
  if (r.status !== "PUBLISHED") return "draft" as const;
  return r.publishAt && new Date(r.publishAt).getTime() > Date.now() ? ("scheduled" as const) : ("published" as const);
}

const BADGE = { published: "bg-emerald-100 text-emerald-800", scheduled: "bg-amber-100 text-amber-800", draft: "bg-ink-100 text-ink-700" };

function Categories({ S, cats, setCats, canEdit }: { S: ArticleStrings; cats: Cat[]; setCats: (f: (c: Cat[]) => Cat[]) => void; canEdit: boolean }) {
  const [adding, setAdding] = useState<{ parentId: string | null; name: string; description: string } | null>(null);
  const [editing, setEditing] = useState<{ id: string; name: string; description: string } | null>(null);
  const mains = cats.filter((c) => !c.parentId);

  async function add() {
    if (!adding?.name.trim()) return setAdding(null);
    const res = await fetch("/api/business/article-categories", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(adding) }).catch(() => null);
    const c = res?.ok ? await res.json().catch(() => null) : null;
    if (c?.id) setCats((x) => [...x, { ...c, count: 0 }]);
    setAdding(null);
  }
  async function saveEdit() {
    if (!editing?.name.trim()) return setEditing(null);
    const res = await fetch(`/api/business/article-categories/${editing.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: editing.name, description: editing.description }) }).catch(() => null);
    const c = res?.ok ? await res.json().catch(() => null) : null;
    if (c?.id) setCats((x) => x.map((y) => (y.id === c.id ? { ...y, ...c } : y)));
    setEditing(null);
  }
  async function remove(id: string) {
    if (!window.confirm(S.confirmDeleteCat)) return;
    await fetch(`/api/business/article-categories/${id}`, { method: "DELETE" });
    setCats((x) => x.filter((c) => c.id !== id).map((c) => (c.parentId === id ? { ...c, parentId: null } : c)));
  }

  const form = (
    <div className="mt-3 space-y-2 rounded-2xl bg-mist-50 p-3">
      <input autoFocus value={adding?.name ?? ""} onChange={(e) => setAdding((a) => a && { ...a, name: e.target.value })} onKeyDown={(e) => e.key === "Enter" && add()} maxLength={80} placeholder={S.catNamePh} className="input" />
      <input value={adding?.description ?? ""} onChange={(e) => setAdding((a) => a && { ...a, description: e.target.value })} maxLength={300} placeholder={S.catDescPh} className="input" />
      <div className="flex gap-2">
        <button type="button" onClick={add} className="btn-primary !px-5">
          {S.add}
        </button>
        <button type="button" onClick={() => setAdding(null)} className="rounded-full px-4 text-sm font-semibold text-ink-600">
          {S.cancel}
        </button>
      </div>
    </div>
  );

  const row = (c: Cat, sub: boolean) =>
    editing?.id === c.id ? (
      <div key={c.id} className={`space-y-2 rounded-2xl bg-mist-50 p-3 ${sub ? "ml-6" : ""}`}>
        <input autoFocus value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} maxLength={80} className="input" />
        <input value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} maxLength={300} placeholder={S.catDescPh} className="input" />
        <div className="flex gap-2">
          <button type="button" onClick={saveEdit} className="btn-primary !px-5">
            {S.save}
          </button>
          <button type="button" onClick={() => setEditing(null)} className="rounded-full px-4 text-sm font-semibold text-ink-600">
            {S.cancel}
          </button>
        </div>
      </div>
    ) : (
      <div key={c.id} className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 ${sub ? "ml-6 bg-white ring-1 ring-ink-100" : "bg-primary-50/60"}`}>
        <div className="min-w-0 flex-1">
          <p className={`truncate ${sub ? "text-sm text-ink-800" : "font-bold text-ink-900"}`}>{c.name}</p>
          <p className="truncate text-xs text-ink-500">
            /{c.slug} · {c.count} {S.articlesCount}
          </p>
        </div>
        {canEdit && (
          <>
            <button type="button" onClick={() => setEditing({ id: c.id, name: c.name, description: c.description ?? "" })} className="rounded-full p-2 text-ink-500 hover:bg-white hover:text-ink-900" aria-label={S.rename}>
              <PenLine className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => remove(c.id)} className="rounded-full p-2 text-ink-400 hover:bg-red-50 hover:text-red-600" aria-label={S.delete}>
              <Trash2 className="h-4 w-4" />
            </button>
          </>
        )}
      </div>
    );

  return (
    <div className="rounded-3xl bg-white p-5 ring-1 ring-ink-100 sm:p-6">
      <p className="text-sm text-ink-500">{S.catHint}</p>
      {mains.length === 0 && <p className="mt-4 text-sm text-ink-500">{S.noCategories}</p>}
      <div className="mt-4 space-y-4">
        {mains.map((m) => (
          <div key={m.id} className="space-y-2">
            {row(m, false)}
            {cats.filter((c) => c.parentId === m.id).map((c) => row(c, true))}
            {canEdit &&
              (adding?.parentId === m.id ? (
                <div className="ml-6">{form}</div>
              ) : (
                <button type="button" onClick={() => setAdding({ parentId: m.id, name: "", description: "" })} className="ml-6 inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:underline">
                  <Plus className="h-3.5 w-3.5" /> {S.addSub}
                </button>
              ))}
          </div>
        ))}
      </div>
      {canEdit &&
        (adding && adding.parentId === null ? (
          form
        ) : (
          <button type="button" onClick={() => setAdding({ parentId: null, name: "", description: "" })} className="btn-primary mt-5">
            <Plus className="h-4 w-4" /> {S.addMain}
          </button>
        ))}
    </div>
  );
}

/** Dashboard News: the article list (status, category filter, search) and
 * the category manager. */
export function NewsManager({
  locale,
  canEdit,
  salonSlug,
  initialTab,
  articles,
  categories,
}: {
  locale: string;
  canEdit: boolean;
  salonSlug: string;
  initialTab: "articles" | "categories";
  articles: Row[];
  categories: Cat[];
}) {
  const S = articleStrings(locale);
  const router = useRouter();
  const [tab, setTab] = useState(initialTab);
  const [rows, setRows] = useState(articles);
  const [cats, setCats] = useState(categories);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [filter, setFilter] = useState<"" | "published" | "scheduled" | "draft">("");
  const catName = (id: string | null) => cats.find((c) => c.id === id)?.name;
  const counts = useMemo(() => ({ published: rows.filter((r) => statusOf(r) === "published").length, scheduled: rows.filter((r) => statusOf(r) === "scheduled").length, draft: rows.filter((r) => statusOf(r) === "draft").length }), [rows]);

  const shown = rows.filter((r) => {
    if (filter && statusOf(r) !== filter) return false;
    if (cat && r.categoryId !== cat && cats.find((c) => c.id === r.categoryId)?.parentId !== cat) return false;
    return !q || slugify(r.title).includes(slugify(q));
  });
  const fmt = new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB", { day: "numeric", month: "short", year: "numeric" });

  async function remove(id: string) {
    if (!window.confirm(S.confirmDelete)) return;
    await fetch(`/api/business/articles/${id}`, { method: "DELETE" });
    setRows((x) => x.filter((r) => r.id !== id));
    router.refresh();
  }

  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-ink-900 via-[#2a1d3d] to-[#3b2433] p-6 text-white sm:p-8">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#e8d3a6]">
          <Newspaper className="h-3.5 w-3.5" /> Blog
        </p>
        <h1 className="mt-3 text-3xl font-bold">{S.title}</h1>
        <p className="mt-2 max-w-xl text-sm text-white/70">{S.subtitle}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {canEdit && (
            <a href={`/${locale}/business/dashboard/news/new`} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink-900 hover:bg-white/90">
              <Plus className="h-4 w-4" /> {S.newArticle}
            </a>
          )}
          <a href={`/site/${salonSlug}/news?locale=${locale}`} target="_blank" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10">
            <ExternalLink className="h-4 w-4" /> {S.viewNews}
          </a>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-2 sm:max-w-md">
          {(["published", "scheduled", "draft"] as const).map((k) => (
            <div key={k} className="rounded-2xl bg-white/10 px-3 py-2.5">
              <p className="text-xs text-white/60">{S[k]}</p>
              <p className="text-2xl font-bold">{counts[k]}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex gap-1 rounded-full bg-white p-1 ring-1 ring-ink-100 sm:w-fit">
        {(["articles", "categories"] as const).map((t) => (
          <button key={t} type="button" onClick={() => setTab(t)} className={`flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-bold sm:flex-none ${tab === t ? "bg-ink-900 text-white" : "text-ink-600"}`}>
            {t === "articles" ? <FileText className="h-4 w-4" /> : <FolderTree className="h-4 w-4" />}
            {t === "articles" ? S.tabArticles : S.tabCategories}
          </button>
        ))}
      </div>

      {tab === "categories" ? (
        <Categories S={S} cats={cats} setCats={setCats} canEdit={canEdit} />
      ) : (
        <div className="rounded-3xl bg-white p-4 ring-1 ring-ink-100 sm:p-5">
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={S.searchPh} className="input !pl-9" />
            </label>
            <select value={cat} onChange={(e) => setCat(e.target.value)} className="input sm:w-56">
              <option value="">{S.allCategories}</option>
              {cats
                .filter((c) => !c.parentId)
                .flatMap((m) => [m, ...cats.filter((c) => c.parentId === m.id)])
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.parentId ? "— " : ""}
                    {c.name}
                  </option>
                ))}
            </select>
            <select value={filter} onChange={(e) => setFilter(e.target.value as typeof filter)} className="input sm:w-40">
              <option value="">—</option>
              <option value="published">{S.published}</option>
              <option value="scheduled">{S.scheduled}</option>
              <option value="draft">{S.draft}</option>
            </select>
          </div>

          {shown.length === 0 ? (
            <p className="py-12 text-center text-sm text-ink-500">{S.empty}</p>
          ) : (
            <ul className="mt-4 divide-y divide-ink-100">
              {shown.map((r) => {
                const st = statusOf(r);
                return (
                  <li key={r.id} className="flex items-center gap-3 py-3">
                    <div className="h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-mist-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {r.coverImageId && <img src={`/api/articles/images/${r.coverImageId}`} alt="" className="h-full w-full object-cover" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <a href={`/${locale}/business/dashboard/news/${r.id}`} className="line-clamp-2 font-semibold leading-snug text-ink-900 hover:text-primary-700">
                        {r.featured && <Star className="mr-1 inline h-3.5 w-3.5 fill-amber-400 text-amber-400" />}
                        {r.title}
                      </a>
                      <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-500">
                        <span className={`rounded-full px-2 py-0.5 font-bold ${BADGE[st]}`}>{S[st]}</span>
                        <span>{catName(r.categoryId) ?? S.noCategory}</span>
                        <span>· {fmt.format(new Date(r.publishAt ?? r.updatedAt))}</span>
                        <span>
                          · {r.wordCount} {S.words}
                        </span>
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center">
                      {st === "published" && (
                        <a href={`/site/${salonSlug}/news/${r.slug}?locale=${locale}`} target="_blank" className="rounded-full p-2 text-ink-500 hover:bg-mist-100" aria-label={S.view}>
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                      {canEdit && (
                        <>
                          <a href={`/${locale}/business/dashboard/news/${r.id}`} className="rounded-full p-2 text-ink-500 hover:bg-mist-100" aria-label={S.edit}>
                            <PenLine className="h-4 w-4" />
                          </a>
                          <button type="button" onClick={() => remove(r.id)} className="rounded-full p-2 text-ink-400 hover:bg-red-50 hover:text-red-600" aria-label={S.delete}>
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
