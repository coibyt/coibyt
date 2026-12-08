import bcrypt from "bcryptjs";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export type GuestFields = { guestName?: string; guestEmail?: string; guestPhone?: string; guestPassword?: string };

/**
 * The customer of a Life booking: the signed-in user, or a guest whose
 * account is found (password must match) or created, as on /api/bookings.
 */
export async function lifeCustomer(g: GuestFields): Promise<{ id: string; email: string } | { error: string; status: number }> {
  const session = await auth();
  if (session?.user) return { id: session.user.id, email: session.user.email ?? "" };
  if (!g.guestName || !g.guestEmail || !g.guestPhone || !g.guestPassword) return { error: "GUEST_INFO_REQUIRED", status: 400 };
  const existing = await prisma.user.findUnique({ where: { email: g.guestEmail } });
  if (existing) {
    const ok = existing.password && (await bcrypt.compare(g.guestPassword, existing.password));
    if (!ok) return { error: "EMAIL_IN_USE", status: 409 };
    return { id: existing.id, email: existing.email };
  }
  const created = await prisma.user.create({
    data: { name: g.guestName, email: g.guestEmail, phone: g.guestPhone, password: await bcrypt.hash(g.guestPassword, 12) },
  });
  return { id: created.id, email: created.email };
}
