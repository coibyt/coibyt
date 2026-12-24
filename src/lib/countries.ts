/** ISO 3166-1 alpha-2 country code, English name, and the single IANA
 * timezone used as that country's default when a salon owner picks it at
 * signup. Countries spanning multiple zones (US, Russia, Australia, etc.)
 * default to their capital/most populous zone — the owner can still fine-
 * tune the exact timezone value directly in the database if ever needed,
 * but there is no separate raw-timezone picker in the UI by design: one
 * country choice is simpler for salon owners than an IANA zone list. */
export interface CountryOption {
  code: string;
  name: string;
  timezone: string;
}

export const COUNTRIES: CountryOption[] = [
  { code: "AF", name: "Afghanistan", timezone: "Asia/Kabul" },
  { code: "AL", name: "Albania", timezone: "Europe/Tirane" },
  { code: "DZ", name: "Algeria", timezone: "Africa/Algiers" },
  { code: "AD", name: "Andorra", timezone: "Europe/Andorra" },
  { code: "AO", name: "Angola", timezone: "Africa/Luanda" },
  { code: "AR", name: "Argentina", timezone: "America/Argentina/Buenos_Aires" },
  { code: "AM", name: "Armenia", timezone: "Asia/Yerevan" },
  { code: "AU", name: "Australia", timezone: "Australia/Sydney" },
  { code: "AT", name: "Austria", timezone: "Europe/Vienna" },
  { code: "AZ", name: "Azerbaijan", timezone: "Asia/Baku" },
  { code: "BH", name: "Bahrain", timezone: "Asia/Bahrain" },
  { code: "BD", name: "Bangladesh", timezone: "Asia/Dhaka" },
  { code: "BY", name: "Belarus", timezone: "Europe/Minsk" },
  { code: "BE", name: "Belgium", timezone: "Europe/Brussels" },
  { code: "BZ", name: "Belize", timezone: "America/Belize" },
  { code: "BJ", name: "Benin", timezone: "Africa/Porto-Novo" },
  { code: "BT", name: "Bhutan", timezone: "Asia/Thimphu" },
  { code: "BO", name: "Bolivia", timezone: "America/La_Paz" },
  { code: "BA", name: "Bosnia and Herzegovina", timezone: "Europe/Sarajevo" },
  { code: "BW", name: "Botswana", timezone: "Africa/Gaborone" },
  { code: "BR", name: "Brazil", timezone: "America/Sao_Paulo" },
  { code: "BN", name: "Brunei", timezone: "Asia/Brunei" },
  { code: "BG", name: "Bulgaria", timezone: "Europe/Sofia" },
  { code: "BF", name: "Burkina Faso", timezone: "Africa/Ouagadougou" },
  { code: "BI", name: "Burundi", timezone: "Africa/Bujumbura" },
  { code: "KH", name: "Cambodia", timezone: "Asia/Phnom_Penh" },
  { code: "CM", name: "Cameroon", timezone: "Africa/Douala" },
  { code: "CA", name: "Canada", timezone: "America/Toronto" },
  { code: "CV", name: "Cape Verde", timezone: "Atlantic/Cape_Verde" },
  { code: "CF", name: "Central African Republic", timezone: "Africa/Bangui" },
  { code: "TD", name: "Chad", timezone: "Africa/Ndjamena" },
  { code: "CL", name: "Chile", timezone: "America/Santiago" },
  { code: "CN", name: "China", timezone: "Asia/Shanghai" },
  { code: "CO", name: "Colombia", timezone: "America/Bogota" },
  { code: "KM", name: "Comoros", timezone: "Indian/Comoro" },
  { code: "CG", name: "Congo", timezone: "Africa/Brazzaville" },
  { code: "CD", name: "Congo (DRC)", timezone: "Africa/Kinshasa" },
  { code: "CR", name: "Costa Rica", timezone: "America/Costa_Rica" },
  { code: "HR", name: "Croatia", timezone: "Europe/Zagreb" },
  { code: "CU", name: "Cuba", timezone: "America/Havana" },
  { code: "CY", name: "Cyprus", timezone: "Asia/Nicosia" },
  { code: "CZ", name: "Czech Republic", timezone: "Europe/Prague" },
  { code: "DK", name: "Denmark", timezone: "Europe/Copenhagen" },
  { code: "DJ", name: "Djibouti", timezone: "Africa/Djibouti" },
  { code: "DO", name: "Dominican Republic", timezone: "America/Santo_Domingo" },
  { code: "EC", name: "Ecuador", timezone: "America/Guayaquil" },
  { code: "EG", name: "Egypt", timezone: "Africa/Cairo" },
  { code: "SV", name: "El Salvador", timezone: "America/El_Salvador" },
  { code: "EE", name: "Estonia", timezone: "Europe/Tallinn" },
  { code: "ET", name: "Ethiopia", timezone: "Africa/Addis_Ababa" },
  { code: "FJ", name: "Fiji", timezone: "Pacific/Fiji" },
  { code: "FI", name: "Finland", timezone: "Europe/Helsinki" },
  { code: "FR", name: "France", timezone: "Europe/Paris" },
  { code: "GA", name: "Gabon", timezone: "Africa/Libreville" },
  { code: "GM", name: "Gambia", timezone: "Africa/Banjul" },
  { code: "GE", name: "Georgia", timezone: "Asia/Tbilisi" },
  { code: "DE", name: "Germany", timezone: "Europe/Berlin" },
  { code: "GH", name: "Ghana", timezone: "Africa/Accra" },
  { code: "GR", name: "Greece", timezone: "Europe/Athens" },
  { code: "GT", name: "Guatemala", timezone: "America/Guatemala" },
  { code: "GN", name: "Guinea", timezone: "Africa/Conakry" },
  { code: "GY", name: "Guyana", timezone: "America/Guyana" },
  { code: "HT", name: "Haiti", timezone: "America/Port-au-Prince" },
  { code: "HN", name: "Honduras", timezone: "America/Tegucigalpa" },
  { code: "HK", name: "Hong Kong", timezone: "Asia/Hong_Kong" },
  { code: "HU", name: "Hungary", timezone: "Europe/Budapest" },
  { code: "IS", name: "Iceland", timezone: "Atlantic/Reykjavik" },
  { code: "IN", name: "India", timezone: "Asia/Kolkata" },
  { code: "ID", name: "Indonesia", timezone: "Asia/Jakarta" },
  { code: "IR", name: "Iran", timezone: "Asia/Tehran" },
  { code: "IQ", name: "Iraq", timezone: "Asia/Baghdad" },
  { code: "IE", name: "Ireland", timezone: "Europe/Dublin" },
  { code: "IL", name: "Israel", timezone: "Asia/Jerusalem" },
  { code: "IT", name: "Italy", timezone: "Europe/Rome" },
  { code: "CI", name: "Ivory Coast", timezone: "Africa/Abidjan" },
  { code: "JM", name: "Jamaica", timezone: "America/Jamaica" },
  { code: "JP", name: "Japan", timezone: "Asia/Tokyo" },
  { code: "JO", name: "Jordan", timezone: "Asia/Amman" },
  { code: "KZ", name: "Kazakhstan", timezone: "Asia/Almaty" },
  { code: "KE", name: "Kenya", timezone: "Africa/Nairobi" },
  { code: "KW", name: "Kuwait", timezone: "Asia/Kuwait" },
  { code: "KG", name: "Kyrgyzstan", timezone: "Asia/Bishkek" },
  { code: "LA", name: "Laos", timezone: "Asia/Vientiane" },
  { code: "LV", name: "Latvia", timezone: "Europe/Riga" },
  { code: "LB", name: "Lebanon", timezone: "Asia/Beirut" },
  { code: "LS", name: "Lesotho", timezone: "Africa/Maseru" },
  { code: "LR", name: "Liberia", timezone: "Africa/Monrovia" },
  { code: "LY", name: "Libya", timezone: "Africa/Tripoli" },
  { code: "LI", name: "Liechtenstein", timezone: "Europe/Vaduz" },
  { code: "LT", name: "Lithuania", timezone: "Europe/Vilnius" },
  { code: "LU", name: "Luxembourg", timezone: "Europe/Luxembourg" },
  { code: "MO", name: "Macau", timezone: "Asia/Macau" },
  { code: "MK", name: "North Macedonia", timezone: "Europe/Skopje" },
  { code: "MG", name: "Madagascar", timezone: "Indian/Antananarivo" },
  { code: "MW", name: "Malawi", timezone: "Africa/Blantyre" },
  { code: "MY", name: "Malaysia", timezone: "Asia/Kuala_Lumpur" },
  { code: "MV", name: "Maldives", timezone: "Indian/Maldives" },
  { code: "ML", name: "Mali", timezone: "Africa/Bamako" },
  { code: "MT", name: "Malta", timezone: "Europe/Malta" },
  { code: "MR", name: "Mauritania", timezone: "Africa/Nouakchott" },
  { code: "MU", name: "Mauritius", timezone: "Indian/Mauritius" },
  { code: "MX", name: "Mexico", timezone: "America/Mexico_City" },
  { code: "MD", name: "Moldova", timezone: "Europe/Chisinau" },
  { code: "MC", name: "Monaco", timezone: "Europe/Monaco" },
  { code: "MN", name: "Mongolia", timezone: "Asia/Ulaanbaatar" },
  { code: "ME", name: "Montenegro", timezone: "Europe/Podgorica" },
  { code: "MA", name: "Morocco", timezone: "Africa/Casablanca" },
  { code: "MZ", name: "Mozambique", timezone: "Africa/Maputo" },
  { code: "MM", name: "Myanmar", timezone: "Asia/Yangon" },
  { code: "NA", name: "Namibia", timezone: "Africa/Windhoek" },
  { code: "NP", name: "Nepal", timezone: "Asia/Kathmandu" },
  { code: "NL", name: "Netherlands", timezone: "Europe/Amsterdam" },
  { code: "NZ", name: "New Zealand", timezone: "Pacific/Auckland" },
  { code: "NI", name: "Nicaragua", timezone: "America/Managua" },
  { code: "NE", name: "Niger", timezone: "Africa/Niamey" },
  { code: "NG", name: "Nigeria", timezone: "Africa/Lagos" },
  { code: "NO", name: "Norway", timezone: "Europe/Oslo" },
  { code: "OM", name: "Oman", timezone: "Asia/Muscat" },
  { code: "PK", name: "Pakistan", timezone: "Asia/Karachi" },
  { code: "PA", name: "Panama", timezone: "America/Panama" },
  { code: "PG", name: "Papua New Guinea", timezone: "Pacific/Port_Moresby" },
  { code: "PY", name: "Paraguay", timezone: "America/Asuncion" },
  { code: "PE", name: "Peru", timezone: "America/Lima" },
  { code: "PH", name: "Philippines", timezone: "Asia/Manila" },
  { code: "PL", name: "Poland", timezone: "Europe/Warsaw" },
  { code: "PT", name: "Portugal", timezone: "Europe/Lisbon" },
  { code: "QA", name: "Qatar", timezone: "Asia/Qatar" },
  { code: "RO", name: "Romania", timezone: "Europe/Bucharest" },
  { code: "RU", name: "Russia", timezone: "Europe/Moscow" },
  { code: "RW", name: "Rwanda", timezone: "Africa/Kigali" },
  { code: "SA", name: "Saudi Arabia", timezone: "Asia/Riyadh" },
  { code: "SN", name: "Senegal", timezone: "Africa/Dakar" },
  { code: "RS", name: "Serbia", timezone: "Europe/Belgrade" },
  { code: "SC", name: "Seychelles", timezone: "Indian/Mahe" },
  { code: "SL", name: "Sierra Leone", timezone: "Africa/Freetown" },
  { code: "SG", name: "Singapore", timezone: "Asia/Singapore" },
  { code: "SK", name: "Slovakia", timezone: "Europe/Bratislava" },
  { code: "SI", name: "Slovenia", timezone: "Europe/Ljubljana" },
  { code: "SO", name: "Somalia", timezone: "Africa/Mogadishu" },
  { code: "ZA", name: "South Africa", timezone: "Africa/Johannesburg" },
  { code: "KR", name: "South Korea", timezone: "Asia/Seoul" },
  { code: "SS", name: "South Sudan", timezone: "Africa/Juba" },
  { code: "ES", name: "Spain", timezone: "Europe/Madrid" },
  { code: "LK", name: "Sri Lanka", timezone: "Asia/Colombo" },
  { code: "SD", name: "Sudan", timezone: "Africa/Khartoum" },
  { code: "SR", name: "Suriname", timezone: "America/Paramaribo" },
  { code: "SE", name: "Sweden", timezone: "Europe/Stockholm" },
  { code: "CH", name: "Switzerland", timezone: "Europe/Zurich" },
  { code: "SY", name: "Syria", timezone: "Asia/Damascus" },
  { code: "TW", name: "Taiwan", timezone: "Asia/Taipei" },
  { code: "TJ", name: "Tajikistan", timezone: "Asia/Dushanbe" },
  { code: "TZ", name: "Tanzania", timezone: "Africa/Dar_es_Salaam" },
  { code: "TH", name: "Thailand", timezone: "Asia/Bangkok" },
  { code: "TG", name: "Togo", timezone: "Africa/Lome" },
  { code: "TT", name: "Trinidad and Tobago", timezone: "America/Port_of_Spain" },
  { code: "TN", name: "Tunisia", timezone: "Africa/Tunis" },
  { code: "TR", name: "Turkey", timezone: "Europe/Istanbul" },
  { code: "TM", name: "Turkmenistan", timezone: "Asia/Ashgabat" },
  { code: "UG", name: "Uganda", timezone: "Africa/Kampala" },
  { code: "UA", name: "Ukraine", timezone: "Europe/Kyiv" },
  { code: "AE", name: "United Arab Emirates", timezone: "Asia/Dubai" },
  { code: "GB", name: "United Kingdom", timezone: "Europe/London" },
  { code: "US", name: "United States", timezone: "America/New_York" },
  { code: "UY", name: "Uruguay", timezone: "America/Montevideo" },
  { code: "UZ", name: "Uzbekistan", timezone: "Asia/Tashkent" },
  { code: "VE", name: "Venezuela", timezone: "America/Caracas" },
  { code: "VN", name: "Vietnam", timezone: "Asia/Ho_Chi_Minh" },
  { code: "YE", name: "Yemen", timezone: "Asia/Aden" },
  { code: "ZM", name: "Zambia", timezone: "Africa/Lusaka" },
  { code: "ZW", name: "Zimbabwe", timezone: "Africa/Harare" },
].sort((a, b) => a.name.localeCompare(b.name));

