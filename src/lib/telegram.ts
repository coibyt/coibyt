import { randomBytes } from "node:crypto";
import { formatInTimeZone } from "date-fns-tz";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/email/ui";
import { overdueBookings, type OverdueBooking } from "@/lib/income-reminders";
import { generateSupportReply } from "@/lib/support-ai/reply";
import { unansweredForNextWeek, WEEK_SCHEDULE_PATH } from "@/lib/week-schedule";
import { weekLabel } from "@/lib/week-schedule-shared";

/** The VaraaAi Telegram bot: the admin connects it once (admin › Telegram),
 * salon owners add it to their staff groups, and it reminds staff there to
 * report their income — the same overdue bookings as IncomeReminderAlarm.
 *
 * Linking a group: the owner's "Add to group" link is
 * t.me/<bot>?startgroup=<Business.telegramLinkCode>, so Telegram posts
 * "/start <code>" in the group as the bot joins; typing it works too. */

const KEYS = { token: "telegramBotToken", username: "telegramBotUsername", secret: "telegramWebhookSecret" } as const;
export const TELEGRAM_WEBHOOK_PATH = "/api/telegram/webhook";

export async function botConfig() {
  const rows = await prisma.platformSetting.findMany({ where: { key: { in: Object.values(KEYS) } } });
  const get = (k: string) => rows.find((r) => r.key === k)?.value ?? null;
  const token = get(KEYS.token);
  return token ? { token, username: get(KEYS.username) ?? "", secret: get(KEYS.secret) ?? "" } : null;
}

async function call<T = unknown>(token: string, method: string, params: Record<string, unknown> = {}) {
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
    signal: AbortSignal.timeout(15_000),
  });
  const d = (await res.json().catch(() => null)) as { ok: boolean; result?: T; description?: string } | null;
  if (!d?.ok) throw new Error(d?.description ?? `Telegram ${method} failed (${res.status})`);
  return d.result as T;
}

/** Admin: checks the token, points the bot's webhook at this site and saves it. */
export async function connectBot(token: string) {
  const me = await call<{ username: string; can_join_groups: boolean }>(token, "getMe");
  const secret = randomBytes(24).toString("hex");
  await call(token, "setWebhook", {
    url: `${SITE_URL}${TELEGRAM_WEBHOOK_PATH}`,
    secret_token: secret,
    allowed_updates: ["message", "my_chat_member"],
    drop_pending_updates: true,
  });
  const save = (key: string, value: string) => prisma.platformSetting.upsert({ where: { key }, update: { value }, create: { key, value } });
  await Promise.all([save(KEYS.token, token), save(KEYS.username, me.username), save(KEYS.secret, secret)]);
  await setupBotProfile(token).catch((err) => console.error("[telegram] profile", err));
  return { username: me.username, canJoinGroups: me.can_join_groups };
}

/** What people see before they start a chat with the bot, and its command
 * menu — in Vietnamese, English and Finnish (English for everyone else).
 * The profile picture can only be set through @BotFather (/setuserpic). */
const PROFILE: Record<string, { description: string; short: string; start: string; help: string }> = {
  vi: {
    description:
      "Xin chào! Mình là trợ lý của VaraaAi — nền tảng đặt lịch miễn phí cho salon nail, tóc, mi, spa.\n\n• Hỏi mình bất cứ điều gì về VaraaAi\n• Đăng ký salon miễn phí\n• Dùng thử thẻ tích điểm miễn phí cho khách\n• Chủ salon: thêm mình vào nhóm nhân viên để nhắc báo cáo thu nhập và báo lịch hẹn mới",
    short: "Trợ lý VaraaAi: đặt lịch miễn phí cho salon, thẻ tích điểm, nhắc việc cho nhân viên.",
    start: "Bắt đầu và giới thiệu",
    help: "Mình giúp được gì?",
  },
  en: {
    description:
      "Hi! I'm the VaraaAi assistant — the free booking platform for nail, hair, lash and beauty salons.\n\n• Ask me anything about VaraaAi\n• Register your salon for free\n• Try free loyalty cards for your customers\n• Salon owners: add me to your staff group for income report reminders and new-booking alerts",
    short: "VaraaAi assistant: free salon booking, loyalty cards and reminders for your team.",
    start: "Start and introduction",
    help: "What can you do?",
  },
  fi: {
    description:
      "Hei! Olen VaraaAi-avustaja — ilmainen ajanvarausalusta kynsi-, hius-, ripsi- ja kauneussalongeille.\n\n• Kysy minulta mitä tahansa VaraaAi:sta\n• Rekisteröi salonkisi ilmaiseksi\n• Kokeile ilmaisia kanta-asiakaskortteja\n• Salongin omistaja: lisää minut henkilökunnan ryhmään muistuttamaan tuloraporteista ja kertomaan uusista varauksista",
    short: "VaraaAi-avustaja: ilmainen ajanvaraus salongeille, kanta-asiakaskortit ja muistutukset tiimille.",
    start: "Aloita ja esittely",
    help: "Mitä osaat?",
  },
};

