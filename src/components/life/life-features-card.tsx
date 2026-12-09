"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutGrid } from "lucide-react";
import type { LifeFeature } from "@/lib/life/features";

const S = {
  vi: {
    title: "Chức năng thêm",
    text: "Menu quản trị chỉ hiện chức năng hợp với ngành của bạn cho gọn. Cần thêm cách đặt lịch khác? Bật ở đây.",
    own: "Theo ngành của bạn",
    inUse: "Đang dùng",
    saved: "Đã lưu",
    error: "Không lưu được. Vui lòng thử lại.",
    f: {
      TABLES: ["Đặt bàn", "Khách đặt bàn theo số người (nhà hàng, quán cà phê)."],
      COURTS: ["Sân & phòng", "Khách thuê sân, phòng theo giờ."],
      STAYS: ["Khách sạn thú cưng", "Gửi thú cưng qua đêm, tính theo đêm."],
      CLASSES: ["Lớp nhóm", "Lớp có lịch cố định, nhiều người cùng học."],
      AT_HOME: ["Dịch vụ tại nhà", "Nhân viên đến tận nhà khách, khách nhập địa chỉ."],
    },
  },
  en: {
    title: "Extra features",
    text: "Your dashboard menu only shows what fits your kind of business, to keep it simple. Need another way of booking? Turn it on here.",
    own: "Comes with your business type",
    inUse: "In use",
    saved: "Saved",
    error: "Could not save. Please try again.",
    f: {
      TABLES: ["Table bookings", "Clients book a table for their party (restaurants, cafés)."],
      COURTS: ["Courts & rooms", "Clients rent a court or room by the hour."],
      STAYS: ["Pet hotel", "Overnight pet stays, priced per night."],
      CLASSES: ["Group classes", "Classes on a fixed schedule, many people at once."],
      AT_HOME: ["At-home services", "Your team goes to the client, who enters an address."],
    },
  },
  fi: {
    title: "Lisätoiminnot",
    text: "Hallintapaneelin valikko näyttää vain alallesi sopivat toiminnot. Tarvitsetko toisenlaisen varaustavan? Ota se käyttöön tästä.",
    own: "Kuuluu alallesi",
    inUse: "Käytössä",
    saved: "Tallennettu",
    error: "Tallennus ei onnistunut. Yritä uudelleen.",
    f: {
      TABLES: ["Pöytävaraukset", "Asiakas varaa pöydän seurueelleen (ravintolat, kahvilat)."],
      COURTS: ["Kentät & tilat", "Asiakas vuokraa kentän tai tilan tunneittain."],
      STAYS: ["Lemmikkihoitola", "Lemmikin yöpyminen, hinta per yö."],
      CLASSES: ["Ryhmätunnit", "Tunnit kiinteällä aikataululla, monta osallistujaa."],
      AT_HOME: ["Kotikäynnit", "Tiimisi menee asiakkaan luo, asiakas antaa osoitteen."],
    },
  },
};

export function LifeFeaturesCard({
  locale,
  all,
  chosen,
  sector,
  inUse,
}: {
  locale: string;
  all: readonly LifeFeature[];
  chosen: LifeFeature[];
  sector: LifeFeature | null;
  inUse: LifeFeature[];
}) {
  const t = locale === "vi" ? S.vi : locale === "fi" ? S.fi : S.en;
  const router = useRouter();
  const [on, setOn] = useState<Set<LifeFeature>>(new Set(chosen));
  const [msg, setMsg] = useState<string | null>(null);

  async function toggle(f: LifeFeature) {
    const next = new Set(on);
    if (next.has(f)) next.delete(f);
    else next.add(f);
    setOn(next);
    setMsg(null);
    const res = await fetch("/api/business/life-features", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ features: [...next] }),
    });
    if (res.ok) {
      setMsg(t.saved);
      router.refresh();
    } else {
      setOn(on);
      setMsg(t.error);
    }
  }

  return (
    <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-sm">
      <h3 className="flex items-center gap-2 text-lg font-bold">
        <LayoutGrid className="h-5 w-5 text-primary-600" />
        {t.title}
      </h3>
      <p className="mt-1 text-sm text-ink-400">{t.text}</p>
      <div className="mt-4 divide-y divide-ink-100">
        {all.map((f) => {
          const locked = f === sector || inUse.includes(f);
          const checked = locked || on.has(f);
          return (
            <label key={f} className={`flex items-start gap-3 py-3 ${locked ? "" : "cursor-pointer"}`}>
              <input type="checkbox" className="mt-1 h-5 w-5 accent-primary-700" checked={checked} disabled={locked} onChange={() => toggle(f)} />
              <span className="min-w-0 flex-1">
                <span className="font-semibold">{t.f[f][0]}</span>
                {locked && (
                  <span className="ml-2 rounded-full bg-[#f6efe1] px-2 py-0.5 text-[11px] font-semibold text-[#8a6a2c]">{f === sector ? t.own : t.inUse}</span>
                )}
                <span className="block text-sm text-ink-400">{t.f[f][1]}</span>
              </span>
            </label>
          );
        })}
      </div>
      {msg && <p className="mt-2 text-sm text-ink-500">{msg}</p>}
    </div>
  );
}