export function timezoneForCountry(code: string): string | undefined {
  return COUNTRIES.find((c) => c.code === code)?.timezone;
}

// Australia has five times on a summer day, so a salon's town decides there. The
// biggest towns by name, any other by the state when the owner wrote it ("Broome WA").
const AU_ZONES: [string, RegExp][] = [
  ["Australia/Perth", /\b(perth|fremantle|joondalup|rockingham|mandurah|bunbury|busselton|geraldton|albany|kalgoorlie|broome|karratha|wa|western australia)\b/i],
  ["Australia/Adelaide", /\b(adelaide|glenelg|mount gambier|whyalla|port augusta|port lincoln|murray bridge|sa|south australia)\b/i],
  ["Australia/Darwin", /\b(darwin|palmerston|alice springs|katherine|nt|northern territory)\b/i],
  ["Australia/Brisbane", /\b(brisbane|gold coast|surfers paradise|southport|sunshine coast|noosa|maroochydore|caloundra|logan|ipswich|redcliffe|caboolture|toowoomba|cairns|townsville|mackay|rockhampton|bundaberg|hervey bay|gladstone|qld|queensland)\b/i],
  ["Australia/Hobart", /\b(hobart|launceston|devonport|burnie|tas|tasmania)\b/i],
];
/** The time zone of a new salon: its country's, and in Australia its town's. */
export function timezoneForSalon(country: string, city: string | null | undefined): string | undefined {
  const au = country === "AU" && city ? AU_ZONES.find(([, towns]) => towns.test(city)) : undefined;
  return au?.[0] ?? timezoneForCountry(country);
}