export async function setupBotProfile(token?: string) {
  const tk = token ?? (await botConfig())?.token;
  if (!tk) throw new Error("NO_BOT");
  for (const lang of ["", "vi", "en", "fi"]) {
    const p = PROFILE[lang || "en"];
    const language_code = lang || undefined;
    await call(tk, "setMyDescription", { description: p.description, language_code });
    await call(tk, "setMyShortDescription", { short_description: p.short, language_code });
    await call(tk, "setMyCommands", {
      commands: [
        { command: "start", description: p.start },
        { command: "help", description: p.help },
      ],
      language_code,
      scope: { type: "all_private_chats" },
    });
  }
}

export async function disconnectBot() {
  const cfg = await botConfig();
  if (cfg) await call(cfg.token, "deleteWebhook").catch(() => {});
  await prisma.platformSetting.deleteMany({ where: { key: { in: Object.values(KEYS) } } });
}

/** For the admin page: whether Telegram reaches the webhook. */
export async function botStatus() {
  const cfg = await botConfig();
  if (!cfg) return null;
  const info = await call<{ url: string; pending_update_count: number; last_error_message?: string; last_error_date?: number }>(cfg.token, "getWebhookInfo").catch(
    (err: Error) => ({ url: "", pending_update_count: 0, last_error_message: err.message, last_error_date: undefined }),
  );
  const [groups, salons] = await Promise.all([
    prisma.telegramGroup.count(),
    prisma.business.count({ where: { telegramRemindersOn: true } }),
  ]);
  return {
    username: cfg.username,
    webhookOk: info.url === `${SITE_URL}${TELEGRAM_WEBHOOK_PATH}`,
    pending: info.pending_update_count,
    lastError: info.last_error_message ?? null,
    lastErrorAt: info.last_error_date ? new Date(info.last_error_date * 1000).toISOString() : null,
    groups,
    salons,
  };
}

export async function sendTelegram(chatId: string, html: string, replyMarkup?: object) {
  const cfg = await botConfig();
  if (!cfg) throw new Error("NO_BOT");
  await call(cfg.token, "sendMessage", { chat_id: chatId, text: html, parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: replyMarkup });
}

