import { cookies } from "next/headers";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { Business } from "@prisma/client";

export const ACTIVE_BUSINESS_COOKIE = "varaaai_business";
/** Set by an admin who opens a salon's dashboard to build its website for it
 * ("Làm website hộ") — only honoured while that salon has a WebsiteRequest
 * IN_PROGRESS, i.e. the salon asked for it. */
export const ADMIN_ACT_COOKIE = "varaaai_admin_act";

/** Every branch the user owns, oldest first. */
export async function listOwnedBusinesses(userId: string) {
  return prisma.business.findMany({ where: { ownerId: userId }, orderBy: { createdAt: "asc" } });
}

export type StaffSection = "services" | "products" | "bookings" | "customers" | "hours" | "reviews";

export interface StaffPermissions {
  services: boolean;
  products: boolean;
  bookings: boolean;
  customers: boolean;
  hours: boolean;
  reviews: boolean;
}

const OWNER_PERMISSIONS: StaffPermissions = {
  services: true,
  products: true,
  bookings: true,
  customers: true,
  hours: true,
  reviews: true,
};

export interface BusinessAccess {
  business: Business;
  isOwner: boolean;
  staffId?: string;
  permissions: StaffPermissions;
  /** Separate from `permissions.bookings` — a staff member can see the
   * bookings calendar without seeing customers' phone/email on each booking
   * unless this is also granted. */
  canViewCustomerContactInfo: boolean;
  /** Staff only: contact info only on the day of a booking with that
   * customer (src/lib/contact-visibility.ts). Always false for the owner. */
  contactTodayOnly: boolean;
  /** May open a customer's history ("Chi tiết khách hàng") from a booking.
   * Always true for the owner. Staff with the Customers section always can. */
  canViewCustomerDetails: boolean;
  /** May scan stock in and out (src/lib/inventory.ts). Always true for the owner. */
  canUseInventory: boolean;
  /** Always true for the owner; for staff, false means booking views and
   * actions are confined to bookings assigned to this staff member. */
  canViewAllBookings: boolean;
  /** Staff only: can see every dashboard page (Fanpage, Trang landing,
   * Marketing, Thẻ quà tặng, Thẻ tích điểm, Hỗ trợ, plus all five
   * `permissions` sections, forced true) but never Staff management or
   * Settings, and never anything this doesn't already independently permit —
   * every write endpoint still checks its own permission/ownership exactly
   * as before, so this only ever adds visibility, never an edit ability.
   * See requireOwnerOrReadOnlyViewer. */
  viewOnlyEverywhere: boolean;
}

/** Resolves the signed-in user to the business they can act on — either as
 * the owner, or as an active staff member with their own login. Staff
 * management and Settings are intentionally never granted here: those stay
 * gated behind `isOwner` at each call site regardless of the permission
 * flags, since they touch credentials, payout details and the staff roster
 * itself. */
export async function getBusinessAccess(): Promise<BusinessAccess | null> {
  const session = await auth();
  if (!session?.user) return null;

  if (session.user.role === "ADMIN") {
    const actId = (await cookies()).get(ADMIN_ACT_COOKIE)?.value;
    if (actId) {
      const request = await prisma.websiteRequest.findFirst({
        where: { businessId: actId, status: "IN_PROGRESS" },
        select: { business: true },
      });
      if (request?.business) {
        return {
          business: request.business,
          isOwner: true,
          permissions: OWNER_PERMISSIONS,
          canViewCustomerContactInfo: false,
          contactTodayOnly: false,
          canViewCustomerDetails: true,
          canUseInventory: true,
          canViewAllBookings: true,
          viewOnlyEverywhere: false,
        };
      }
    }
  }

  const ownedAll = await listOwnedBusinesses(session.user.id);
  // An owner can run several branches; the one they last switched to (see
  // /api/business/switch) is the active one, defaulting to their first.
  const preferredId = (await cookies()).get(ACTIVE_BUSINESS_COOKIE)?.value;
  const owned = ownedAll.find((b) => b.id === preferredId) ?? ownedAll[0];
  if (owned) {
    return {
      business: owned,
      isOwner: true,
      permissions: OWNER_PERMISSIONS,
      canViewCustomerContactInfo: true,
      contactTodayOnly: false,
      canViewCustomerDetails: true,
      canUseInventory: true,
      canViewAllBookings: true,
      viewOnlyEverywhere: false,
    };
  }

  const staff = await prisma.staff.findFirst({
    where: { userId: session.user.id, active: true },
    include: { business: true },
  });
  if (!staff) return null;

  // Someone who also works at the owner's other branches (Staff.branchGroup)
  // acts as their Staff row at the branch they switched to; permissions stay
  // the ones set on their login's own row.
  let here = staff;
  if (staff.branchGroup && preferredId && preferredId !== staff.businessId) {
    const other = await prisma.staff.findFirst({
      where: { branchGroup: staff.branchGroup, businessId: preferredId, active: true, business: { ownerId: staff.business.ownerId } },
      include: { business: true },
    });
    if (other) here = other;
  }

  return {
    business: here.business,
    isOwner: false,
    staffId: here.id,
    permissions: staff.canViewAllPagesReadOnly
      ? OWNER_PERMISSIONS
      : {
          services: staff.canViewServices,
          products: staff.canViewProducts,
          bookings: staff.canViewBookings,
          customers: staff.canViewCustomers,
          hours: staff.canViewHours,
          reviews: staff.canViewReviews,
        },
    canViewCustomerContactInfo: staff.canViewCustomerContactInfo,
    contactTodayOnly: staff.contactTodayOnly,
    canViewCustomerDetails: staff.canViewCustomerDetails || staff.canViewCustomers || staff.canViewAllPagesReadOnly,
    canUseInventory: staff.canUseInventory,
    canViewAllBookings: staff.canViewAllBookings,
    viewOnlyEverywhere: staff.canViewAllPagesReadOnly,
  };
}

