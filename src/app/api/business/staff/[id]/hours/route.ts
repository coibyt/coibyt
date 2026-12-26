import { NextResponse } from "next/server";
import { z } from "zod";
import { getBusinessAccess, requireOwnerOnly } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { staffHoursSchema } from "@/lib/validations";
import { copyPeriodToBranches, mirrorBranchHours, syncedBranchRows } from "@/lib/staff-branches";

const dateString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable();

const putSchema = z.object({
  /** Period being saved. */
  from: dateString.optional(),
  until: dateString.optional(),
  /** Period being replaced — omitted means the open-ended (no range) one. */
  oldFrom: dateString.optional(),
  oldUntil: dateString.optional(),
  hours: staffHoursSchema,
  /** From the calendar's drag: the other branches (business ids) to give the
   * same change; when given, the usual whole-schedule sync is skipped. */
  branches: z.array(z.string().cuid()).max(50).optional(),
  /** Dates whose one-day change makes way for the weekly schedule being saved. */
  dropDays: z.array(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)).max(400).optional(),
});

async function assertOwnership(businessId: string, staffId: string) {
  return prisma.staff.findFirst({ where: { id: staffId, businessId } });
}

/** Read-only for anyone on the salon's team — the shared calendar shows every
 * column's working hours. Only the owner can change them (PUT below). */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const access = await getBusinessAccess();
  if (!access) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  if (!(await assertOwnership(access.business.id, id))) {
    return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  }

  const hours = await prisma.staffHours.findMany({ where: { staffId: id } });
  return NextResponse.json({ hours });
}

/** Saves one schedule period for the staff member. A period is identified by
 * its date range; saving replaces the period being edited and any other period
 * with the same range. An empty `hours` array means "no custom schedule" for
 * that period (they follow the salon's own opening hours). Accepts the old bare
 * array too, which saves the open-ended period. With Staff.syncBranchHours on,
 * the person's other branches get the same schedule. */
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  if (!(await assertOwnership(owned.businessId, id))) {
    return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  }

  const raw = await req.json();
  const parsed = Array.isArray(raw)
    ? staffHoursSchema.safeParse(raw).success
      ? { success: true as const, data: { hours: raw, from: null, until: null, oldFrom: null, oldUntil: null } }
      : { success: false as const, error: { flatten: () => ({}) } }
    : putSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const { hours, from, until, oldFrom, oldUntil } = parsed.data;
  const branches = "branches" in parsed.data ? parsed.data.branches : undefined;
  const dropDays = ("dropDays" in parsed.data ? parsed.data.dropDays : undefined) ?? [];

  if (from && until && from > until) {
    return NextResponse.json({ error: "INVALID_RANGE" }, { status: 400 });
  }
  const newFrom = from ?? null;
  const newUntil = until ?? null;

  // With the branches kept the same, a dropped day goes there too — or it
  // would go on hiding the new schedule at the other branch.
  const dropIds = dropDays.length ? [id, ...(await syncedBranchRows(id))] : [];

  await prisma.$transaction([
    ...dropDays.map((d) => prisma.staffHours.deleteMany({ where: { staffId: { in: dropIds }, validFrom: d, validUntil: d } })),
    prisma.staffHours.deleteMany({
      where: {
        staffId: id,
        OR: [
          { validFrom: oldFrom ?? null, validUntil: oldUntil ?? null },
          { validFrom: newFrom, validUntil: newUntil },
        ],
      },
    }),
    ...(hours.length > 0
      ? [
          prisma.staffHours.createMany({
            data: hours.map((h) => ({
              ...h,
              staffId: id,
              validFrom: newFrom,
              validUntil: newUntil,
            })),
          }),
        ]
      : []),
  ]);
  // A drag on the calendar changes the branches the owner ticked (none by
  // default); any other edit syncs the person's branches as usual.
  const synced = branches ? await copyPeriodToBranches(id, branches, { hours, from: newFrom, until: newUntil }) : await mirrorBranchHours(id);

  return NextResponse.json({ ok: true, synced });
}
