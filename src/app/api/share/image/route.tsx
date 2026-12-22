import { readFile } from "fs/promises";
import path from "path";
import { ImageResponse } from "next/og";
import { prisma } from "@/lib/prisma";
import { activeShare, findShareCode, pointsBranches } from "@/lib/share/server";
import { brandOf, splitFor } from "@/lib/share/config";
import { shareStrings } from "@/lib/share/strings";
import { formatMoney } from "@/lib/money";
import { pickMedia } from "@/lib/share/media";
import { loadShareMedia } from "@/lib/share/media-server";

const CARD = {
  fi: { invite: "Ystäväsi kutsu", off: (p: number) => `-${p} %`, offLine: "ensikäynnistäsi", code: "Koodi" },
  en: { invite: "A friend's invite", off: (p: number) => `${p}% off`, offLine: "your first visit", code: "Code" },
  vi: { invite: "Lời mời từ bạn bè", off: (p: number) => `-${p}%`, offLine: "cho lần đầu đến tiệm", code: "Mã" },
};

/** The service's first photo, else the salon's picture for that kind of service, else its
 * cover, as a data URL; only PNG and JPEG, which next/og can draw, and nothing too heavy. */
async function photoOf(businessId: string, service?: { id: string; name: string } | null): Promise<string | null> {
  const ok = (mime: string, size: number) => /^image\/(png|jpe?g)$/.test(mime) && size < 4_000_000;
  const data = (mime: string, bytes: Uint8Array) => `data:${mime};base64,${Buffer.from(bytes).toString("base64")}`;
  if (service) {
    const img = await prisma.serviceImage.findFirst({ where: { serviceId: service.id }, orderBy: [{ sortOrder: "asc" }, { id: "asc" }], select: { imageData: true, imageMimeType: true } });
    if (img && ok(img.imageMimeType, img.imageData.length)) return data(img.imageMimeType, img.imageData);
  }
  const picked = pickMedia(await loadShareMedia(businessId), service?.name).image;
  if (picked) {
    try {
      const res = await fetch(picked, { signal: AbortSignal.timeout(5000) });
      const mime = (res.headers.get("content-type") ?? "").split(";")[0].trim();
      const bytes = res.ok ? new Uint8Array(await res.arrayBuffer()) : null;
      if (bytes && ok(mime, bytes.length)) return data(mime, bytes);
    } catch {
      // The salon's website is slow or down: fall back to the cover.
    }
  }
  const cover = await prisma.businessImage.findUnique({ where: { businessId_kind: { businessId, kind: "COVER" } }, select: { data: true, mimeType: true } });
  return cover && ok(cover.mimeType, cover.data.length) ? `data:${cover.mimeType};base64,${Buffer.from(cover.data).toString("base64")}` : null;
}

/** The picture a sharer's link shows on Facebook, Zalo, WhatsApp and Telegram (and the one they
 * can download for Instagram): a photo of the service or the salon beside the friend's discount
 * and the code.
 * ?k=<linkKey>&s=<serviceId>&l=<locale> */
const FONT = "Be Vietnam Pro";
let fonts: Promise<{ name: string; data: Buffer; weight: 400 | 700; style: "normal" }[]> | null = null;
const loadFonts = () =>
  (fonts ??= Promise.all(
    (
      [
        ["Regular", 400],
        ["Bold", 700],
      ] as const
    ).map(async ([file, weight]) => ({ name: FONT, data: await readFile(path.join(process.cwd(), "public", "fonts", `BeVietnamPro-${file}.ttf`)), weight, style: "normal" as const }))
  ).catch((err) => {
    fonts = null;
    throw err;
  }));

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const key = q.get("k") ?? "";
  const row = key ? await prisma.shareCode.findUnique({ where: { linkKey: key } }) : null;
  const home = row ? await prisma.business.findUnique({ where: { id: row.businessId }, select: { id: true, name: true, city: true, defaultLocale: true } }) : null;
  if (!row || !home) return new Response("Not found", { status: 404 });
  // The code is good at every branch, so the picture speaks for all of them.
  const branches = await pointsBranches(home.id);
  const business = { ...home, name: (branches.length > 1 && brandOf(branches.map((x) => x.name)).brand) || home.name };
  const s = await activeShare(business.id, { userId: row.userId });
  const code = (await findShareCode(business.id, row.code)) ? row.code : "";
  const friend = s ? splitFor(s, row.sharerPercent == null ? null : s.totalPercent - row.sharerPercent).friend : 0;
  const service = q.get("s") ? await prisma.service.findFirst({ where: { id: q.get("s")!, businessId: business.id, active: true }, select: { id: true, name: true, priceCents: true, currency: true } }) : null;
  const locale = ["vi", "en", "fi"].includes(q.get("l") ?? "") ? q.get("l")! : business.defaultLocale;
  const t = shareStrings(locale);
  const w = CARD[locale as keyof typeof CARD] ?? CARD.en;
  const download = q.get("d") === "1";
  const photo = await photoOf(business.id, service);
  const offer = s && code && friend > 0;
  const line = [service?.name, service && service.priceCents > 0 ? formatMoney(service.priceCents, service.currency, locale) : ""].filter(Boolean).join(" · ");

  const image = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: FONT, color: "#fff", background: "#3b1d2e" }}>
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element -- drawn by next/og, not the browser
          <img src={photo} width={520} height={630} style={{ width: 520, height: 630, objectFit: "cover" }} alt="" />
        ) : null}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 56px 48px", background: "linear-gradient(150deg, #3b1d2e 0%, #6e2f4c 60%, #a8606a 100%)" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 26, letterSpacing: 5, textTransform: "uppercase", color: "#f3d9a4" }}>{business.name}</div>
            <div style={{ marginTop: 10, fontSize: 26, opacity: 0.85 }}>{offer ? w.invite : (business.city ?? "")}</div>
          </div>
          {offer ? (
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: photo ? 150 : 170, fontWeight: 700, lineHeight: 1, color: "#f3d9a4" }}>{w.off(friend)}</div>
              <div style={{ marginTop: 8, fontSize: 36 }}>{w.offLine}</div>
            </div>
          ) : (
            <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>{service?.name ?? business.name}</div>
          )}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {offer && line ? <div style={{ fontSize: 30, marginBottom: 18, opacity: 0.95 }}>{line}</div> : null}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              {offer ? (
                <div style={{ display: "flex", borderRadius: 999, border: "3px dashed #f3d9a4", padding: "10px 26px", fontSize: 34, fontWeight: 700, letterSpacing: 4 }}>{`${w.code} ${code}`}</div>
              ) : (
                <div style={{ display: "flex", fontSize: 28 }}>{t.imageSub}</div>
              )}
              <div style={{ display: "flex", fontSize: 22, opacity: 0.7 }}>varaaai.com</div>
            </div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: await loadFonts() }
  );
  const headers = new Headers(image.headers);
  headers.set("Cache-Control", "public, max-age=3600");
  if (download) headers.set("Content-Disposition", `attachment; filename="${code || "share"}.png"`);
  return new Response(image.body, { status: 200, headers });
}
