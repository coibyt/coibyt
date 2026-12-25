import { notFound } from "next/navigation";
import { ArrowLeft, Check, ExternalLink, Mail, Phone, X } from "lucide-react";
import { AdminBusinessActions } from "@/components/admin-business-actions";
import { Link } from "@/i18n/navigation";
import { findLesson } from "@/lib/academy";
import { adminDateTime, adminDay, daysAgo } from "@/lib/admin-dates";
import { adminOnly } from "@/lib/admin-only";
import { STATUS_COLORS, STATUS_NAMES } from "@/lib/business-status";
import { formatMoney } from "@/lib/money";
import { ensureOwnerStart } from "@/lib/owner-start/setup";
import { VIA_NAMES, guessedSource, sourceName } from "@/lib/owner-start/source";
import { salonState } from "@/lib/owner-start/state";
import { topicName, topicsLeft } from "@/lib/owner-start/topics";
import { prisma } from "@/lib/prisma";
import { profileChecklist } from "@/lib/profile-completeness";
import { settingsStrings } from "@/lib/settings-strings";

const DAY = 86_400_000;

const BOOKING_NAMES: Record<string, string> = {
  PENDING_PAYMENT: "Chờ thanh toán",
  PENDING_APPROVAL: "Chờ salon duyệt",
  CONFIRMED: "Đã xác nhận",
  COMPLETED: "Đã xong",
  CANCELLED: "Đã hủy",
  NO_SHOW: "Khách không đến",
};

