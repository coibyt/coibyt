import { ArrowRight, ShoppingBasket, Tag } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { loadFleas } from "@/lib/flea/data";
import { FLEA_BASE } from "@/lib/flea/types";
import { loadStores } from "@/lib/groceries/data";
import { SHOP_BASE } from "@/lib/groceries/types";

const L = {
  vi: {
    label: "Mua sắm ở Phần Lan",
    shops: { title: "Siêu thị châu Á", body: "Rau thơm, gia vị, bún phở: xem cửa hàng gần bạn và giờ mở cửa.", cta: (n: string) => `Xem ${n} cửa hàng` },
    flea: { title: "Chợ đồ cũ, đồ giảm giá", body: "Quần áo, bàn ghế, đồ bếp giá rẻ. Có nơi giảm giá cho sinh viên.", cta: (n: string) => `Xem ${n} nơi` },
  },
  en: {
    label: "Shopping in Finland",
    shops: { title: "Asian grocery stores", body: "Herbs, spices and noodles: find a store near you and its opening hours.", cta: (n: string) => `See ${n} stores` },
    flea: { title: "Second-hand and discount shops", body: "Cheap clothes, furniture and kitchenware. Some places have student discounts.", cta: (n: string) => `See ${n} places` },
  },
  fi: {
    label: "Ostoksille Suomessa",
    shops: { title: "Aasialaiset ruokakaupat", body: "Yrttejä, mausteita ja nuudeleita: katso lähin kauppa ja aukioloajat.", cta: (n: string) => `Katso ${n} kauppaa` },
    flea: { title: "Kirpputorit ja outletit", body: "Vaatteita, huonekaluja ja astioita edullisesti. Osa antaa opiskelija-alennuksen.", cta: (n: string) => `Katso ${n} paikkaa` },
  },
};

/** Home page, visitors in Finland: the grocery and second-hand guides, two small cards under the restaurants (owner, 2026-12-24). */
export async function HomeShopping({ locale }: { locale: string }) {
  const lang = locale === "vi" || locale === "fi" ? locale : "en";
  const s = L[lang];
  const [stores, fleas] = await Promise.all([loadStores(), loadFleas()]);
  const cards = [
    { ...s.shops, href: SHOP_BASE, n: stores.length, Icon: ShoppingBasket },
    { ...s.flea, href: FLEA_BASE, n: fleas.length, Icon: Tag },
  ];
  return (
    <section aria-label={s.label} className="-mt-10 bg-white pb-16 sm:-mt-14 sm:pb-20">
      <ul className="container relative grid gap-3 sm:grid-cols-2 sm:gap-4">
        {cards.map(({ title, body, cta, href, n, Icon }) => (
          <li key={href} className="grid">
            <Link href={href} className="group flex items-start gap-4 rounded-3xl border border-[#efe6d6] bg-[#fdfaf3] p-5 transition hover:border-[#b08a3e] sm:p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary-800 text-[#e8d3a6]">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-extrabold leading-snug tracking-tight text-ink-900">{title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-700">{body}</span>
                <span className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-bold text-primary-800">
                  {cta(n.toLocaleString(lang))} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
