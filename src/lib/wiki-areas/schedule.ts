/** When queued "Làm đẹp theo khu vực" posts go live. There is no job runner:
 * every queued post gets a `publishAt` from the schedule, and the pages show
 * the posts whose time has passed. Changing the schedule or the queue
 * re-times only the posts that are still waiting. */
import { fromZonedTime } from "date-fns-tz";
import { prisma } from "@/lib/prisma";

export interface AreaSchedule {
  paused: boolean;
  /** `count` posts per week, or per day. */
  mode: "week" | "day";
  count: number;
}

const KEY = "wikiAreaSchedule";
const TZ = "Europe/Helsinki";
export const DEFAULT_SCHEDULE: AreaSchedule = { paused: false, mode: "week", count: 3 };
export const MAX_COUNT = { week: 21, day: 10 } as const;

export async function getAreaSchedule(): Promise<AreaSchedule> {
  try {
    const row = await prisma.platformSetting.findUnique({ where: { key: KEY } });
    if (row) return { ...DEFAULT_SCHEDULE, ...(JSON.parse(row.value) as Partial<AreaSchedule>) };
  } catch {
    // No setting yet: the default.
  }
  return DEFAULT_SCHEDULE;
}

export async function setAreaSchedule(s: AreaSchedule) {
  await prisma.platformSetting.upsert({ where: { key: KEY }, update: { value: JSON.stringify(s) }, create: { key: KEY, value: JSON.stringify(s) } });
  await retimeQueue(s);
}

const ymd = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: TZ });
const at = (day: string, hour: number, minute = 0) => fromZonedTime(`${day}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00`, TZ);
const addDays = (day: string, n: number) => {
  const d = new Date(`${day}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

/** The times of one day (day mode) or one week (week mode, from its Monday), Helsinki time. */
function periodSlots(s: AreaSchedule, start: string): Date[] {
  const c = Math.min(Math.max(1, Math.round(s.count)), MAX_COUNT[s.mode]);
  if (s.mode === "day") return Array.from({ length: c }, (_, i) => { const m = 8 * 60 + Math.floor((i * 12 * 60) / c); return at(start, Math.floor(m / 60), m % 60); });
  // Spread over the week: 3 a week = Monday, Wednesday, Friday; more than 7 = two or three a day.
  const perDay = new Map<number, number>();
  return Array.from({ length: c }, (_, i) => {
    const day = Math.floor((i * 7) / c);
    const k = perDay.get(day) ?? 0;
    perDay.set(day, k + 1);
    return at(addDays(start, day), 9 + 4 * k);
  });
}

/** The next `n` publishing times after `after`. */
export function nextSlots(s: AreaSchedule, n: number, after = new Date()): Date[] {
  const out: Date[] = [];
  let start = ymd(after);
  if (s.mode === "week") {
    const dow = (new Date(`${start}T12:00:00Z`).getUTCDay() + 6) % 7; // Monday = 0
    start = addDays(start, -dow);
  }
  for (let guard = 0; out.length < n && guard < 5000; guard++) {
    for (const t of periodSlots(s, start)) if (t > after && out.length < n) out.push(t);
    start = addDays(start, s.mode === "week" ? 7 : 1);
  }
  return out;
}

/** Give every post still waiting its time, in queue order. */
export async function retimeQueue(s?: AreaSchedule) {
  const schedule = s ?? (await getAreaSchedule());
  const now = new Date();
  const waiting = await prisma.wikiAreaPost.findMany({
    where: { OR: [{ publishAt: null }, { publishAt: { gt: now } }] },
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
    select: { id: true },
  });
  const times = schedule.paused ? [] : nextSlots(schedule, waiting.length, now);
  await prisma.$transaction(waiting.map((p, i) => prisma.wikiAreaPost.update({ where: { id: p.id }, data: { publishAt: times[i] ?? null } })));
}