/** The salon's code for linking a group, made on first use. */
export async function linkCode(businessId: string) {
  const b = await prisma.business.findUniqueOrThrow({ where: { id: businessId }, select: { telegramLinkCode: true } });
  if (b.telegramLinkCode) return b.telegramLinkCode;
  const code = randomBytes(8).toString("hex");
  await prisma.business.update({ where: { id: businessId }, data: { telegramLinkCode: code } });
  return code;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const T = {
  vi: {
    linked: "✅ Đã kết nối nhóm <b>{group}</b> với salon <b>{salon}</b> trên VaraaAi.\n\nMặc định, bot nhắc nhân viên có lịch hẹn kết thúc quá 24 giờ chưa báo cáo thu nhập (mỗi ngày một lần). Chủ salon chọn nội dung cho nhóm này — nhắc báo cáo, lịch hẹn mới trong ngày, nhân viên nào, chi nhánh nào — ở VaraaAi › Doanh thu › Bot Telegram.",
    badCode: "Mã kết nối không đúng. Chủ salon hãy mở VaraaAi › Doanh thu › Bot Telegram và bấm “Thêm bot vào nhóm” lại.",
    private: "Xin chào! Mình là bot của VaraaAi: nhắc nhân viên báo cáo thu nhập và báo lịch hẹn mới trong ngày.\n\nChủ salon hãy mở VaraaAi › Doanh thu › Bot Telegram, rồi bấm “Thêm bot vào nhóm” để thêm mình vào nhóm nhân viên.",
    title: "⏰ <b>Nhắc báo cáo thu nhập</b> · {salon}",
    line: "{who} — {n} lịch hẹn: {days}",
    body: "Các lịch hẹn này đã kết thúc hơn 24 giờ nhưng chưa có báo cáo thu nhập. Vào VaraaAi › Lịch hẹn, mở ngày đó và bấm vào từng lịch hẹn để báo cáo:",
    allDone: "✅ <b>{salon}</b>: mọi lịch hẹn đã được báo cáo thu nhập. Cảm ơn cả nhóm!",
    allBranches: "Tất cả chi nhánh",
    booking: "📅 <b>Lịch hẹn mới hôm nay</b> · {salon}\n\n🕐 <b>{time}</b> · {service}\n💇 Nhân viên: {who}\n🙋 Khách: {customer}",
    bookingLink: "Xem lịch hẹn:",
    noStaff: "chưa chọn",
    testBookings: "✅ Bot đang hoạt động. Nhóm này sẽ nhận thông báo khi có lịch hẹn mới trong ngày ({salon}).",
    lowStock: "⚠️ <b>Sắp hết hàng</b> · {salon}\n\n📦 {item}: còn <b>{qty}</b> (tối thiểu {min})",
    lowStockLink: "Danh sách cần mua:",
    schedTitle: "📅 <b>Lịch làm việc tuần sau</b> ({week}) · {salon}",
    schedBody: "Còn {n} bạn chưa gửi lịch:",
    schedLink: "Bấm vào đây để gửi lịch mới hoặc giữ lịch cũ:",
    schedOne: "📅 Chào {who}, bạn chưa gửi <b>lịch làm việc tuần sau</b> ({week}) cho {salon}.",
  },
  en: {
    linked: "✅ Group <b>{group}</b> is now linked to <b>{salon}</b> on VaraaAi.\n\nBy default the bot reminds staff whose bookings ended over 24 hours ago without an income report (once a day). The owner chooses what this group gets — reminders, new bookings today, which staff, which branches — under VaraaAi › Income › Telegram bot.",
    badCode: "That link code isn't valid. The salon owner can open VaraaAi › Income › Telegram bot and tap “Add the bot to a group” again.",
    private: "Hi! I'm VaraaAi's bot: I remind staff to report income and post today's new bookings.\n\nSalon owners: open VaraaAi › Income › Telegram bot and tap “Add the bot to a group” to add me to your staff group.",
    title: "⏰ <b>Income report reminder</b> · {salon}",
    line: "{who} — {n} bookings: {days}",
    body: "These bookings ended over 24 hours ago without an income report. Open VaraaAi › Bookings, go to that day and tap each booking to report it:",
    allDone: "✅ <b>{salon}</b>: every booking has its income report. Thanks, team!",
    allBranches: "All branches",
    booking: "📅 <b>New booking today</b> · {salon}\n\n🕐 <b>{time}</b> · {service}\n💇 Staff: {who}\n🙋 Customer: {customer}",
    bookingLink: "See the bookings:",
    noStaff: "not chosen",
    testBookings: "✅ The bot is working. This group gets a message for every new booking made for today ({salon}).",
    lowStock: "⚠️ <b>Running low</b> · {salon}\n\n📦 {item}: <b>{qty}</b> left (minimum {min})",
    lowStockLink: "Shopping list:",
    schedTitle: "📅 <b>Next week's working hours</b> ({week}) · {salon}",
    schedBody: "{n} of you haven't sent your hours yet:",
    schedLink: "Tap here to send new hours or keep your current ones:",
    schedOne: "📅 Hi {who}, you haven't sent your <b>hours for next week</b> ({week}) to {salon} yet.",
  },
  fi: {
    linked: "✅ Ryhmä <b>{group}</b> on nyt yhdistetty salonkiin <b>{salon}</b> VaraaAi:ssa.\n\nOletuksena botti muistuttaa työntekijöitä, joiden varaus päättyi yli 24 tuntia sitten ilman tuloraporttia (kerran päivässä). Omistaja valitsee ryhmän sisällön — muistutukset, päivän uudet varaukset, työntekijät, toimipisteet — kohdassa VaraaAi › Tulot › Telegram-botti.",
    badCode: "Yhdistämiskoodi ei kelpaa. Salongin omistaja voi avata VaraaAi › Tulot › Telegram-botti ja napauttaa ”Lisää botti ryhmään” uudelleen.",
    private: "Hei! Olen VaraaAi:n botti: muistutan tuloraporteista ja kerron päivän uudet varaukset.\n\nSalongin omistaja: avaa VaraaAi › Tulot › Telegram-botti ja lisää minut henkilökunnan ryhmään napauttamalla ”Lisää botti ryhmään”.",
    title: "⏰ <b>Muistutus tuloraportista</b> · {salon}",
    line: "{who} — {n} varausta: {days}",
    body: "Nämä varaukset päättyivät yli 24 tuntia sitten ilman tuloraporttia. Avaa VaraaAi › Varaukset, siirry päivään ja raportoi jokainen varaus napauttamalla sitä:",
    allDone: "✅ <b>{salon}</b>: kaikista varauksista on tuloraportti. Kiitos, tiimi!",
    allBranches: "Kaikki toimipisteet",
    booking: "📅 <b>Uusi varaus tänään</b> · {salon}\n\n🕐 <b>{time}</b> · {service}\n💇 Työntekijä: {who}\n🙋 Asiakas: {customer}",
    bookingLink: "Katso varaukset:",
    noStaff: "ei valittu",
    testBookings: "✅ Botti toimii. Tämä ryhmä saa viestin jokaisesta tälle päivälle tehdystä uudesta varauksesta ({salon}).",
    lowStock: "⚠️ <b>Vähissä</b> · {salon}\n\n📦 {item}: <b>{qty}</b> jäljellä (minimi {min})",
    lowStockLink: "Ostoslista:",
    schedTitle: "📅 <b>Ensi viikon työvuorot</b> ({week}) · {salon}",
    schedBody: "{n} ei ole vielä lähettänyt vuorojaan:",
    schedLink: "Napauta tästä ja lähetä uudet vuorot tai pidä nykyiset:",
    schedOne: "📅 Hei {who}, et ole vielä lähettänyt <b>ensi viikon vuorojasi</b> ({week}) salongille {salon}.",
  },
};
const strings = (locale: string) => (T as Record<string, (typeof T)["vi"]>)[locale] ?? T.en;
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? String(v[k]) : m));

