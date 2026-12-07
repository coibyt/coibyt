/** VaraaAi's own help numbers, shown on the salon-owner page (/business) as
 * "Not good with computers? Message us". Digits with the country code, no "+"
 * (for example "358401234567"). Vietnamese visitors see Zalo and WhatsApp,
 * everyone else WhatsApp. An empty number hides its button; with none, the
 * help line opens the site's chat instead. */
export const SUPPORT_ZALO = "";
export const SUPPORT_WHATSAPP = "";

export function zaloHref(digits: string) {
  // Zalo links take the local form of a Vietnamese number (0…); others as they are.
  return `https://zalo.me/${digits.startsWith("84") ? `0${digits.slice(2)}` : digits}`;
}

export function whatsappHref(digits: string) {
  return `https://wa.me/${digits}`;
}
