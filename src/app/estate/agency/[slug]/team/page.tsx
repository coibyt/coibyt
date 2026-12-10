import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, Banknote, BookOpen, ClipboardCheck, Home, LayoutDashboard, PlusCircle, Settings, Trophy, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { currentActor, isManager, loadFirm } from "@/lib/agency/server";
import { agencyLocale, agencyStrings } from "@/lib/agency/strings";
import { agencyBase, daysSince, imageSrc, maskPhone, priceLabel, withLocale } from "@/lib/agency/format";
import { fullMoney, shortMoney } from "@/lib/estate/money";
import { LEAD_STATUSES, type Split } from "@/lib/agency/types";
import { AgencyHeader, DemoBar, StatusPill } from "@/components/estate/agency/parts";
import { ActButton, ActForm, CallButton, CopyLink, IntakeForm, JoinButton, LeadTimer, RolePicker, SettingsForm, SignOut, StaffAdd } from "@/components/estate/agency/client";
import { auth } from "@/auth";
import { guideHref } from "@/lib/wiki/guides";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { robots: { index: false, follow: false } };

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | undefined>> };
type Tab = "today" | "stock" | "add" | "review" | "leads" | "money" | "settings";

export default async function TeamPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const q = await searchParams;
  const locale = agencyLocale(q.locale);
  const s = agencyStrings(locale);
  const firm = await loadFirm(slug);
  if (!firm) notFound();
  const actor = await currentActor(firm);
  const base = agencyBase(slug);
  const path = `${base}/team`;
  const manager = isManager(actor);
  const director = actor.role === "DIRECTOR";
  const members = await prisma.brokerMember.findMany({ where: { firmId: firm.id }, orderBy: { createdAt: "asc" } });
  const nameOf = new Map(members.map((m) => [m.id, m.name]));

  const trialDays = firm.settings.trialUntil ? Math.ceil((new Date(firm.settings.trialUntil).getTime() - Date.now()) / 86400_000) : null;
  // The wiki guide for the part of the app on screen.
  const guideFor = ["add", "review", "stock"].includes(q.tab ?? "") ? "web-moi-gioi-nhap-can" : ["leads", "money", "settings"].includes(q.tab ?? "") ? "web-moi-gioi-hoa-hong" : "web-moi-gioi";
  const frame = (children: React.ReactNode) => (
    <div className="min-h-screen bg-[#faf8f4]">
      {firm.isDemo && <DemoBar locale={locale} />}
      {trialDays !== null && actor.role === "DIRECTOR" && (
        <div className={`px-4 py-2 text-center text-xs font-semibold ${trialDays > 0 ? "bg-[#f4efe3] text-[#6d5323]" : "bg-rose-50 text-rose-700"}`}>{trialDays > 0 ? s.trialLeft(trialDays) : s.trialEnded}</div>
      )}
      <AgencyHeader name={firm.name} slug={slug} locale={locale} path={path} hotline="" />
      <main className="mx-auto max-w-3xl px-4 py-5 sm:px-6">{children}</main>
      <p className="pb-8 text-center">
        <a href={guideHref(guideFor, locale)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8a6a2a] hover:underline">
          <BookOpen className="h-4 w-4" />
          {s.guide}
        </a>
      </p>
    </div>
  );

  if (actor.role === "VISITOR") {
    if (!firm.isDemo) {
      const back = `${path}${q.join ? `?join=${encodeURIComponent(q.join)}` : ""}`;
      const signIn = `${locale === "vi" ? "" : `/${locale}`}/auth/sign-in?callbackUrl=${encodeURIComponent(back)}`;
      const signedIn = !!(await auth())?.user?.id;
      return frame(
        <div className="rounded-3xl bg-white p-6 text-center ring-1 ring-ink-100">
          {q.join ? (
            <>
              <h1 className="font-serif text-2xl font-bold text-ink-900">{s.joinTitle}</h1>
              <p className="mb-4 mt-1 text-ink-700">{s.joinText(firm.name)}</p>
              {signedIn ? (
                <JoinButton slug={slug} locale={locale} token={q.join} to={withLocale(path, locale)} />
              ) : (
                <a href={signIn} className="inline-block rounded-xl bg-ink-900 px-4 py-2.5 text-sm font-semibold text-white">
                  {s.signIn}
                </a>
              )}
            </>
          ) : (
            <>
              <p className="text-ink-700">{s.notMember}</p>
              {!signedIn && (
                <a href={signIn} className="mt-4 inline-block rounded-xl bg-ink-900 px-4 py-2.5 text-sm font-semibold text-white">
                  {s.signIn}
                </a>
              )}
            </>
          )}
        </div>,
      );
    }
    const sourceKeys = new Set((await prisma.brokerListing.groupBy({ by: ["sourceId"], where: { firmId: firm.id }, _count: true, orderBy: { _count: { sourceId: "desc" } }, take: 2 })).map((g) => g.sourceId));
    return frame(
      <section>
        <h1 className="font-serif text-2xl font-bold text-ink-900">{s.pickTitle}</h1>
        <p className="mb-4 mt-1 text-sm text-ink-600">{s.pickText}</p>
        <RolePicker
          slug={slug}
          locale={locale}
          base={withLocale(path, locale)}
          current={null}
          members={members.map((m) => ({ id: m.id, name: m.name, role: m.role, team: m.team, hint: m.role === "SALE" ? (sourceKeys.has(m.id) ? s.sourceHint : s.closerHint) : "" }))}
        />
        <div className="mt-5 grid gap-2 text-sm text-ink-600">
          {(["DIRECTOR", "LEADER", "SALE"] as const).map((r) => (
            <p key={r}>
              <b className="text-ink-900">{s.roles[r]}:</b> {s.roleHint[r]}
            </p>
          ))}
        </div>
      </section>,
    );
  }

  const tabs: [Tab, string, React.ComponentType<{ className?: string }>][] = [
    ["today", s.tabs.today, LayoutDashboard],
    ["stock", s.tabs.stock, Home],
    ["add", s.tabs.add, PlusCircle],
    ...(manager ? ([["review", s.tabs.review, ClipboardCheck]] as [Tab, string, React.ComponentType<{ className?: string }>][]) : []),
    ["leads", s.tabs.leads, Users],
    ["money", s.tabs.money, Banknote],
    ...(director ? ([["settings", s.tabs.settings, Settings]] as [Tab, string, React.ComponentType<{ className?: string }>][]) : []),
  ];
  const tab: Tab = tabs.some(([k]) => k === q.tab) ? (q.tab as Tab) : "today";
  const href = (t: Tab, extra = "") => withLocale(`${path}?tab=${t}${extra}`, locale);
  const pendingCount = manager ? await prisma.brokerListing.count({ where: { firmId: firm.id, status: "PENDING" } }) : 0;
  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const box = "rounded-3xl bg-white p-4 ring-1 ring-ink-100";

  let body: React.ReactNode = null;

  // ── today ──────────────────────────────────────────────
  if (tab === "today") {
    const recheckBefore = new Date(Date.now() - firm.settings.recheckDays * 86400_000);
    const [leads, recheck, deals, bonuses, approved] = await Promise.all([
      prisma.brokerLead.findMany({ where: { firmId: firm.id, status: "NEW", ...(manager ? {} : { memberId: actor.memberId }) }, orderBy: { createdAt: "desc" }, take: 10 }),
      prisma.brokerListing.findMany({
        where: { firmId: firm.id, status: { in: ["ACTIVE", "DEAL", "STALE"] }, checkedAt: { lt: recheckBefore }, ...(manager ? {} : { sourceId: actor.memberId! }) },
        orderBy: { checkedAt: "asc" },
        take: 10,
      }),
      prisma.brokerDeal.findMany({ where: { firmId: firm.id, createdAt: { gte: monthStart } } }),
      prisma.brokerListing.findMany({ where: { firmId: firm.id, approvedAt: { gte: monthStart }, ...(director ? {} : { sourceId: actor.memberId! }) }, select: { bonus: true } }),
      prisma.brokerListing.groupBy({ by: ["sourceId"], where: { firmId: firm.id, approvedAt: { gte: monthStart } }, _count: true }),
    ]);
    const mine = (d: { splits: string }) => (JSON.parse(d.splits) as Split[]).filter((x) => director ? true : x.memberId === actor.memberId).reduce((t, x) => t + x.amount, 0);
    const month = deals.reduce((t, d) => t + mine(d), 0) + bonuses.reduce((t, b) => t + Number(b.bonus), 0);
    const score = new Map<string, { listings: number; deals: number }>();
    for (const g of approved) score.set(g.sourceId, { listings: g._count, deals: 0 });
    for (const d of deals)
      for (const x of JSON.parse(d.splits) as Split[])
        if (x.role === "CLOSER" && x.memberId) score.set(x.memberId, { listings: score.get(x.memberId)?.listings ?? 0, deals: (score.get(x.memberId)?.deals ?? 0) + 1 });
    const rank = [...score.entries()].sort((a, b) => b[1].deals * 3 + b[1].listings - (a[1].deals * 3 + a[1].listings)).slice(0, 5);
    body = (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-3xl bg-ink-900 p-4 text-white">
            <p className="text-xs text-white/60">{s.todayMonth}</p>
            <p className="mt-1 text-2xl font-bold">{shortMoney(month, locale)}</p>
          </div>
          <Link href={href(manager ? "review" : "leads")} className="rounded-3xl bg-white p-4 ring-1 ring-ink-100">
            <p className="text-xs text-ink-500">{manager ? s.todayPending : s.todayLeads}</p>
            <p className="mt-1 text-2xl font-bold text-ink-900">{manager ? pendingCount : leads.length}</p>
          </Link>
        </div>
        <section className={box}>
          <h2 className="mb-2 font-semibold text-ink-900">{s.todayLeads}</h2>
          {leads.length ? (
            <ul className="divide-y divide-ink-100">
              {leads.map((ld) => (
                <li key={ld.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  <div>
                    <p className="font-semibold text-ink-900">
                      {ld.name} <span className="text-xs font-normal text-ink-500">· {s.leadSource[ld.source as keyof typeof s.leadSource]}</span>
                    </p>
                    <p className="line-clamp-1 text-xs text-ink-600">{ld.need}</p>
                    {ld.assignedAt && <LeadTimer assignedAt={ld.assignedAt.toISOString()} timeoutMin={firm.settings.leadTimeoutMin} locale={locale} />}
                  </div>
                  {(ld.memberId === actor.memberId || manager) && <CallButton slug={slug} locale={locale} body={{ action: "callLead", leadId: ld.id }} label={s.callLead} />}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-ink-500">{s.nothing}</p>
          )}
        </section>
        <section className={box}>
          <h2 className="mb-2 font-semibold text-ink-900">{s.todayRecheck}</h2>
          {recheck.length ? (
            <ul className="divide-y divide-ink-100">
              {recheck.map((l) => (
                <li key={l.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  <Link href={withLocale(`${base}/${l.code}`, locale)} className="min-w-0">
                    <p className="truncate font-semibold text-ink-900">
                      {l.code} · {l.title}
                    </p>
                    <p className={`text-xs ${l.status === "STALE" ? "text-rose-600" : "text-amber-700"}`}>
                      {s.lastCheck}: {s.daysAgo(daysSince(l.checkedAt))}
                      {l.status === "STALE" ? ` · ${s.status.STALE}` : ""}
                    </p>
                  </Link>
                  <div className="flex gap-2">
                    <CallButton slug={slug} locale={locale} body={{ action: "callOwner", listingId: l.id }} label={s.callOwner} dark={false} />
                    <ActButton slug={slug} body={{ action: "check", listingId: l.id }} label="✓" />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-ink-500">{s.nothing}</p>
          )}
        </section>
        <section className={box}>
          <h2 className="mb-2 flex items-center gap-1.5 font-semibold text-ink-900">
            <Trophy className="h-4 w-4 text-[#b08a3e]" /> {s.rank}
          </h2>
          <ol className="space-y-1.5 text-sm">
            {rank.map(([id, v], i) => (
              <li key={id} className="flex items-center justify-between">
                <span>
                  <b className="mr-2 text-[#b08a3e]">{i + 1}</b>
                  {nameOf.get(id)}
                </span>
                <span className="text-xs text-ink-500">
                  {v.listings} {s.rankListings} · {v.deals} {s.rankDeals}
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    );
  }

  // ── stock ──────────────────────────────────────────────
  if (tab === "stock") {
    const mineOnly = q.mine === "1";
    const term = (q.q ?? "").trim();
    const list = await prisma.brokerListing.findMany({
      where: {
        firmId: firm.id,
        status: { not: "REJECTED" },
        ...(mineOnly ? { sourceId: actor.memberId! } : {}),
        ...(term ? { OR: [{ code: { contains: term } }, { street: { contains: term } }, { district: { contains: term } }, { title: { contains: term } }] } : {}),
      },
      orderBy: [{ updatedAt: "desc" }],
      take: 100,
      include: { images: { where: { kind: "PHOTO" }, orderBy: { sortOrder: "asc" }, take: 1, select: { id: true, url: true } } },
    });
    body = (
      <div className="space-y-3">
        <form action={path} className="flex gap-2">
          <input type="hidden" name="tab" value="stock" />
          {locale !== "vi" && <input type="hidden" name="locale" value={locale} />}
          {mineOnly && <input type="hidden" name="mine" value="1" />}
          <input name="q" defaultValue={term} placeholder={s.searchStock} className="w-full rounded-xl border border-ink-100 bg-white px-3 py-2.5 text-sm" />
        </form>
        <div className="flex gap-2 text-sm">
          <Link href={href("stock")} className={`rounded-full px-3 py-1.5 font-semibold ${!mineOnly ? "bg-ink-900 text-white" : "bg-white text-ink-700 ring-1 ring-ink-100"}`}>
            {s.filterAll}
          </Link>
          <Link href={href("stock", "&mine=1")} className={`rounded-full px-3 py-1.5 font-semibold ${mineOnly ? "bg-ink-900 text-white" : "bg-white text-ink-700 ring-1 ring-ink-100"}`}>
            {s.filterMine}
          </Link>
        </div>
        <ul className="space-y-2">
          {list.map((l) => {
            const d = daysSince(l.checkedAt);
            return (
              <li key={l.id} className="flex gap-3 rounded-2xl bg-white p-2.5 ring-1 ring-ink-100">
                <Link href={withLocale(`${base}/${l.code}`, locale)} className="shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {l.images[0] && <img src={imageSrc(l.images[0])} alt="" className="h-20 w-24 rounded-xl object-cover" />}
                </Link>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <StatusPill status={l.status} deal={l.deal} locale={locale} />
                    <span className="text-xs font-semibold text-ink-500">{l.code}</span>
                    <span className="ml-auto text-sm font-bold text-ink-900">{priceLabel(l, locale, s.perMonth)}</span>
                  </div>
                  <Link href={withLocale(`${base}/${l.code}`, locale)} className="mt-1 line-clamp-1 text-sm font-semibold text-ink-900">
                    {l.title}
                  </Link>
                  <p className="text-xs text-ink-500">
                    {l.district} · {s.source}: {nameOf.get(l.sourceId)} ·{" "}
                    <span className={d >= firm.settings.recheckDays ? "font-semibold text-amber-700" : ""}>{s.daysAgo(d)}</span>
                  </p>
                  <p className="text-xs text-ink-500">
                    {s.owner}: {l.ownerName} · {l.sourceId === actor.memberId || manager ? l.ownerPhone : maskPhone(l.ownerPhone)}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  // ── add ────────────────────────────────────────────────
  if (tab === "add") {
    const districts = await prisma.brokerListing.findMany({ where: { firmId: firm.id }, distinct: ["district"], select: { district: true } });
    body = (
      <section className={box}>
        <h2 className="font-serif text-xl font-bold text-ink-900">{s.addTitle}</h2>
        <p className="mb-4 mt-1 text-sm text-ink-600">
          {s.addText} {s.bonus}: <b>{fullMoney(firm.settings.intakeBonus)}</b>
        </p>
        <IntakeForm slug={slug} locale={locale} holdMonths={firm.settings.holdMonths} district={districts.map((d) => d.district).sort()} />
      </section>
    );
  }

  // ── review ─────────────────────────────────────────────
  if (tab === "review") {
    const list = await prisma.brokerListing.findMany({
      where: { firmId: firm.id, status: "PENDING" },
      orderBy: { createdAt: "asc" },
      include: { images: { orderBy: [{ kind: "asc" }, { sortOrder: "asc" }], select: { id: true, url: true, kind: true } } },
    });
    body = list.length ? (
      <ul className="space-y-3">
        {list.map((l) => (
          <li key={l.id} className={box}>
            <div className="flex items-start justify-between gap-2">
              <Link href={withLocale(`${base}/${l.code}`, locale)}>
                <p className="text-xs font-semibold text-ink-500">
                  {l.code} · {nameOf.get(l.sourceId)} · {l.createdAt.toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" })}
                </p>
                <p className="font-semibold text-ink-900">{l.title}</p>
                <p className="text-sm text-ink-600">
                  {priceLabel(l, locale, s.perMonth)} · {l.area} m² · {l.district} · {s.legals[l.legal as keyof typeof s.legals]}
                </p>
              </Link>
            </div>
            {l.dupOf && (
              <p className="mt-2 flex items-center gap-1.5 rounded-xl bg-amber-50 p-2 text-xs font-semibold text-amber-800">
                <AlertTriangle className="h-4 w-4" /> {s.dupWarn(l.dupOf)}
              </p>
            )}
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {[...l.images].sort((a, b) => Number(a.kind !== "PHOTO") - Number(b.kind !== "PHOTO")).map((im) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={im.id} src={imageSrc(im)} alt={im.kind} className={`h-20 shrink-0 rounded-xl object-cover ${im.kind === "PHOTO" ? "w-28" : "w-24 ring-2 ring-[#b08a3e]"}`} />
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <ActButton slug={slug} body={{ action: "approve", listingId: l.id }} label={`${s.approve} (+${firm.settings.intakeBonus.toLocaleString("vi-VN")} ₫)`} tone="gold" />
              <ActForm slug={slug} locale={locale} label={s.reject} base={{ action: "reject", listingId: l.id }} fields={[{ name: "note", label: s.rejectNote, type: "textarea" }]} />
            </div>
          </li>
        ))}
      </ul>
    ) : (
      <p className={`${box} text-sm text-ink-500`}>{s.reviewEmpty}</p>
    );
  }

  // ── leads ──────────────────────────────────────────────
  if (tab === "leads") {
    const all = manager && q.all === "1";
    const leads = await prisma.brokerLead.findMany({ where: { firmId: firm.id, ...(all || (manager && actor.role === "DIRECTOR") ? {} : { memberId: actor.memberId }) }, orderBy: { createdAt: "desc" }, take: 60 });
    const codes = new Map((await prisma.brokerListing.findMany({ where: { id: { in: leads.map((l) => l.listingId).filter((x): x is string => !!x) } }, select: { id: true, code: true } })).map((x) => [x.id, x.code]));
    const sales = members.filter((m) => m.active && m.role !== "DIRECTOR");
    body = (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          {manager && actor.role !== "DIRECTOR" && (
            <>
              <Link href={href("leads")} className={`rounded-full px-3 py-1.5 font-semibold ${!all ? "bg-ink-900 text-white" : "bg-white ring-1 ring-ink-100"}`}>
                {s.leadsMine}
              </Link>
              <Link href={href("leads", "&all=1")} className={`rounded-full px-3 py-1.5 font-semibold ${all ? "bg-ink-900 text-white" : "bg-white ring-1 ring-ink-100"}`}>
                {s.leadsAll}
              </Link>
            </>
          )}
          <span className="ml-auto">
            <ActForm
              slug={slug}
              locale={locale}
              label={`+ ${s.addLead}`}
              tone="dark"
              base={{ action: "addLead" }}
              fields={[
                { name: "name", label: s.yourName, required: true },
                { name: "phone", label: s.yourPhone, type: "number", required: true },
                { name: "need", label: s.need, type: "textarea" },
                { name: "source", label: "", type: "select", value: "FACEBOOK", options: (["FACEBOOK", "ZALO", "REFERRAL", "WALKIN"] as const).map((v) => ({ value: v, label: s.leadSource[v] })) },
              ]}
            />
          </span>
        </div>
        <ul className="space-y-2">
          {leads.map((ld) => {
            const own = ld.memberId === actor.memberId;
            return (
              <li key={ld.id} className={box}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-ink-900">
                      {ld.name} <span className="text-xs font-normal text-ink-500">· {own || manager ? ld.phone : maskPhone(ld.phone)}</span>
                    </p>
                    <p className="text-xs text-ink-500">
                      {s.leadSource[ld.source as keyof typeof s.leadSource]} · {ld.createdAt.toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" })}
                      {ld.listingId && codes.get(ld.listingId) ? (
                        <>
                          {" · "}
                          <Link href={withLocale(`${base}/${codes.get(ld.listingId)}`, locale)} className="font-semibold text-[#8a6a2c]">
                            {codes.get(ld.listingId)}
                          </Link>
                        </>
                      ) : null}
                      {" · "}
                      {s.assignedTo}: {ld.memberId ? nameOf.get(ld.memberId) : "—"}
                    </p>
                    {ld.need && <p className="mt-1 text-sm text-ink-700">{ld.need}</p>}
                    {ld.status === "NEW" && ld.assignedAt && <LeadTimer assignedAt={ld.assignedAt.toISOString()} timeoutMin={firm.settings.leadTimeoutMin} locale={locale} />}
                  </div>
                  <span className="rounded-full bg-ink-50 px-2.5 py-1 text-xs font-bold text-ink-700">{s.leadStatus[ld.status as keyof typeof s.leadStatus]}</span>
                </div>
                {(own || manager) && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <CallButton slug={slug} locale={locale} body={{ action: "callLead", leadId: ld.id }} label={s.callLead} />
                    <ActForm
                      slug={slug}
                      locale={locale}
                      label={s.setStatus}
                      base={{ action: "leadStatus", leadId: ld.id }}
                      fields={[{ name: "status", label: s.setStatus, type: "select", value: ld.status, options: LEAD_STATUSES.map((v) => ({ value: v, label: s.leadStatus[v] })) }]}
                    />
                    {manager && (
                      <ActForm
                        slug={slug}
                        locale={locale}
                        label={s.reassign}
                        base={{ action: "reassign", leadId: ld.id }}
                        fields={[{ name: "memberId", label: s.reassign, type: "select", value: ld.memberId ?? "", options: sales.map((m) => ({ value: m.id, label: m.name })) }]}
                      />
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  // ── money ──────────────────────────────────────────────
  if (tab === "money") {
    const [deals, bonusRows] = await Promise.all([
      prisma.brokerDeal.findMany({ where: { firmId: firm.id }, orderBy: { createdAt: "desc" }, take: 60 }),
      prisma.brokerListing.findMany({ where: { firmId: firm.id, approvedAt: { not: null }, bonus: { gt: 0 }, ...(director ? {} : { sourceId: actor.memberId! }) }, orderBy: { approvedAt: "desc" }, take: 60, select: { id: true, code: true, sourceId: true, bonus: true, bonusPaidAt: true, approvedAt: true } }),
    ]);
    const codes = new Map((await prisma.brokerListing.findMany({ where: { id: { in: deals.map((d) => d.listingId) } }, select: { id: true, code: true, title: true } })).map((x) => [x.id, x]));
    const view = deals
      .map((d) => {
        const splits = JSON.parse(d.splits) as Split[];
        const mine = splits.filter((x) => x.memberId === actor.memberId);
        return { d, splits, mine: mine.reduce((t, x) => t + x.amount, 0) };
      })
      .filter((v) => director || v.mine > 0);
    const sum = (st: string) => view.filter((v) => v.d.status === st).reduce((t, v) => t + (director ? Number(v.d.fee) : v.mine), 0);
    const bonusOwed = bonusRows.filter((b) => !b.bonusPaidAt).reduce((t, b) => t + Number(b.bonus), 0);
    body = (
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              ["PENDING", s.pending, "bg-white text-ink-900 ring-1 ring-ink-100"],
              ["EARNED", s.earned, "bg-[#f4efe3] text-[#6d5323]"],
              ["PAID", s.paid, "bg-ink-900 text-white"],
            ] as const
          ).map(([k, label, cls]) => (
            <div key={k} className={`rounded-3xl p-3 ${cls}`}>
              <p className="text-[11px] font-semibold opacity-70">{label}</p>
              <p className="mt-1 text-lg font-bold">{shortMoney(sum(k), locale)}</p>
            </div>
          ))}
        </div>
        <h2 className="font-semibold text-ink-900">{director ? s.moneyAll : s.moneyMine}</h2>
        <ul className="space-y-2">
          {view.map(({ d, splits, mine }) => (
            <li key={d.id} className={box}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-ink-500">
                    {codes.get(d.listingId)?.code} · {d.createdAt.toLocaleDateString("vi-VN")} · {d.buyerName}
                  </p>
                  <p className="font-semibold text-ink-900">{codes.get(d.listingId)?.title}</p>
                  <p className="text-sm text-ink-600">
                    {fullMoney(Number(d.price))} · {s.dealFee}: <b>{fullMoney(Number(d.fee))}</b>
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-ink-50 px-2.5 py-1 text-xs font-bold text-ink-700">{s.dealStatus[d.status as keyof typeof s.dealStatus]}</span>
              </div>
              <ul className="mt-3 space-y-1 rounded-2xl bg-ink-50 p-3 text-sm">
                {splits.map((x, i) => (
                  <li key={i} className={`flex justify-between gap-2 ${x.memberId && x.memberId === actor.memberId ? "font-bold text-[#8a6a2c]" : "text-ink-700"}`}>
                    <span>
                      {s.splitRoles[x.role]} {x.name && `· ${x.name}`} <span className="text-ink-400">({x.pct}%)</span>
                    </span>
                    <span>{fullMoney(x.amount)}</span>
                  </li>
                ))}
              </ul>
              {!director && <p className="mt-2 text-right text-sm font-bold text-ink-900">{fullMoney(mine)}</p>}
              {director && d.status !== "PAID" && (
                <div className="mt-3">
                  <ActButton slug={slug} body={{ action: "dealStatus", dealId: d.id, status: d.status === "PENDING" ? "EARNED" : "PAID" }} label={d.status === "PENDING" ? s.markEarned : s.markPaid} tone="dark" />
                </div>
              )}
            </li>
          ))}
        </ul>
        <section className={box}>
          <h2 className="flex justify-between font-semibold text-ink-900">
            {s.bonuses} <span className="text-sm text-[#8a6a2c]">{fullMoney(bonusOwed)}</span>
          </h2>
          <ul className="mt-2 divide-y divide-ink-100 text-sm">
            {bonusRows.map((b) => (
              <li key={b.id} className="flex items-center justify-between gap-2 py-2">
                <span>
                  <b>{b.code}</b> · {nameOf.get(b.sourceId)} · {b.approvedAt?.toLocaleDateString("vi-VN")}
                </span>
                <span className="flex items-center gap-2">
                  {fullMoney(Number(b.bonus))}
                  {b.bonusPaidAt ? (
                    <span className="text-xs font-semibold text-emerald-700">{s.bonusPaid}</span>
                  ) : director ? (
                    <ActButton slug={slug} body={{ action: "payBonus", listingId: b.id }} label={s.payBonus} />
                  ) : (
                    <span className="text-xs text-ink-500">{s.pending}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    );
  }

  // ── settings ───────────────────────────────────────────
  if (tab === "settings") {
    const st = firm.settings;
    body = (
      <section className={box}>
        <h2 className="mb-4 font-serif text-xl font-bold text-ink-900">{s.settingsTitle}</h2>
        <SettingsForm slug={slug} locale={locale} initial={{ split: st.split, intakeBonus: st.intakeBonus, holdMonths: st.holdMonths, leadTimeoutMin: st.leadTimeoutMin, staleDays: st.staleDays }} />
      </section>
    );
    const tokenOf = new Map(Object.entries(st.invites ?? {}).map(([t, id]) => [id, t]));
    body = (
      <div className="space-y-4">
        {body}
        <section className={box}>
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="font-serif text-xl font-bold text-ink-900">{s.staffTitle}</h2>
            <StaffAdd slug={slug} locale={locale} />
          </div>
          {!firm.isDemo && <p className="mb-3 text-xs text-ink-500">{s.inviteHint}</p>}
          <ul className="divide-y divide-ink-100">
            {members.map((m) => {
              const token = tokenOf.get(m.id);
              return (
                <li key={m.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  <div className="min-w-0">
                    <p className={`font-semibold ${m.active ? "text-ink-900" : "text-ink-400 line-through"}`}>{m.name}</p>
                    <p className="text-xs text-ink-500">
                      {s.roles[m.role as keyof typeof s.roles]}
                      {m.team ? ` · ${m.team}` : ""}
                      {m.phone ? ` · ${m.phone}` : ""}
                      {!firm.isDemo && ` · ${m.userId ? s.joinedYet : s.notJoined}`}
                      {!m.active && ` · ${s.inactive}`}
                    </p>
                  </div>
                  {m.id !== actor.memberId && (
                    <div className="flex gap-2">
                      {token && !m.userId && <CopyLink url={`${path}?join=${token}`} locale={locale} />}
                      <ActButton slug={slug} body={{ action: "memberActive", memberId: m.id, active: !m.active }} label={m.active ? s.deactivate : s.activate} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    );
  }

  return frame(
    <>
      <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl bg-white p-3 ring-1 ring-ink-100">
        <div className="min-w-0">
          <p className="text-xs text-ink-500">{s.you}</p>
          <p className="truncate font-semibold text-ink-900">
            {actor.name} · <span className="text-[#8a6a2c]">{s.roles[actor.role as keyof typeof s.roles]}</span>
          </p>
        </div>
        {firm.isDemo && (
          <div className="flex flex-col items-end gap-1">
            <SignOut slug={slug} locale={locale} />
            <SignOut slug={slug} locale={locale} reset />
          </div>
        )}
      </div>
      <nav className="sticky top-[61px] z-20 -mx-4 mb-4 flex gap-1 overflow-x-auto bg-[#faf8f4]/95 px-4 py-2 backdrop-blur [scrollbar-width:none] sm:mx-0 sm:px-0">
        {tabs.map(([k, label, Icon]) => (
          <Link key={k} href={href(k)} className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ${tab === k ? "bg-ink-900 text-white" : "bg-white text-ink-700 ring-1 ring-ink-100"}`}>
            <Icon className="h-4 w-4" /> {label}
            {k === "review" && pendingCount > 0 && <span className="rounded-full bg-[#b08a3e] px-1.5 text-[10px] text-white">{pendingCount}</span>}
          </Link>
        ))}
      </nav>
      {body}
    </>,
  );
}