const salonSelect = { id: true, name: true, ownerId: true, timezone: true, defaultLocale: true, incomeRemindersSince: true, incomeReportsFrom: true } as const;
type Salon = { id: string; name: string; ownerId: string; timezone: string; defaultLocale: string; incomeRemindersSince: Date | null; incomeReportsFrom: Date | null };
type GroupRow = { id: string; chatId: string; businessId: string; notifyIncome: boolean; notifyBookings: boolean; allBranches: boolean; staffIds: unknown; locale: string | null; lastRemindedOn: string | null };

/** The languages the bot writes in; a group picks one (else the salon's). */
export const TELEGRAM_LOCALES = ["vi", "en", "fi"] as const;
const groupLocale = (g: { locale: string | null }, salonLocale: string) => g.locale ?? salonLocale;
const groupSelect = { id: true, chatId: true, businessId: true, notifyIncome: true, notifyBookings: true, allBranches: true, staffIds: true, locale: true, lastRemindedOn: true } as const;

/** The staff rows a group is limited to, or null for everyone. */
export function groupStaff(g: { staffIds: unknown }): string[] | null {
  return Array.isArray(g.staffIds) && g.staffIds.length ? g.staffIds.filter((x): x is string => typeof x === "string") : null;
}

/** "@lisa (Lisa)" tags them (Telegram notifies); otherwise the name in bold. */
const tag = (s: { name: string; telegramUsername: string | null }) => (s.telegramUsername ? `@${esc(s.telegramUsername)} (${esc(s.name)})` : `<b>${esc(s.name)}</b>`);

/** The branches a group covers: its own, or all the owner's live ones. */
async function groupSalons(g: GroupRow, home: Salon): Promise<Salon[]> {
  if (!g.allBranches) return [home];
  return prisma.business.findMany({ where: { ownerId: home.ownerId, status: "APPROVED" }, select: salonSelect, orderBy: { createdAt: "asc" } });
}

