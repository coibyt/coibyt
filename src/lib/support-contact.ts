/** VaraaAi's own help numbers, shown where salon owners sign up, make a
 * website or read the wiki (components/owner-contact.tsx), never where customers
 * book. Digits with the country code, no "+"
 * (for example "358401234567"). Visitors reading Vietnamese see Zalo and
 * WhatsApp, everyone else WhatsApp. An empty number hides its button; the
 * site's chat is always there next to them. */
export const SUPPORT_ZALO = "358449266946";
export const SUPPORT_WHATSAPP = "358449266946";

export function zaloHref(digits: string) {
  // Zalo links take the local form of a Vietnamese number (0…); others as they are.
  return `https://zalo.me/${digits.startsWith("84") ? `0${digits.slice(2)}` : digits}`;
}

/** Opens WhatsApp, with the first message already written when `text` is given. */
export function whatsappHref(digits: string, text?: string) {
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/** The message written in WhatsApp, with the salon's name when it is known. */
export function whatsappText(locale: string, salon = "") {
  if (locale === "vi") return salon ? `Chào VaraaAi, tôi muốn mở trang đặt lịch cho tiệm ${salon}.` : "Chào VaraaAi, tôi là chủ tiệm và cần hỏi về VaraaAi.";
  if (locale === "fi") return salon ? `Hei VaraaAi, haluaisin varaussivun salongilleni. Salongin nimi: ${salon}.` : "Hei VaraaAi, minulla on salonki ja kysyisin VaraaAista.";
  if (locale === "de") return salon ? `Hallo VaraaAi, ich möchte eine Buchungsseite für meinen Salon ${salon}.` : "Hallo VaraaAi, ich habe einen Salon und eine Frage zu VaraaAi.";
  return salon ? `Hi VaraaAi, I'd like a booking page for my salon ${salon}.` : "Hi VaraaAi, I have a salon and a question about VaraaAi.";
}
