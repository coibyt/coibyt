import Image from "next/image";
import { Play } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SERIF } from "@/components/wiki/parts";
import { clock, videoPath, videoPoster, type SiteVideo } from "@/lib/video";

export function VideoCard({ v, eager = false }: { v: SiteVideo; eager?: boolean }) {
  return (
    <Link href={videoPath(v)} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-ink-100 transition hover:-translate-y-0.5 hover:ring-[#e8d3a6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600">
      <span className="relative block aspect-video overflow-hidden bg-[#1a1326]">
        <Image src={videoPoster(v)} alt="" fill priority={eager} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#1a1326]/85 px-2.5 py-1 text-xs font-bold tabular-nums text-white">
          <Play className="h-3 w-3 fill-[#e8d3a6] text-[#e8d3a6]" aria-hidden />
          {clock(v.seconds)}
        </span>
      </span>
      <span lang="vi" className="flex flex-1 flex-col p-5">
        <span className={`${SERIF} text-lg font-bold leading-snug text-ink-900 group-hover:text-primary-700`}>{v.title}</span>
        <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-400">{v.description}</span>
      </span>
    </Link>
  );
}
