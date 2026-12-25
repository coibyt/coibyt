import { ArrowRight, LocateFixed } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { RestaurantPhoto } from "@/components/restaurants/restaurant-photo";
import { sumsOf } from "@/lib/restaurants/data";
import { cityName, cuisine } from "@/lib/restaurants/names";
import { foodLangIn, type Region } from "@/lib/restaurants/regions";
import { FOOD } from "@/lib/restaurants/strings";
import { scopePath } from "@/lib/restaurants/titles";
import { placePath, regionBase, type Place } from "@/lib/restaurants/types";

const L = {
  vi: { eyebrow: "Nhà hàng châu Á", title: "Hôm nay ăn gì?", body: (where: string) => `Phở, sushi, cà ri hay món Thái: xem thực đơn, giờ mở cửa và đường đi của các quán châu Á ${where}.`, pho: "Phở", thai: "Món Thái", buffet: "Buffet", near: "Gần tôi", cta: (n: string) => `Xem ${n} nhà hàng` },
  en: { eyebrow: "Asian restaurants", title: "What are you eating today?", body: (where: string) => `Pho, sushi, curry or Thai: see dishes, opening hours and directions for Asian restaurants ${where}.`, pho: "Pho", thai: "Thai", buffet: "Buffet", near: "Near me", cta: (n: string) => `See ${n} restaurants` },
  fi: { eyebrow: "Aasialaiset ravintolat", title: "Mitä tänään syötäisiin?", body: (where: string) => `Phoa, sushia, currya vai thairuokaa? Katso ruoat, aukioloajat ja reittiohjeet aasialaisiin ravintoloihin ${where}.`, pho: "Pho", thai: "Thairuoka", buffet: "Buffet", near: "Lähellä minua", cta: (n: string) => `Katso ${n} ravintolaa` },
  pl: { eyebrow: "Restauracje azjatyckie", title: "Co dziś zjesz?", body: (where: string) => `Pho, sushi, curry czy kuchnia tajska? Sprawdź dania, godziny otwarcia i dojazd do restauracji azjatyckich ${where}.`, pho: "Pho", thai: "Kuchnia tajska", buffet: "Bufet", near: "Blisko mnie", cta: (n: string) => `Zobacz restauracje (${n})` },
  fr: { eyebrow: "Restaurants asiatiques", title: "On mange quoi aujourd’hui ?", body: (where: string) => `Pho, sushis, curry ou cuisine thaïlandaise : plats, horaires et itinéraires des restaurants asiatiques ${where}.`, pho: "Pho", thai: "Cuisine thaïlandaise", buffet: "Buffets à volonté", near: "Près de moi", cta: (n: string) => `Voir ${n} restaurants` },
  cs: { eyebrow: "Asijské restaurace", title: "Co si dnes dáte?", body: (where: string) => `Pho, sushi, kari nebo thajská kuchyně? Prohlédněte si jídla, otevírací dobu a trasu do asijských restaurací ${where}.`, pho: "Pho", thai: "Thajská kuchyně", buffet: "All you can eat", near: "Blízko mě", cta: (n: string) => `Zobrazit restaurace (${n})` },
  de: { eyebrow: "Asiatische Restaurants", title: "Was isst du heute?", body: (where: string) => `Pho, Sushi, Curry oder Thai? Hier findest du Gerichte, Öffnungszeiten und den Weg zu asiatischen Restaurants ${where}.`, pho: "Pho", thai: "Thai", buffet: "Buffet", near: "In meiner Nähe", cta: (n: string) => `${n} Restaurants ansehen` },
};
const chip = "inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 text-sm font-semibold text-white transition hover:border-[#e8d3a6] hover:bg-white/10";

/** Home page: the way into the restaurant guide for people who scroll past the tabs in the hero. */
export async function HomeRestaurants({ locale, region }: { locale: string; region: Region }) {
  const lang = foodLangIn(locale, region);
  const base = regionBase(region);
  const s = L[lang];
  const { total, best } = await sumsOf(region);
  const shown = ["vietnam", "japan", "thailand"]
    .map((c): Place | undefined => best[c])
    .filter((p): p is Place => !!p);
  const list = "#danh-sach";

  return (
    <section className="bg-white pb-16 sm:pb-20">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl bg-[#2c2440] p-6 sm:p-10 lg:grid lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#b08a3e]/20 blur-[100px]" />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e8d3a6]">{s.eyebrow}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">{s.title}</h2>
            <p className="mt-3 max-w-xl leading-relaxed text-white/75">{s.body(region.in[lang])}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href={`${base}?near=1${list}`} className={chip}>
                <LocateFixed className="h-4 w-4 text-[#e8d3a6]" aria-hidden /> {s.near}
              </Link>
              <Link href={`${base}?dish=pho${list}`} className={chip}>{s.pho}</Link>
              <Link href={`${base}?dish=sushi${list}`} className={chip}>Sushi</Link>
              <Link href={`${base}/thailand`} className={chip}>{s.thai}</Link>
              <Link href={scopePath({ region, lunch: region.lunch, buffet: !region.lunch })} className={chip}>{region.lunch ? FOOD[lang].lunchTag : s.buffet}</Link>
            </div>
            <Link href={base} className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#e8d3a6] px-7 font-bold text-primary-900 transition hover:bg-[#f1e2c1]">
              {s.cta(total.toLocaleString(lang))} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <ul className="relative mt-8 grid grid-cols-3 gap-2 sm:gap-4 lg:mt-0">
            {shown.map((p) => (
              <li key={p.id} className="min-w-0">
                <Link href={placePath(p)} className="group block">
                  <span className="block aspect-[3/4] overflow-hidden rounded-2xl ring-1 ring-[#e8d3a6]/30">
                    <RestaurantPhoto src={p.photos?.[0]} alt={FOOD[lang].photoAlt(p.name, 1)} name={p.name} country={p.countries[0]} />
                  </span>
                  <span className="mt-2.5 block truncate text-sm font-bold text-white group-hover:text-[#e8d3a6]">{p.name}</span>
                  <span className="block truncate text-xs text-white/70 first-letter:uppercase">{cuisine(p.countries, lang)} · {cityName(p.city, region, lang)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