function Card({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-ink-100 bg-white p-4 sm:p-6">
      <h2 className="text-base font-bold text-ink-900">{title}</h2>
      {note && <p className="mt-1 text-sm text-ink-500">{note}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Rows({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <dl className="divide-y divide-ink-100 text-sm">
      {items.map(([label, value]) => (
        <div key={label} className="flex items-start justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
          <dt className="shrink-0 text-ink-500">{label}</dt>
          <dd className="min-w-0 break-words text-right font-medium text-ink-900">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Tiles({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map(([label, value]) => (
        <div key={label} className="min-w-0 rounded-xl bg-mist-50 p-3">
          <p className="break-words text-lg font-bold leading-tight text-ink-900">{value}</p>
          <p className="mt-1 text-xs text-ink-500">{label}</p>
        </div>
      ))}
    </div>
  );
}

/** One salon for the admin: who registered it, from where, how much of it is
 * set up, and whether customers are using it. */
export default async function AdminBusinessPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  await adminOnly();
  const { locale, id } = await params;
  const b = await prisma.business.findUnique({
    where: { id },
    select: {
      id: true, name: true, slug: true, status: true, isDemo: true, ownerId: true, createdAt: true, approvedAt: true, city: true, country: true, addressLine: true,
      phone: true, email: true, website: true, defaultCurrency: true, aiChatEnabled: true, telegramRemindersOn: true,
      owner: { select: { name: true, email: true, phone: true, locale: true, createdAt: true, emailVerified: true, password: true, marketingOptOut: true, accounts: { select: { provider: true } } } },
      referredByAffiliate: { select: { name: true, code: true } },
      referredByOwner: { select: { name: true, email: true } },
      categories: { select: { category: { select: { nameVi: true } } } },
      landingPage: { select: { published: true, planUntil: true } },
      services: { orderBy: { createdAt: "asc" }, select: { id: true, name: true, priceCents: true, currency: true, durationMin: true, active: true, createdAt: true } },
      staff: { orderBy: { createdAt: "asc" }, select: { active: true, createdAt: true } },
      _count: {
        select: { products: true, images: true, posts: true, articles: true, reviews: true, followers: true, conversations: true, giftCards: true, loyaltyCards: true, offerPages: true, emailCampaigns: true, orders: true, qrScans: true, pageViews: true },
      },
    },
  });
  if (!b) notFound();

  const now = new Date();
  const month = new Date(+now - 30 * DAY);
  const where = { businessId: id };
  const [profile, byStatus, bySource, newBookings, upcoming, revenue, customers, firstBooking, recent, views30, lastView, rating, start, learner, branches, guess] = await Promise.all([
    profileChecklist(id),
    prisma.booking.groupBy({ by: ["status"], where, _count: true }),
    prisma.booking.groupBy({ by: ["source"], where, _count: true }),
    prisma.booking.count({ where: { ...where, createdAt: { gte: month } } }),
    prisma.booking.count({ where: { ...where, startsAt: { gt: now }, status: { in: ["CONFIRMED", "PENDING_APPROVAL", "PENDING_PAYMENT"] } } }),
    prisma.booking.groupBy({ by: ["currency"], where: { ...where, status: "COMPLETED" }, _sum: { priceCents: true } }),
    prisma.booking.findMany({ where, distinct: ["customerId"], select: { customerId: true } }),
    prisma.booking.findFirst({ where, orderBy: { createdAt: "asc" }, select: { createdAt: true } }),
    prisma.booking.findMany({ where, orderBy: { createdAt: "desc" }, take: 10, select: { id: true, createdAt: true, startsAt: true, status: true, source: true, priceCents: true, currency: true, service: { select: { name: true } } } }),
    prisma.businessPageView.count({ where: { ...where, createdAt: { gte: month } } }),
    prisma.businessPageView.findFirst({ where, orderBy: { createdAt: "desc" }, select: { createdAt: true } }),
    prisma.review.aggregate({ where, _avg: { rating: true } }),
    ensureOwnerStart().then((ok) => (ok ? prisma.ownerStart.findUnique({ where: { userId: b.ownerId } }) : null)),
    prisma.academyVisitor.findMany({
      where: { userId: b.ownerId },
      select: { source: true, lastSeen: true, seconds: true, views: { orderBy: { lastAt: "desc" }, select: { slug: true, seconds: true, completed: true, lastAt: true } } },
    }),
    prisma.business.findMany({ where: { ownerId: b.ownerId, id: { not: id } }, orderBy: { createdAt: "asc" }, select: { id: true, name: true, createdAt: true } }),
    guessedSource(b.createdAt),
  ]);

  // The daily how-to emails follow the owner's first salon (src/lib/owner-start/send.ts).
  const mails = start ? await prisma.ownerStartMail.findMany({ where: { userId: b.ownerId }, orderBy: { sentAt: "desc" } }) : [];
  const mailSalon = await prisma.business.findFirst({ where: { ownerId: b.ownerId, status: "APPROVED", isDemo: false }, orderBy: { createdAt: "asc" }, select: { id: true } });
  const coming = mailSalon ? topicsLeft(await salonState(mailSalon.id), new Set(mails.map((m) => m.topic))) : [];
  const mailStatus = start?.stoppedAt
    ? `Chủ salon đã dừng ngày ${adminDay(start.stoppedAt)}`
    : b.owner.marketingOptOut
      ? "Không gửi, chủ salon đã từ chối email"
      : !mailSalon
        ? "Chưa gửi, chờ salon hoạt động"
        : coming.length
          ? "Đang gửi, mỗi ngày một email"
          : "Đã gửi hết";
  const labels = settingsStrings("vi").checklist;
  const total = byStatus.reduce((n, s) => n + s._count, 0);
  const online = bySource.find((s) => s.source === "WEBSITE")?._count ?? 0;
  const google = b.owner.accounts.some((a) => a.provider === "google");
  const active = b.services.filter((s) => s.active);
  const watched = learner.flatMap((l) => l.views);
  // The source was saved with the owner's first salon; a later branch has none of its own.
  const own = start && Math.abs(+start.createdAt - +b.createdAt) < 60_000 ? start : null;

  const source: [string, React.ReactNode][] = [];
  if (b.referredByAffiliate) source.push(["Người giới thiệu", `${b.referredByAffiliate.name} (mã ${b.referredByAffiliate.code})`]);
  if (b.referredByOwner) source.push(["Chủ salon giới thiệu", `${b.referredByOwner.name} (${b.referredByOwner.email})`]);
  if (own) {
    source.push(["Nguồn", sourceName(own.source)], ["Đăng ký bằng", VIA_NAMES[own.via] ?? own.via]);
    if (own.campaign || own.medium) source.push(["Chiến dịch", [own.campaign, own.medium].filter(Boolean).join(" · ")]);
    if (own.referrer) source.push(["Trang dẫn tới", own.referrer]);
    if (own.landing) source.push(["Trang mở đầu tiên", own.landing]);
  } else if (guess) {
    source.push(["Đăng ký bằng", VIA_NAMES.quick], ["Quảng cáo", guess.ad ?? "Không có tên quảng cáo"]);
  }

  const timeline = (
    [
      ["Tạo tài khoản", b.owner.createdAt],
      ["Đăng ký salon", b.createdAt],
      ["Xác minh email", b.owner.emailVerified],
      ["Salon hoạt động", b.approvedAt],
      ["Thêm nhân viên đầu tiên", b.staff[0]?.createdAt],
      ["Thêm dịch vụ đầu tiên", b.services[0]?.createdAt],
      ["Có lịch hẹn đầu tiên", firstBooking?.createdAt],
      ["Có lịch hẹn gần nhất", recent[0]?.createdAt],
      ["Có người xem trang gần nhất", lastView?.createdAt],
    ] as [string, Date | null | undefined][]
  ).filter((x): x is [string, Date] => !!x[1]);
  timeline.sort((x, y) => +x[1] - +y[1]);

  const pill = "inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700 hover:bg-mist-50";
  const phone = b.phone || b.owner.phone;

  return (
    <div className="space-y-5">
      <Link href="/admin/businesses" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600">
        <ArrowLeft className="h-4 w-4" />
        Tất cả salon
      </Link>

      <header className="rounded-3xl bg-[#1a1326] p-5 text-white sm:p-7">
        <h1 className="break-words text-2xl font-bold sm:text-3xl">{b.name}</h1>
        <p className="mt-2 text-sm text-white/75">
          {[b.addressLine, b.city, b.country].filter(Boolean).join(", ")}
          {b.categories.length > 0 && ` · ${b.categories.map((c) => c.category.nameVi).join(", ")}`}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className={`rounded-full px-3 py-1 ${STATUS_COLORS[b.status]}`}>{STATUS_NAMES[b.status]}</span>
          <span className="rounded-full bg-[#e8d3a6] px-3 py-1 text-[#1a1326]">
            Đăng ký {adminDateTime(b.createdAt)} ({daysAgo(b.createdAt, now)})
          </span>
          {b.isDemo && <span className="rounded-full bg-white/15 px-3 py-1">Salon mẫu</span>}
        </div>
      </header>

      <div className="flex flex-wrap gap-2">
        <a href={`/b/${b.slug}`} target="_blank" rel="noopener noreferrer" className={pill}>
          <ExternalLink className="h-4 w-4" />
          Xem trang salon
        </a>
        <a href={`mailto:${b.owner.email}`} className={pill}>
          <Mail className="h-4 w-4" />
          Gửi email
        </a>
        {phone && (
          <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={pill}>
            <Phone className="h-4 w-4" />
            Gọi {phone}
          </a>
        )}
      </div>

      <Card title={`Hồ sơ hoàn thiện ${profile.pct}%`} note={profile.unlocked ? "Đã đủ 85% để mở thẻ tích điểm và marketing." : "Cần 85% để mở thẻ tích điểm và marketing."}>
        <div className="h-2.5 overflow-hidden rounded-full bg-mist-100">
          <div className="h-full rounded-full bg-[#c9a96e]" style={{ width: `${profile.pct}%` }} />
        </div>
        <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
          {profile.checklist.map((c) => (
            <li key={c.id} className={`flex items-center gap-2 text-sm ${c.done ? "text-ink-700" : "font-semibold text-berry-500"}`}>
              {c.done ? <Check className="h-4 w-4 shrink-0 text-sage-500" /> : <X className="h-4 w-4 shrink-0" />}
              {labels[c.id]}
              {!c.done && <span className="sr-only">(chưa có)</span>}
            </li>
          ))}
        </ul>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Chủ salon">
          <Rows
            items={[
              ["Tên", b.owner.name],
              ["Email", b.owner.email],
              ["Email đã xác minh", b.owner.emailVerified ? adminDay(b.owner.emailVerified) : "Chưa"],
              ["Điện thoại", b.owner.phone || b.phone || "Chưa có"],
              ["Đăng nhập bằng", [google && "Google", b.owner.password && "Email và mật khẩu"].filter(Boolean).join(", ") || "—"],
              ["Ngôn ngữ", b.owner.locale],
              ["Tạo tài khoản", adminDateTime(b.owner.createdAt)],
            ]}
          />
          {branches.length > 0 && (
            <p className="mt-4 text-sm leading-relaxed text-ink-500">
              Salon khác của người này:{" "}
              {branches.map((x, i) => (
                <span key={x.id}>
                  {i > 0 && ", "}
                  <Link href={`/admin/businesses/${x.id}`} className="font-semibold text-primary-600">
                    {x.name}
                  </Link>
                </span>
              ))}
            </p>
          )}
        </Card>

        <Card title="Đến từ đâu" note={own || !source.length ? undefined : "Salon này đăng ký trước khi web lưu nguồn đầy đủ."}>
          {source.length ? (
            <Rows items={source} />
          ) : (
            <p className="text-sm leading-relaxed text-ink-500">Không có dữ liệu. Web chỉ lưu nguồn cho salon đăng ký từ ngày 25/12/2026, và chi nhánh mở thêm không có nguồn riêng.</p>
          )}
        </Card>
      </div>

      <Card title="Lịch hẹn">
        <Tiles
          items={[
            ["Tổng lịch hẹn", total],
            ["Mới trong 30 ngày", newBookings],
            ["Sắp tới", upcoming],
            ["Khách khác nhau", customers.length],
            ["Khách tự đặt online", online],
            ["Salon tự nhập", total - online],
            ["Doanh thu đã xong", revenue.length ? revenue.map((r) => formatMoney(r._sum.priceCents ?? 0, r.currency, locale)).join(", ") : formatMoney(0, b.defaultCurrency, locale)],
            ["Đã hủy hoặc không đến", byStatus.filter((s) => s.status === "CANCELLED" || s.status === "NO_SHOW").reduce((n, s) => n + s._count, 0)],
          ]}
        />
        {recent.length > 0 && (
          <>
            <h3 className="mt-6 text-sm font-bold text-ink-900">10 lịch hẹn mới nhất</h3>
            <ul className="mt-2 divide-y divide-ink-100 text-sm">
              {recent.map((r) => (
                <li key={r.id} className="flex items-start justify-between gap-4 py-2.5">
                  <span className="min-w-0">
                    <span className="block break-words font-medium text-ink-900">{r.service.name}</span>
                    <span className="block text-xs text-ink-500">
                      Hẹn {adminDateTime(r.startsAt)} · {r.source === "WEBSITE" ? "khách đặt" : "salon nhập"} {adminDay(r.createdAt)}
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block font-medium text-ink-900">{formatMoney(r.priceCents, r.currency, locale)}</span>
                    <span className="block text-xs text-ink-500">{BOOKING_NAMES[r.status] ?? r.status}</span>
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </Card>

      <Card title={`Dịch vụ (${active.length} đang bán${b.services.length > active.length ? `, ${b.services.length - active.length} đã tắt` : ""})`}>
        {active.length === 0 ? (
          <p className="text-sm text-ink-500">Salon chưa thêm dịch vụ nào, nên khách chưa đặt lịch được.</p>
        ) : (
          <>
            <ul className="divide-y divide-ink-100 text-sm">
              {active.slice(0, 15).map((s) => (
                <li key={s.id} className="flex items-start justify-between gap-4 py-2.5">
                  <span className="min-w-0 break-words text-ink-900">
                    {s.name} <span className="text-ink-400">· {s.durationMin} phút</span>
                  </span>
                  <span className="shrink-0 font-medium text-ink-900">{formatMoney(s.priceCents, s.currency, locale)}</span>
                </li>
              ))}
            </ul>
            {active.length > 15 && <p className="mt-3 text-sm text-ink-500">và {active.length - 15} dịch vụ nữa.</p>}
          </>
        )}
      </Card>

      <Card title="Salon đang dùng gì">
        <Tiles
          items={[
            ["Nhân viên", b.staff.filter((s) => s.active).length],
            ["Lượt xem trang", b._count.pageViews],
            ["Lượt xem 30 ngày", views30],
            ["Lượt quét QR", b._count.qrScans],
            ["Đánh giá", b._count.reviews ? `${b._count.reviews} (${rating._avg.rating?.toFixed(1)}★)` : 0],
            ["Người theo dõi", b._count.followers],
            ["Cuộc trò chuyện", b._count.conversations],
            ["Ảnh trong album", b._count.images],
            ["Sản phẩm", b._count.products],
            ["Đơn hàng", b._count.orders],
            ["Thẻ tích điểm", b._count.loyaltyCards],
            ["Thẻ quà tặng", b._count.giftCards],
            ["Email marketing", b._count.emailCampaigns],
            ["Trang ưu đãi", b._count.offerPages],
            ["Bài đăng và bài viết", b._count.posts + b._count.articles],
            ["Website riêng", b.landingPage?.published ? (b.landingPage.planUntil ? `Đến ${adminDay(b.landingPage.planUntil)}` : "Đang bật") : "Chưa"],
            ["Trợ lý AI", b.aiChatEnabled ? "Bật" : "Tắt"],
            ["Bot Telegram", b.telegramRemindersOn ? "Bật" : "Tắt"],
          ]}
        />
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Email và video hướng dẫn" note="Phần còn thiếu trước, rồi mỗi ngày một chức năng tiệm chưa dùng.">
          <Rows
            items={[
              ["Email hằng ngày", mailStatus],
              ["Đã gửi", mails.length],
              ["Sắp tới", coming.length ? `${topicName(coming[0])}${coming.length > 1 ? ` (còn ${coming.length} email)` : ""}` : "—"],
              ["Gửi lần cuối", adminDateTime(start?.lastSentAt)],
              ["Video đã mở trên web", watched.length],
              ["Xem hết", watched.filter((v) => v.completed).length],
              ["Tổng thời gian xem", `${Math.round(learner.reduce((n, l) => n + l.seconds, 0) / 60)} phút`],
            ]}
          />
          {mails.length > 0 && (
            <>
              <h3 className="mt-5 text-sm font-bold text-ink-900">Email đã gửi</h3>
              <ul className="mt-2 max-h-64 space-y-1.5 overflow-y-auto text-sm text-ink-700">
                {mails.map((m) => (
                  <li key={m.topic} className="flex justify-between gap-3">
                    <span className="min-w-0 break-words">{topicName(m.topic)}</span>
                    <span className="shrink-0 text-ink-400">{adminDay(m.sentAt)}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          {watched.length > 0 && <h3 className="mt-5 text-sm font-bold text-ink-900">Video đã xem</h3>}
          {watched.length > 0 && (
            <ul className="mt-2 space-y-1.5 text-sm text-ink-700">
              {watched.slice(0, 8).map((v) => (
                <li key={`${v.slug}${+v.lastAt}`} className="flex justify-between gap-3">
                  <span className="min-w-0 break-words">{findLesson(v.slug)?.title.vi ?? v.slug}</span>
                  <span className="shrink-0 text-ink-400">{adminDay(v.lastAt)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Các mốc">
          <ol className="space-y-3 border-l-2 border-[#e8d3a6] pl-4 text-sm">
            {timeline.map(([label, at]) => (
              <li key={label}>
                <span className="block font-medium text-ink-900">{label}</span>
                <span className="block text-xs text-ink-500">
                  {adminDateTime(at)} · {daysAgo(at, now)}
                </span>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <Card title="Thao tác">
        <AdminBusinessActions id={b.id} name={b.name} status={b.status} />
      </Card>
    </div>
  );
}
