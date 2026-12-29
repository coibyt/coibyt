/** Tickets a new card starts with (owner, 2026-12-29): the welcome email tells
 * the customer the first ticket is already theirs, and every visit adds one
 * more. It is a gift, not a visit, so it has no LoyaltyScan row and doesn't
 * count in totalScans. A programme of a single ticket starts empty, or the
 * card would be full before the first visit. */
export function welcomeTickets(pointsRequired: number) {
  return pointsRequired > 1 ? 1 : 0;
}