/** The reminder for a group — its branches and staff — or null when nobody is late. */
async function reminderText(g: GroupRow, home: Salon) {
  const lang = groupLocale(g, home.defaultLocale);
  const S = strings(lang);
  const salons = await groupSalons(g, home);
  const only = groupStaff(g);
  const overdue: (OverdueBooking & { branch: string; tz: string })[] = [];
  for (const b of salons) {
    for (const o of await overdueBookings(b)) {
      if (o.staffId && (!only || only.includes(o.staffId))) overdue.push({ ...o, branch: b.name, tz: b.timezone });
    }
  }
  if (overdue.length === 0) return null;
  const byStaff = new Map<string, typeof overdue>();
  for (const o of overdue) byStaff.set(o.staffId!, [...(byStaff.get(o.staffId!) ?? []), o]);
  const staff = await prisma.staff.findMany({ where: { id: { in: [...byStaff.keys()] } }, select: { id: true, name: true, telegramUsername: true } });
  const lines = staff.map((s) => {
    const items = byStaff.get(s.id) ?? [];
    const dayFmt = new Intl.DateTimeFormat(lang, { weekday: "short", day: "numeric", month: "numeric", timeZone: items[0].tz });
    const days = [...new Set(items.map((i) => dayFmt.format(new Date(i.startsAt))))].join(", ");
    const where = salons.length > 1 ? ` · ${esc(items[0].branch)}` : "";
    return "• " + fill(S.line, { who: tag(s) + where, n: items.length, days: esc(days) });
  });
  const label = salons.length > 1 ? S.allBranches : home.name;
  return [fill(S.title, { salon: esc(label) }), "", ...lines, "", S.body, `${SITE_URL}/business/dashboard/bookings`].join("\n");
}

/** Called by the reminders cron: once a salon-local day, in the daytime,
 * each group that wants income reminders gets the staff (its staff, its
 * branches) with bookings not reported 24 hours after they ended. */
export async function sendTelegramIncomeReminders() {
  if (!(await botConfig())) return 0;
  const groups = await prisma.telegramGroup.findMany({
    where: { notifyIncome: true, business: { telegramRemindersOn: true, status: "APPROVED" } },
    select: { ...groupSelect, business: { select: salonSelect } },
  });
  let sent = 0;
  for (const g of groups) {
    const tz = g.business.timezone;
    const today = formatInTimeZone(new Date(), tz, "yyyy-MM-dd");
    const hour = Number(formatInTimeZone(new Date(), tz, "H"));
    if (hour < 10 || hour >= 20 || g.lastRemindedOn === today) continue;
    try {
      const text = await reminderText(g, g.business);
      if (text) {
        await sendTelegram(g.chatId, text);
        sent++;
      }
      await prisma.telegramGroup.update({ where: { id: g.id }, data: { lastRemindedOn: today } });
    } catch (err) {
      console.error("[telegram] remind", g.businessId, g.chatId, err);
    }
  }
  return sent;
}

/** Called by the reminders cron: once a salon-local day (10:00–20:00), each
 * group that wants it gets the staff (its staff, its branches) who haven't
 * sent next week's hours yet — every day until they do. Nothing when everyone
 * has answered or the owner has the weekly schedule off. */
export async function sendTelegramScheduleReminders() {
  if (!(await botConfig())) return 0;
  const groups = await prisma.telegramGroup.findMany({
    where: { notifySchedule: true, business: { telegramRemindersOn: true, weeklyScheduleOn: true, status: "APPROVED" } },
    select: { ...groupSelect, lastScheduleOn: true, business: { select: salonSelect } },
  });
  let sent = 0;
  for (const g of groups) {
    const tz = g.business.timezone;
    const today = formatInTimeZone(new Date(), tz, "yyyy-MM-dd");
    const hour = Number(formatInTimeZone(new Date(), tz, "H"));
    if (hour < 10 || hour >= 20 || g.lastScheduleOn === today) continue;
    try {
      // Claim the day first, so two cron runs at once can't both post.
      const claimed = await prisma.telegramGroup.updateMany({
        where: { id: g.id, OR: [{ lastScheduleOn: null }, { lastScheduleOn: { not: today } }] },
        data: { lastScheduleOn: today },
      });
      if (claimed.count === 0) continue;
      const salons = await groupSalons(g, g.business);
      const { week, people } = await unansweredForNextWeek(g.business.ownerId, salons.map((s) => s.id), groupStaff(g));
      if (!week || people.length === 0) continue;
      const S = strings(groupLocale(g, g.business.defaultLocale));
      const tags = await prisma.staff.findMany({ where: { id: { in: people.map((p) => p.staffId) } }, select: { id: true, name: true, telegramUsername: true } });
      const lines = people.map((p) => "• " + tag(tags.find((t) => t.id === p.staffId) ?? { name: p.name, telegramUsername: null }));
      const label = salons.length > 1 ? S.allBranches : g.business.name;
      const link = `${SITE_URL}${WEEK_SCHEDULE_PATH}`;
      // A staff member's own group (the owner picked just them): a personal
      // message. A shared group: one list of everyone who hasn't sent yet.
      const own = groupStaff(g) !== null && people.length === 1;
      const who = tags.find((t) => t.id === people[0].staffId) ?? { name: people[0].name, telegramUsername: null };
      const text = own
        ? [fill(S.schedOne, { who: tag(who), week: weekLabel(week), salon: esc(label) }), "", S.schedLink, link].join("\n")
        : [fill(S.schedTitle, { week: weekLabel(week), salon: esc(label) }), "", fill(S.schedBody, { n: people.length }), ...lines, "", S.schedLink, link].join("\n");
      await sendTelegram(g.chatId, text);
      sent++;
    } catch (err) {
      console.error("[telegram] schedule", g.businessId, g.chatId, err);
    }
  }
  return sent;
}