// The one VaraaAi-supported language (see src/i18n/routing.ts) each country
// is mapped to for customer-facing transactional emails — e.g. a salon that
// picked Finland has its customers emailed in Finnish, regardless of each
// customer's own account language. Any country not listed here falls back
// to English.
const COUNTRY_LOCALES: Record<string, string> = {
  VN: "vi",
  FI: "fi",
  PL: "pl",
  DE: "de",
  AT: "de",
  CH: "de",
  KH: "km",
  TH: "th",
};

// The currency a new salon starts with, by country, so an owner in Ireland or
// the UK does not find prices in đồng on day one. Only currencies a salon can
// price in (SUPPORTED_CURRENCIES in src/lib/money.ts); a country not listed
// keeps the database default and the owner picks in Settings.
const EURO_COUNTRIES = [
  "AT", "BE", "BG", "HR", "CY", "EE", "FI", "FR", "DE", "GR", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PT", "SK", "SI", "ES",
  "AD", "MC", "ME", "SM", "XK",
];
const COUNTRY_CURRENCIES: Record<string, string> = {
  VN: "VND",
  US: "USD",
  GB: "GBP",
  AU: "AUD",
  CA: "CAD",
  NZ: "NZD",
  ...Object.fromEntries(EURO_COUNTRIES.map((c) => [c, "EUR"])),
};

export function currencyForCountry(code: string | null | undefined): string | undefined {
  return code ? COUNTRY_CURRENCIES[code] : undefined;
}

export function localeForCountry(code: string | null | undefined): string {
  return (code && COUNTRY_LOCALES[code]) || "en";
}
