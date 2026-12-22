/** The visitor's answer to one salon's ads, in localStorage: "yes" or "no". */
export const salonAdsKey = (id: string) => `varaaai_salon_ads_${id}`;

/** Where the hidden frame with the salon's tags comes from. Another origin than the page on
 * purpose: Google's tag reads the address of the page around it when the browser lets it, and
 * that address can hold a card's token or a friend's link. www is the same site, so cookies work. */
export const salonTagsOrigin = () => (location.hostname === "localhost" ? `http://127.0.0.1:${location.port}` : "https://www.varaaai.com");
