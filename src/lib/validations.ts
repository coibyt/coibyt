import { SITE_THEME_KEYS, type SiteThemeKey } from "@/lib/site-theme";
import { SITE_DESIGNS } from "@/lib/site-designs";
import { z } from "zod";
import { SUPPORTED_CURRENCIES } from "@/lib/money";

export const registerSchema = z
  .object({
    name: z.string().min(2).max(100),
    email: z.string().email(),
    // No assumed country code — this platform serves customers signing up
    // from many different countries, so the field just takes whatever
    // format they naturally type (ideally with their own "+CC" prefix).
    phone: z.string().min(6).max(30),
    password: z.string().min(8).max(72),
    confirmPassword: z.string(),
    locale: z.string().max(10).optional(),
    emailMarketingOptIn: z.boolean().optional(),
    smsMarketingOptIn: z.boolean().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "PASSWORD_MISMATCH",
    path: ["confirmPassword"],
  });

export const businessApplicationSchema = z.object({
  name: z.string().min(2).max(120),
  description: z.string().max(2000).optional(),
  categoryId: z.string().cuid(),
  addressLine: z.string().min(3).max(200),
  city: z.string().min(2).max(100),
  phone: z.string().min(6).max(20),
  // Populated when the owner picks an address-autocomplete suggestion —
  // absent if they just typed free text without selecting one.
  lat: z.number().min(-90).max(90).optional(),
  lng: z.number().min(-180).max(180).optional(),
  // Drives the salon's timezone (see timezoneForCountry in src/lib/countries.ts)
  // — required so every new business has a real timezone from day one.
  country: z.string().length(2),
});

// Used when someone applies to list a business while signed out — the same
// application fields as businessApplicationSchema, plus the account details
// needed to create their user row in the same request (see
// /api/business/apply). That new account is both the business owner AND,
// once email-verified, an ordinary customer account.
export const businessApplicationWithAccountSchema = businessApplicationSchema.extend({
  ownerName: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8).max(72),
  emailMarketingOptIn: z.boolean().optional(),
  smsMarketingOptIn: z.boolean().optional(),
  locale: z.enum(["vi", "en", "fi", "de"]).optional(),
});

/** The 3-field sign-up on the salon-owner page (salon name, email, password).
 * Address, phone and services are filled in later in the dashboard. */
export const businessQuickApplySchema = z.object({
  quick: z.literal(true),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8).max(72),
  country: z.string().length(2),
  locale: z.enum(["vi", "en", "fi", "de"]).optional(),
});

export const serviceSchema = z.object({
  name: z.string().min(2).max(120),
  description: z.string().max(2000).optional(),
  // null clears it (the service moved to a custom group, or to none).
  categoryId: z.string().cuid().nullable().optional(),
  // The salon's own menu section (ServiceGroup); null/absent = ungrouped.
  groupId: z.string().cuid().nullable().optional(),
  durationMin: z.coerce.number().int().min(5).max(600),
  bufferMin: z.coerce.number().int().min(0).max(180).default(0),
  priceCents: z.coerce.number().int().min(0),
  depositCents: z.coerce.number().int().min(0).optional(),
  currency: z.enum(SUPPORTED_CURRENCIES).default("VND"),
  videoUrl: z.string().url().max(300).optional().or(z.literal("")),
  staffAssignments: z
    .array(
      z.object({
        staffId: z.string().cuid(),
        priceCentsOverride: z.number().int().min(0).optional(),
        durationMinOverride: z.number().int().min(5).optional(),
      })
    )
    .optional(),
});

export const serviceAddOnSchema = z.object({
  name: z.string().min(2).max(120),
  priceCents: z.coerce.number().int().min(0),
  durationMin: z.coerce.number().int().min(0).max(300).default(0),
});

export const serviceAddOnLinksSchema = z.array(z.string().cuid());