/** The owner's "send now": each group that wants income reminders gets its
 * reminder (or an all-clear); a bookings-only group gets a short hello. */
export async function sendTelegramNow(businessId: string) {
  const b = await prisma.business.findUniqueOrThrow({ where: { id: businessId }, select: { ...salonSelect, telegramGroups: { select: groupSelect } } });
  let sent = 0;
  for (const g of b.telegramGroups) {
    const S = strings(groupLocale(g, b.defaultLocale));
    try {
      const text = g.notifyIncome
        ? ((await reminderText(g, b)) ?? fill(S.allDone, { salon: esc(g.allBranches ? S.allBranches : b.name) }))
        : fill(S.testBookings, { salon: esc(g.allBranches ? S.allBranches : b.name) });
      await sendTelegram(g.chatId, text);
      sent++;
    } catch (err) {
      console.error("[telegram] send now", businessId, g.chatId, err);
    }
  }
  return sent;
}

/** A booking was just made for today: the groups that want new bookings —
 * of this branch (or all branches) and this staff member (or everyone). */
export async function telegramNewBooking(bookingId: string) {
  if (!(await botConfig())) return;
  const bk = await prisma.booking.findUnique({
    where: { id: bookingId },
    select: {
      startsAt: true,
      endsAt: true,
      staffId: true,
      service: { select: { name: true } },
      customer: { select: { name: true } },
      staff: { select: { name: true, telegramUsername: true } },
      business: { select: { id: true, name: true, ownerId: true, timezone: true, defaultLocale: true } },
    },
  });
  if (!bk) return;
  const tz = bk.business.timezone;
  if (formatInTimeZone(new Date(), tz, "yyyy-MM-dd") !== formatInTimeZone(bk.startsAt, tz, "yyyy-MM-dd")) return;
  const groups = await prisma.telegramGroup.findMany({
    where: {
      notifyBookings: true,
      business: { telegramRemindersOn: true, status: "APPROVED" },
      OR: [{ businessId: bk.business.id }, { allBranches: true, business: { ownerId: bk.business.ownerId } }],
    },
    select: { chatId: true, staffIds: true, locale: true, business: { select: { defaultLocale: true } } },
  });
  const done = new Set<string>();
  for (const g of groups) {
    const only = groupStaff(g);
    if (done.has(g.chatId) || (only && (!bk.staffId || !only.includes(bk.staffId)))) continue;
    done.add(g.chatId);
    const S = strings(groupLocale(g, g.business.defaultLocale));
    const time = `${formatInTimeZone(bk.startsAt, tz, "HH:mm")}–${formatInTimeZone(bk.endsAt, tz, "HH:mm")}`;
    const text = [
      fill(S.booking, {
        salon: esc(bk.business.name),
        time,
        service: esc(bk.service.name),
        who: bk.staff ? tag(bk.staff) : S.noStaff,
        customer: esc(bk.customer.name ?? "—"),
      }),
      "",
      `${S.bookingLink} ${SITE_URL}/business/dashboard/bookings`,
    ].join("\n");
    await sendTelegram(g.chatId, text).catch((err) => console.error("[telegram] booking", g.chatId, err));
  }
}

/** Groups that follow the salon's stock: an item ran low at a branch. */
export async function telegramLowStock(itemId: string, businessId: string, qty: number, min: number) {
  if (!(await botConfig())) return;
  const [item, business] = await Promise.all([
    prisma.inventoryItem.findUnique({ where: { id: itemId }, select: { name: true, brand: true } }),
    prisma.business.findUnique({ where: { id: businessId }, select: { id: true, name: true, ownerId: true } }),
  ]);
  if (!item || !business) return;
  const groups = await prisma.telegramGroup.findMany({
    where: {
      notifyStock: true,
      business: { telegramRemindersOn: true, status: "APPROVED" },
      OR: [{ businessId }, { allBranches: true, business: { ownerId: business.ownerId } }],
    },
    select: { chatId: true, locale: true, business: { select: { defaultLocale: true } } },
  });
  const done = new Set<string>();
  for (const g of groups) {
    if (done.has(g.chatId)) continue;
    done.add(g.chatId);
    const S = strings(groupLocale(g, g.business.defaultLocale));
    const name = item.brand ? `${item.brand} ${item.name}` : item.name;
    const text = [fill(S.lowStock, { salon: esc(business.name), item: esc(name), qty, min }), "", `${S.lowStockLink} ${SITE_URL}/business/dashboard/inventory?tab=buy`].join("\n");
    await sendTelegram(g.chatId, text).catch((err) => console.error("[telegram] low stock", g.chatId, err));
  }
}

