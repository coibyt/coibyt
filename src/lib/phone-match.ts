// Finds a customer by a phone number that is only partly right: different
// spacing, with or without the country code, or a few wrong or missing digits.

const COUNTRY_CODE = /^(358|372|371|370|380|84|49|46|47|45|48|44|33|34|39|31|32|41|43|66)/;

/** "+358 40 123 4567", "040 1234567" and "0401234567" all become "401234567". */
export function nationalDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  const international = /^\s*(\+|00)/.test(phone) || digits.length >= 11;
  const rest = digits.replace(/^00/, "");
  return (international ? rest.replace(COUNTRY_CODE, "") : rest).replace(/^0+/, "");
}

/** Mostly digits: a phone number, perhaps with a slip like "40 8424848k". */
export function looksLikePhone(q: string): boolean {
  return nationalDigits(q).length >= 3 && q.replace(/[\s\d+()./-]/g, "").length <= 2;
}

/** 1 when the typed digits are in the number, 0.7 or more when at least about
 * 70 % of them match its start, else 0. Short input has to match exactly. */
export function phoneSimilarity(typed: string, phone: string): number {
  const a = nationalDigits(typed);
  const b = nationalDigits(phone);
  if (!a || !b) return 0;
  if (b.includes(a)) return 1;
  if (a.length < 6) return 0;
  // Fewest changes that turn the typed digits into the start of the number.
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  const score = 1 - Math.min(...row) / a.length;
  return score >= 0.7 ? score : 0;
}
