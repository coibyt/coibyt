# VaraaAi Life (life.varaaai.com)

Booking for the business types the beauty flow does not fit: restaurants,
courts and meeting rooms, pet hotels, group classes and at-home services.
The owner chose the full plan on 2026-12-08.

## Ground rules

- **Beauty booking must not change.** Many customers book every day. Life code
  lives apart (`src/app/life/`, `src/lib/life/`, `src/components/life/`).
  The beauty availability path (service + staff + time) is never edited for
  life features; new logic runs only for services that opt in.
- **Same app, separate code.** life.varaaai.com is served by the same Next.js
  app. `src/middleware.ts` rewrites that host to `/life/...`. Login, accounts,
  VaraPoints, the dashboard and the booking flow stay on varaaai.com.
  We chose this because hosting was at 76% resources and a second app would
  risk slowing the beauty site. If life grows, it can move to its own app or
  domain.
- **Database: additive only.** Only new tables and nullable or defaulted
  columns. Write the SQL in `prisma/migrations/`, as in CLAUDE.md.
- **Ship small and verify each step.** Before any change that touches booking,
  compare free slots of real beauty salons before and after. They must be
  identical. Try new features on demo businesses first.
- estate.varaaai.com (real estate) is reserved for later.

## Phases

1. **Site shell.** Host routing, life homepage, sector pages, guides for owners
   and customers (vi/en/fi), and a map with only life businesses pinned.
2. **Booking data.**
   - `Business.vertical` (default `BEAUTY`).
   - Resources (table, court, room, kennel) with capacity.
   - Per-service capacity per slot.
   - `Booking.partySize`, `Booking.customerAddress`, and an end date for
     multi-day stays.
3. **Booking flows**, each on its own path, off unless the business opts in:
   - Group classes: seats per slot, "3 places left", waitlist.
   - Courts and rooms: pick a resource.
   - Restaurants: party size and seats per slot; table map later.
   - Pet hotel: check-in and check-out, price per night, kennels.
   - At-home services: address field, service area, travel time.
4. **Dashboard** for life businesses: calendars per resource, class rosters,
   occupancy.
5. **Templates and demos** per sector, and the template library on life.

## Progress

- 2026-12-08: phase 1 live: host routing (life.varaaai.com is a parked domain
  of the varaaai.com app), homepage, five sector pages, customer and business
  guides, robots.txt and sitemap.xml. The Life map waits for the first Life
  businesses (it needs `Business.vertical`).
- 2026-12-09: phase 2 data applied to production
  (`20261209100000_life_booking_data`): `Business.vertical` (default BEAUTY),
  `Service.bookingMode` (default STAFF), `capacity`, `maxPartySize`,
  `atCustomerAddress`, `Booking.partySize`, `resourceId`, `customerAddress`,
  and the `Resource` / `ResourceService` tables. All existing rows kept their
  defaults (55 businesses BEAUTY, 634 services STAFF). No code reads them yet.
- 2026-12-09: phase 3, group classes. `ClassSchedule` table
  (`20261209120000_class_schedule`, applied). A service in CLASS mode runs on
  its weekly times with `Service.capacity` places; customers book places on
  `/b/<slug>/book/<serviceId>` (also the salon website and embed pages), which
  switch to `ClassBooking` only for CLASS services. Booking:
  `src/lib/life/classes.ts` + `/api/life/classes/*` (locks the service row,
  so the last place can't be sold twice; tested on a demo, then removed).
  Owners: Settings → Group classes (`/business/dashboard/classes`). Pay at the
  class. Not yet: class passes, online payment.
- 2026-12-09: class waitlist. `ClassWaitlist` table
  (`20261209150000_class_waitlist`, applied). A full session offers "Join the
  waitlist"; `/api/cron/reminders` runs `notifyClassWaitlists`, emailing each
  waiting customer once when their places fit (first to book wins). Booking
  the session or the email's leave link ends the wait. Owners see the
  waitlist under each session. Menu: Services & Sales → Group classes.
- 2026-12-09: restaurants. A service in PARTY mode is a table: guests pick
  party size, day and a time (every 30 min in opening hours, last seating an
  hour or the table time before closing). `capacity` = guests seated at once,
  `durationMin` = table time, `maxPartySize` = largest party confirmed online;
  bigger parties are PENDING_APPROVAL requests. `src/lib/life/party.ts` +
  `/api/life/party/*` (service row lock). Owners: Services & Sales → Table
  bookings (`/business/dashboard/tables`): settings, the day's reservations,
  confirm or decline requests. Not yet: table map, table combining.
- 2026-12-10: courts and rooms. A service in RESOURCE mode is booked on one
  Resource (court/room) linked by ResourceService. `durationMin` = one slot;
  customers book 1-4 slots in a row, priced per slot, start every 30 min in
  opening hours, pick a court or "any free one". One booking per resource at
  a time (Resource row lock). `src/lib/life/resources.ts` +
  `/api/life/resource/*`. Owners: Services & Sales -> Courts & rooms
  (`/business/dashboard/courts`): add/rename/hide courts, link services, the
  day's schedule per court. Not yet: per-court prices, recurring bookings.
- 2026-12-10: pet hotel. A service in STAY mode is an overnight stay:
  `capacity` = pets per night, price = per pet per night. Clients pick 1-3
  pets, drop-off and pick-up days (next 60 days, up to 30 nights); a stay
  runs 12:00 to 12:00 salon time, `partySize` = pets, every night checked
  against capacity under a service row lock. `src/lib/life/stays.ts` +
  `/api/life/stay/*`. Owners: Services & Sales -> Pet hotel
  (`/business/dashboard/stays`): settings, arriving / staying / going home.
- 2026-12-10: at-home services. A normal staff service with
  `atCustomerAddress` = done at the client's place. AtHomeBooking asks the
  address, then the usual staff times (public availability API); booking
  via `/api/life/athome/book`, which reads getAvailableSlots and calls
  createBookingAndPayment unchanged, then stores Booking.customerAddress
  (also at the top of the note so existing views show it). Owners:
  Services & Sales -> At-home services: toggle per service, next 14 days of
  visits with addresses and directions.
- 2026-12-10: Life demos and templates. Demo businesses per sector, with
  `vertical` set: Olive & Ember Bistro (DINING, Helsinki / Hà Nội, PARTY
  tables), Smash Point Courts (COURTS, Espoo / Sài Gòn, 6 courts + party
  room), Happy Paws (PET_HOTEL, added a STAY service), Clay & Wick
  (CLASSES, 2 class services with weekly sessions), Sparkle Home Cleaning
  (AT_HOME, every service at the client's address). Template library has
  shelves dining / sports / home; copying a Life template now keeps
  bookingMode, capacity, max party, at-home, resources and class times, and
  gives a BEAUTY salon the template's vertical.
- 2026-12-10: Life directory. life.varaaai.com home shows "Places on
  VaraaAi Life" and each sector page lists its bookable businesses
  (`src/lib/life/places.ts`), visitor's country first, samples marked; the
  sector badge now says "Book online now".
- 2026-12-10: dashboard menu by sector. The Life pages (tables, courts,
  pet hotel, at-home, classes) show only for the business's own sector,
  the extras it turned on in Settings > Booking > "Extra features"
  (`Business.lifeFeatures`, comma list) and any it already uses. A beauty
  salon sees none of them by default. `src/lib/life/features.ts`.
