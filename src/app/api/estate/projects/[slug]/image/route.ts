import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { projectAccess, saveProjectData } from "@/lib/estate/manage";

const TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX = 8 * 1024 * 1024;

/** Uploads the master plan picture (lots are drawn on it) or the cover
 * photo. The browser shrinks it first and sends its size. */
export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await projectAccess(slug);
  if (!a || a.role !== "OWNER") return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  const kind = form?.get("kind") === "hero" ? "hero" : "map";
  const width = Number(form?.get("width"));
  const height = Number(form?.get("height"));
  if (!(file instanceof File)) return NextResponse.json({ error: "NO_FILE" }, { status: 400 });
  if (!TYPES.includes(file.type)) return NextResponse.json({ error: "BAD_TYPE" }, { status: 400 });
  if (file.size > MAX) return NextResponse.json({ error: "TOO_BIG" }, { status: 413 });
  if (!(width > 0 && height > 0)) return NextResponse.json({ error: "NO_SIZE" }, { status: 400 });
  const img = await prisma.estateImage.create({
    data: { projectId: a.project.id, kind, imageData: Buffer.from(await file.arrayBuffer()), imageMimeType: file.type, width: Math.round(width), height: Math.round(height) },
    select: { id: true },
  });
  const plan = a.plan;
  const old = kind === "map" ? plan.mapImageId : plan.heroImageId;
  if (kind === "map") {
    plan.mapImageId = img.id;
    // Lots keep their canvas units; the canvas is 1600 wide with the picture's shape.
    plan.canvas = { w: 1600, h: Math.round((1600 * height) / width) };
  } else plan.heroImageId = img.id;
  await saveProjectData(a.project.id, plan);
  if (old) await prisma.estateImage.deleteMany({ where: { id: old, projectId: a.project.id } });
  return NextResponse.json({ id: img.id, canvas: plan.canvas });
}