export const staffSchema = z.object({
  name: z.string().min(2).max(120),
  title: z.string().max(120).optional(),
  bio: z.string().max(2000).optional(),
  avatarUrl: z.string().url().optional().or(z.literal("")),
  serviceIds: z.array(z.string().cuid()).optional(),
  // A login is optional — leaving both blank keeps the staff member as a
  // schedulable name with no dashboard access of their own.
  email: z.string().email().max(180).optional().or(z.literal("")),
  password: z.string().min(8).max(72).optional().or(z.literal("")),
  canViewServices: z.boolean().optional(),
  canViewProducts: z.boolean().optional(),
  canViewBookings: z.boolean().optional(),
  canViewCustomers: z.boolean().optional(),
  canViewHours: z.boolean().optional(),
  canViewReviews: z.boolean().optional(),
  canViewCustomerContactInfo: z.boolean().optional(),
  contactTodayOnly: z.boolean().optional(),
  canViewCustomerDetails: z.boolean().optional(),
  canUseInventory: z.boolean().optional(),
  canViewAllBookings: z.boolean().optional(),
  canViewAllPagesReadOnly: z.boolean().optional(),
  // Minutes of advance notice customers must give to book this staff member.
  leadTimeMinutes: z.coerce.number().int().min(0).max(1440).optional(),
  staffMessage: z.string().max(2000).optional().or(z.literal("")),
  videoUrls: z.array(z.string().url().max(300).or(z.literal(""))).max(5).optional(),
  // Optional custom weekly schedule set at creation time — omitted/empty
  // means the staff member simply follows the salon's own opening hours.
  hours: z
    .array(
      z.object({
        weekday: z.number().int().min(0).max(6),
        openMinute: z.number().int().min(0).max(1439),
        closeMinute: z.number().int().min(1).max(1440),
      })
    )
    .max(7)
    .optional(),
});

export const businessHoursSchema = z
  .array(
    z
      .object({
        weekday: z.number().int().min(0).max(6),
        openMinute: z.number().int().min(0).max(1439),
        closeMinute: z.number().int().min(0).max(1440),
      })
      .refine((h) => h.closeMinute > h.openMinute, "CLOSE_BEFORE_OPEN")
  )
  .max(28)
  // Several windows on one day are fine (a lunch break), overlapping ones aren't.
  .refine(
    (list) =>
      [0, 1, 2, 3, 4, 5, 6].every((d) => {
        const day = list.filter((h) => h.weekday === d).sort((a, b) => a.openMinute - b.openMinute);
        return day.every((h, i) => i === 0 || h.openMinute >= day[i - 1].closeMinute);
      }),
    "OVERLAP"
  );

/** A staff member's own hours: like the salon's, except a window may be
 * empty (start = end) — the owner drags both edges together on the calendar
 * to take that day off, and can drag them apart again later. */
export const staffHoursSchema = z
  .array(
    z
      .object({
        weekday: z.number().int().min(0).max(6),
        openMinute: z.number().int().min(0).max(1440),
        closeMinute: z.number().int().min(0).max(1440),
      })
      .refine((h) => h.closeMinute >= h.openMinute, "CLOSE_BEFORE_OPEN")
  )
  .max(28)
  .refine(
    (list) =>
      [0, 1, 2, 3, 4, 5, 6].every((d) => {
        const day = list.filter((h) => h.weekday === d).sort((a, b) => a.openMinute - b.openMinute);
        return day.every((h, i) => i === 0 || h.openMinute >= day[i - 1].closeMinute);
      }),
    "OVERLAP"
  );

export const createBookingSchema = z.object({
  serviceId: z.string().cuid(),
  staffId: z.string().cuid().optional(),
  startsAt: z.string().datetime(),
  customerNote: z.string().max(1000).optional(),
  // The page language, for the care emails (src/lib/care).
  locale: z.string().max(8).optional(),
  paymentProvider: z.enum(["CASH", "BANK_TRANSFER", "STRIPE"]),
  addOnIds: z.array(z.string().cuid()).max(20).optional(),
  extraServiceIds: z.array(z.string().cuid()).max(10).optional(),
  // A gift-card purchase code entered at checkout (see GiftCardPurchase) —
  // re-validated server-side in createBookingAndPayment, never trusted here.
  discountCode: z.string().max(40).optional(),
  usePoints: z.boolean().optional(),
  // The offer page the booking was made on (OfferPage) — re-validated in
  // createBookingAndPayment.
  offerPageId: z.string().cuid().optional(),
  // Only required when the request has no signed-in session — see
  // POST /api/bookings, which finds-or-creates the User by email before
  // calling createBookingAndPayment. Presence/length is still enforced here;
  // the "required when guest" branching happens in the route itself since
  // zod can't see the session.
  guestName: z.string().min(2).max(100).optional(),
  guestEmail: z.string().email().optional(),
  guestPhone: z.string().min(6).max(30).optional(),
  guestPassword: z.string().min(8).max(72).optional(),
  emailMarketingOptIn: z.boolean().optional(),
  smsMarketingOptIn: z.boolean().optional(),
});

