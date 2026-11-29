// Messages the embedded booking pages send to the salon's own website (the page
// that holds the <iframe>), so that site can count bookings in its own
// analytics. No personal data is sent: only that a booking was made, its price
// and its currency. The host page decides what to do with it, for example:
//
//   window.addEventListener("message", (e) => {
//     if (e.origin !== "https://varaaai.com" || e.data?.source !== "varaaai") return;
//     if (e.data.event === "booking_created") { /* count it */ }
//   });

export type EmbedBookingMessage = {
  source: "varaaai";
  event: "booking_created";
  /** Price in the currency's main unit (e.g. 38 for 38.00 EUR). */
  value: number;
  valueCents: number;
  currency: string;
};

/** Tells the host page a booking was just made. Does nothing outside an iframe. */
export function notifyHostPageOfBooking(valueCents: number, currency: string) {
  try {
    if (typeof window === "undefined" || window.parent === window) return;
    const message: EmbedBookingMessage = {
      source: "varaaai",
      event: "booking_created",
      value: Math.round(valueCents) / 100,
      valueCents: Math.round(valueCents),
      currency,
    };
    window.parent.postMessage(message, "*");
  } catch {
    // The host page not listening must never affect the booking.
  }
}
