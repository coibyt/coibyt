/**
 * Moves the videos of the locked Academy lessons to addresses nobody can guess, or back.
 * Run from the owner's home computer (it needs the database and the SSH host "varaaai-media"),
 * after the paid courses have been switched on in Admin › Học viện trả phí:
 *
 *   npx tsx --env-file=.env scripts/paid-videos.ts          # only shows what would be done
 *   npx tsx --env-file=.env scripts/paid-videos.ts move     # moves them
 *   npx tsx --env-file=.env scripts/paid-videos.ts back     # puts them back where they were
 *
 * Both first add the new address (a hard link, no extra space), then save the setting, then wait
 * for the website to notice (it re-reads the setting within 30 seconds), then remove the old one.
 */
import { spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { findLesson, lessonsOfCourse, videoFor } from "@/lib/academy";
import { cleanPaid } from "@/lib/academy/paid";
import { protectedSrc } from "@/lib/academy/protected";

const prisma = new PrismaClient();
const ROOT = "~/domains/varaaai.com/public_html";
const KEY = "paidAcademy";

function ssh(lines: string[]) {
  const r = spawnSync("ssh", ["-o", "BatchMode=yes", "varaaai-media", "bash -s"], { input: ["set -e", `cd ${ROOT}`, ...lines].join("\n"), encoding: "utf8" });
  if (r.status !== 0) throw new Error(r.stderr || "ssh failed");
  return r.stdout;
}

async function main() {
  const mode = process.argv[2];
  const row = await prisma.platformSetting.findUnique({ where: { key: KEY } });
  const config = cleanPaid(row ? JSON.parse(row.value) : null);
  if (mode === "move" && !config.on) throw new Error("The paid courses are off: switch them on in the admin first.");
  const videoKey = config.videoKey ?? randomBytes(24).toString("hex");
  const slugs = mode === "back" ? config.moved : config.courses.flatMap((c) => lessonsOfCourse(c.id).slice(c.free).filter((l) => l.video).map((l) => l.slug)).filter((s) => !config.moved.includes(s));
  const files = [...new Set(slugs.flatMap((s) => ["vi", "en", "fi"].map((l) => videoFor(findLesson(s)!, l)!.src)))].map((src) => {
    const path = src.replace(/^\//, "");
    const secret = protectedSrc(src, videoKey).replace(/^\//, "");
    if (!/^media\/[\w./-]+\.mp4$/.test(path) || path === secret) throw new Error(`Unexpected address: ${src}`);
    return mode === "back" ? [secret, path] : [path, secret];
  });
  console.log(`${slugs.length} lessons, ${files.length} video files`);
  if (mode !== "move" && mode !== "back") return;
  if (!files.length) return;

  ssh(["mkdir -p media/hoc", "printf 'Options -Indexes\\n' > media/hoc/.htaccess", ...files.map(([from, to]) => `mkdir -p "$(dirname ${to})" && { [ -e ${to} ] || ln ${from} ${to}; }`)]);
  // Read it again: someone may have saved the admin form meanwhile.
  const now = cleanPaid(JSON.parse((await prisma.platformSetting.findUniqueOrThrow({ where: { key: KEY } })).value));
  const value = JSON.stringify({ ...now, videoKey, moved: mode === "back" ? [] : [...new Set([...now.moved, ...slugs])] });
  await prisma.platformSetting.update({ where: { key: KEY }, data: { value } });
  await new Promise((r) => setTimeout(r, 45_000));
  ssh(files.map(([from]) => `rm -f ${from}`));
  console.log("Done. Open one locked lesson as admin and check that the video plays.");
}

main()
  .catch((e) => {
    console.error(String(e instanceof Error ? e.message : e));
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