const buttonTargetSchema = z.enum(["BOOKING", "URL"]);
const layoutSchema = z.enum(["IMAGE_RIGHT", "IMAGE_LEFT", "TEXT_ONLY"]);

export const landingPageSchema = z.object({
  theme: z.enum(SITE_THEME_KEYS as [SiteThemeKey, ...SiteThemeKey[]]).optional(),
  design: z.enum(SITE_DESIGNS).optional(),
  heroLayout: z.enum(["FULL", "IMAGE_RIGHT", "IMAGE_LEFT", "TEXT_ONLY"]).optional(),
  heroEyebrow: z.string().max(120).optional(),
  heroTitle: z.string().max(150).optional(),
  heroText: z.string().max(2000).optional(),
  heroButtonLabel: z.string().max(60).optional(),
  heroButtonTarget: buttonTargetSchema.optional(),
  heroButtonUrl: z.string().url().max(300).optional().or(z.literal("")),

  introEnabled: z.boolean().optional(),
  introLayout: layoutSchema.optional(),
  introTitle: z.string().max(150).optional(),
  introText: z.string().max(2000).optional(),
  introButtonLabel: z.string().max(60).optional(),
  introButtonTarget: buttonTargetSchema.optional(),
  introButtonUrl: z.string().url().max(300).optional().or(z.literal("")),

  highlightsEnabled: z.boolean().optional(),
  highlightsTitle: z.string().max(150).optional(),

  servicesEnabled: z.boolean().optional(),
  servicesTitle: z.string().max(150).optional(),
  teamEnabled: z.boolean().optional(),
  reviewsEnabled: z.boolean().optional(),
  galleryEnabled: z.boolean().optional(),
  galleryTitle: z.string().max(150).optional(),
});

export const landingHighlightSchema = z.object({
  title: z.string().min(1).max(150),
  description: z.string().max(2000).optional(),
  buttonLabel: z.string().max(60).optional(),
  buttonTarget: buttonTargetSchema.optional(),
  buttonUrl: z.string().url().max(300).optional().or(z.literal("")),
});

export const reviewSchema = z.object({
  bookingId: z.string().cuid(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(2000).optional(),
});

export const productSchema = z.object({
  name: z.string().min(2).max(120),
  description: z.string().max(2000).optional(),
  // The salon's own catalog section (ProductGroup); null/absent = ungrouped.
  groupId: z.string().cuid().nullable().optional(),
  priceCents: z.coerce.number().int().min(0),
  // Regular price while on sale; null/absent = not on sale.
  compareAtCents: z.coerce.number().int().min(0).nullable().optional(),
  brand: z.string().max(80).optional(),
  currency: z.enum(SUPPORTED_CURRENCIES).default("VND"),
  videoUrl: z.string().url().max(300).optional().or(z.literal("")),
  featured: z.boolean().optional(),
  soldOut: z.boolean().optional(),
  hidden: z.boolean().optional(),
});

export const productReviewSchema = z.object({
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().max(2000).optional(),
});

export const orderSchema = z.object({
  businessId: z.string().cuid(),
  items: z
    .array(
      z.object({
        productId: z.string().cuid(),
        qty: z.coerce.number().int().min(1).max(99),
      })
    )
    .min(1)
    .max(50),
  paymentMethod: z.enum(["CASH", "BANK_TRANSFER", "CHAT"]),
  customerNote: z.string().max(1000).optional(),
});

export const affiliateSchema = z.object({
  name: z.string().trim().min(1).max(120),
  commissionPercent: z.coerce.number().min(0).max(100),
  email: z.union([z.literal(""), z.string().trim().email().max(191)]).optional(),
  phone: z.string().trim().max(40).optional(),
  note: z.string().trim().max(500).optional(),
  // A memorable code for the link (?aff=LAN10); a random one when empty.
  code: z
    .union([z.literal(""), z.string().trim().toUpperCase().regex(/^[A-Z0-9_-]{3,20}$/)])
    .optional(),
});

export const platformAffiliateSchema = z.object({
  name: z.string().min(1).max(120),
  commissionPercent: z.coerce.number().min(0).max(100),
});
