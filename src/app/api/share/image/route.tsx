import { readFile } from "fs/promises";
import path from "path";
import { ImageResponse } from "next/og";
import { prisma } from "@/lib/prisma";
import { activeShare, findShareCode } from "@/lib/share/server";
import { splitFor } from "@/lib/share/config";
import { shareStrings } from "@/lib/share/strings";

/** The picture a sharer's link shows on Facebook, Zalo and WhatsApp (and the one they can
 * download for Instagram): the salon, the service and the friend's discount with the code.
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
  const business = row ? await prisma.business.findUnique({ where: { id: row.businessId }, select: { id: true, name: true, city: true, defaultLocale: true } }) : null;
  if (!row || !business) return new Response("Not found", { status: 404 });
  const s = await activeShare(business.id);
  const code = (await findShareCode(business.id, row.code)) ? row.code : "";
  const friend = s ? splitFor(s, row.sharerPercent == null ? null : s.totalPercent - row.sharerPercent).friend : 0;
  const service = q.get("s") ? await prisma.service.findFirst({ where: { id: q.get("s")!, businessId: business.id, active: true }, select: { name: true } }) : null;
  const locale = ["vi", "en", "fi"].includes(q.get("l") ?? "") ? q.get("l")! : business.defaultLocale;
  const t = shareStrings(locale);
  const download = q.get("d") === "1";

  const image = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, fontFamily: FONT, color: "#fff", background: "linear-gradient(135deg, #3b1d2e 0%, #7a3654 55%, #c0877a 100%)" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, letterSpacing: 6, textTransform: "uppercase", color: "#f3d9a4" }}>{business.name}</div>
          <div style={{ marginTop: 18, fontSize: service ? 72 : 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000 }}>{service?.name ?? business.city ?? business.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {s && code ? (
            <div style={{ display: "flex", alignSelf: "flex-start", borderRadius: 999, background: "#f3d9a4", color: "#3b1d2e", padding: "18px 36px", fontSize: 48, fontWeight: 700 }}>{t.imageLine(friend, code)}</div>
          ) : null}
          <div style={{ marginTop: 20, display: "flex", justifyContent: "space-between", fontSize: 28, opacity: 0.9 }}>
            <span>{s && code ? t.imageSub : ""}</span>
            <span>varaaai.com</span>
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