interface Update {
  message?: {
    chat: { id: number; type: string; title?: string };
    from?: { first_name?: string; language_code?: string; is_bot?: boolean };
    text?: string;
    migrate_to_chat_id?: number;
  };
  my_chat_member?: { chat: { id: number }; new_chat_member: { status: string } };
}

/** Webhook: links groups ("/start <code>"), follows group upgrades and drops
 * groups the bot was removed from. */
export async function handleUpdate(u: Update) {
  const removed = u.my_chat_member && ["left", "kicked"].includes(u.my_chat_member.new_chat_member.status);
  if (removed) {
    await prisma.telegramGroup.deleteMany({ where: { chatId: String(u.my_chat_member!.chat.id) } });
    return;
  }
  const m = u.message;
  if (!m) return;
  const chatId = String(m.chat.id);
  // A group that became a supergroup gets a new id.
  if (m.migrate_to_chat_id) {
    await prisma.telegramGroup.updateMany({ where: { chatId }, data: { chatId: String(m.migrate_to_chat_id) } });
    return;
  }
  const cmd = m.text?.trim().match(/^\/(start|connect|help)(?:@\w+)?(?:\s+(\S+))?/i);
  if (m.chat.type === "private") {
    if (!m.text || m.from?.is_bot) return;
    const lang = chatLocale(m.from?.language_code);
    if (cmd) return void (await sendTelegram(chatId, welcome(lang, m.from?.first_name), linksKeyboard(lang)));
    return void (await chatReply(chatId, m.text, lang, m.from?.first_name ?? ""));
  }
  if (!cmd) return;
  const code = cmd[2];
  if (!["group", "supergroup"].includes(m.chat.type) || !code) return;
  const b = await prisma.business.findUnique({ where: { telegramLinkCode: code }, select: { id: true, name: true, defaultLocale: true } });
  if (!b) {
    await sendTelegram(chatId, [strings("vi").badCode, "—", strings("en").badCode].join("\n\n"));
    return;
  }
  const title = (m.chat.title ?? "Telegram").slice(0, 255);
  await prisma.telegramGroup.upsert({
    where: { businessId_chatId: { businessId: b.id, chatId } },
    create: { businessId: b.id, chatId, title },
    update: { title },
  });
  await sendTelegram(chatId, fill(strings(b.defaultLocale).linked, { group: esc(title), salon: esc(b.name) }));
}

/* ---------- Private chats: the VaraaAi assistant ---------- */

const CHAT = {
  vi: {
    hello: "Xin chào{name}! 👋 Mình là trợ lý của <b>VaraaAi</b> — nền tảng đặt lịch miễn phí cho salon nail, tóc, mi, spa.\n\nBạn có thể hỏi mình bất cứ điều gì, ví dụ:\n• VaraaAi giúp salon của tôi thế nào?\n• Đăng ký salon như thế nào?\n• Thẻ tích điểm miễn phí dùng ra sao?",
    apply: "✨ Đăng ký salon miễn phí",
    lite: "💳 Thẻ tích điểm miễn phí",
    site: "🌐 VaraaAi.com",
    busy: "Mình đang hơi bận, bạn thử lại sau ít phút nhé. Hoặc để lại câu hỏi tại varaaai.com/support.",
    slow: "Bạn nhắn hơi nhanh 😊 Đợi mình một chút rồi hỏi tiếp nhé.",
  },
  en: {
    hello: "Hi{name}! 👋 I'm the <b>VaraaAi</b> assistant — the free booking platform for nail, hair, lash and beauty salons.\n\nAsk me anything, for example:\n• How does VaraaAi help my salon?\n• How do I register my salon?\n• How do the free loyalty cards work?",
    apply: "✨ Register your salon free",
    lite: "💳 Free loyalty cards",
    site: "🌐 VaraaAi.com",
    busy: "I'm a little busy right now — please try again in a few minutes, or leave your question at varaaai.com/support.",
    slow: "You're typing fast 😊 Give me a moment before the next question.",
  },
  fi: {
    hello: "Hei{name}! 👋 Olen <b>VaraaAi</b>-avustaja — ilmainen ajanvarausalusta kynsi-, hius-, ripsi- ja kauneussalongeille.\n\nKysy mitä tahansa, esimerkiksi:\n• Miten VaraaAi auttaa salonkiani?\n• Miten rekisteröin salongin?\n• Miten ilmaiset kanta-asiakaskortit toimivat?",
    apply: "✨ Rekisteröi salonki ilmaiseksi",
    lite: "💳 Ilmaiset kanta-asiakaskortit",
    site: "🌐 VaraaAi.com",
    busy: "Olen hetken kiireinen — yritä muutaman minuutin päästä uudelleen tai jätä kysymys osoitteessa varaaai.com/support.",
    slow: "Kirjoitat nopeasti 😊 Odota hetki ennen seuraavaa kysymystä.",
  },
};
type ChatLang = keyof typeof CHAT;
const chatLocale = (code?: string): ChatLang => (code?.startsWith("vi") ? "vi" : code?.startsWith("fi") ? "fi" : "en");
const sitePath = (lang: ChatLang, path: string) => `${SITE_URL}${lang === "vi" ? "" : `/${lang}`}${path}`;