/** The staff id a booking query/action must be confined to — null when the
 * caller may see everyone's bookings (owner, or unrestricted staff). */
export function bookingStaffScope(access: BusinessAccess): string | null {
  if (access.isOwner || access.canViewAllBookings) return null;
  return access.staffId ?? null;
}

/** The staff id a booking CHANGE must be confined to — null only for the
 * owner. Staff who may see everyone's calendar still only act on their own
 * bookings and personal time, and only add new ones in their own column. */
export function bookingActionScope(access: BusinessAccess): string | null {
  if (access.isOwner) return null;
  return access.staffId ?? null;
}

/** Returns the signed-in user's own Business row (as owner or permitted
 * staff), or null. Used to gate every business-dashboard page and API route
 * behind real access — see `getBusinessAccess` for what "access" means. */
export async function getOwnedBusiness() {
  return (await getBusinessAccess())?.business ?? null;
}

/** Same, but throws a 404-worthy null for API routes that require it. */
export async function requireOwnedBusinessId(): Promise<string | null> {
  const business = await getOwnedBusiness();
  return business?.id ?? null;
}

/** For pages/routes that must stay owner-only no matter what a staff
 * member's permission flags say — Settings and Staff management. */
export async function requireOwnerOnly(): Promise<{ businessId: string } | null> {
  const access = await getBusinessAccess();
  if (!access?.isOwner) return null;
  return { businessId: access.business.id };
}

/** For a dashboard page that's otherwise owner-only (Fanpage, Trang
 * landing, Marketing, Thẻ quà tặng, Thẻ tích điểm, Hỗ trợ) but should also
 * let a "view all pages, read-only" staff member load it. Never use this to
 * gate a write action — those routes keep calling `requireOwnerOnly`
 * unchanged, which is what actually keeps this staff member read-only: they
 * can reach the page, but every save/send/delete button on it still 403s
 * for them exactly as before. Never for Staff management or Settings. */
export async function requireOwnerOrReadOnlyViewer(): Promise<
  { businessId: string; isOwner: boolean } | null
> {
  const access = await getBusinessAccess();
  if (!access || !(access.isOwner || access.viewOnlyEverywhere)) return null;
  return { businessId: access.business.id, isOwner: access.isOwner };
}

/** For a "view-only" dashboard section a staff member's permissions might
 * or might not cover (services, bookings, customers, hours, reviews). The
 * owner always passes. */
export async function requireSectionBusinessId(
  section: StaffSection
): Promise<string | null> {
  const access = await getBusinessAccess();
  if (!access) return null;
  if (access.isOwner) return access.business.id;
  return access.permissions[section] ? access.business.id : null;
}

/** For actions that should stay blocked until the business is actually
 * live — e.g. posting services — not just ownership. A business reaches
 * APPROVED either via admin review or automatically once its owner
 * verifies their email (see /api/auth/verify-email), so this is really
 * "has the owner verified their email (or been approved) yet". */
export async function requireApprovedOwnedBusinessId(): Promise<
  { businessId: string } | { error: "FORBIDDEN" | "NOT_APPROVED" }
> {
  const business = await getOwnedBusiness();
  if (!business) return { error: "FORBIDDEN" };
  if (business.status !== "APPROVED") return { error: "NOT_APPROVED" };
  return { businessId: business.id };
}

/** The branches whose customers this viewer may see together. An owner sees
 * every branch they run; staff see only the branch they work at. */
export async function customerScopeBusinessIds(access: BusinessAccess): Promise<string[]> {
  if (!access.isOwner) return [access.business.id];
  const branches = await prisma.business.findMany({
    where: { ownerId: access.business.ownerId },
    select: { id: true },
  });
  return branches.map((b) => b.id);
}