function welcome(lang: ChatLang, firstName?: string) {
  return fill(CHAT[lang].hello, { name: firstName ? ` ${esc(firstName)}` : "" });
}

/** Buttons under the bot's replies: sign up, free loyalty cards, the site. */
function linksKeyboard(lang: ChatLang) {
  const c = CHAT[lang];
  return {
    inline_keyboard: [
      [{ text: c.apply, url: sitePath(lang, "/business/apply") }],
      [{ text: c.lite, url: sitePath(lang, "/loyalty-lite") }],
      [{ text: c.site, url: sitePath(lang, "/business") }],
    ],
  };
}

/** The assistant writes markdown with site paths; Telegram wants HTML with full links. */
function toTelegramHtml(md: string, lang: ChatLang) {
  const links: string[] = [];
  let text = md.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_all, label: string, href: string) => {
    const url = href.startsWith("/") ? sitePath(lang, href) : href;
    links.push(`<a href="${esc(url)}">${esc(label)}</a>`);
    return `\u0000${links.length - 1}\u0000`;
  });
  text = esc(text)
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
    .replace(/^#{1,6}\s*(.+)$/gm, "<b>$1</b>")
    .replace(/^\s*[-*]\s+/gm, "• ")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>");
  return text.replace(/\u0000(\d+)\u0000/g, (_m, i: string) => links[Number(i)]);
}

/** Recent turns per private chat, so follow-up questions make sense. Kept in
 * memory: a restart only forgets the context, never anything that matters. */
const memory = new Map<string, { at: number; turns: { fromUser: boolean; content: string }[]; recent: number[] }>();
const HOUR_MS = 60 * 60 * 1000;

async function chatReply(chatId: string, text: string, lang: ChatLang, name: string) {
  const now = Date.now();
  const m = memory.get(chatId);
  const state = m && now - m.at < 6 * HOUR_MS ? m : { at: now, turns: [], recent: [] };
  state.recent = state.recent.filter((t) => now - t < HOUR_MS);
  if (state.recent.length >= 30) return void (await sendTelegram(chatId, esc(CHAT[lang].slow)));
  state.recent.push(now);
  state.at = now;
  state.turns.push({ fromUser: true, content: text.slice(0, 1500) });
  memory.set(chatId, state);
  if (memory.size > 2000) memory.delete(memory.keys().next().value!);

  const cfg = await botConfig();
  if (cfg) await call(cfg.token, "sendChatAction", { chat_id: chatId, action: "typing" }).catch(() => {});
  const reply = await generateSupportReply({
    context: { role: "guest", name, businessNames: [], locale: lang, channel: "telegram" },
    history: state.turns,
  }).catch(() => null);
  if (!reply) return void (await sendTelegram(chatId, esc(CHAT[lang].busy), linksKeyboard(lang)));
  state.turns.push({ fromUser: false, content: reply });
  state.turns = state.turns.slice(-12);
  // The buttons once in a while, not under every answer.
  const showButtons = state.turns.filter((t) => !t.fromUser).length % 3 === 1;
  await sendTelegram(chatId, toTelegramHtml(reply, lang), showButtons ? linksKeyboard(lang) : undefined);
}
