import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Globe } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { robots: { index: false, follow: false } };

const T = {
  vi: ["Tên miền này đang tạm ngừng", "Website của tiệm vẫn hoạt động và bạn vẫn đặt lịch được tại địa chỉ:", "Mở website"],
  en: ["This domain is paused", "The salon's website is still open, and you can book at:", "Open the website"],
  fi: ["Tämä verkkotunnus on tauolla", "Liikkeen sivusto toimii edelleen, ja voit varata ajan osoitteessa:", "Avaa sivusto"],
};

/** Shown on a salon's own domain after its paid website plan ended: the
 * website itself stays open on varaaai.com. */
export default async function DomainPaused({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = await prisma.business.findUnique({ where: { slug }, select: { name: true, defaultLocale: true } });
  if (!b) notFound();
  const [title, text, cta] = T[b.defaultLocale as keyof typeof T] ?? T.en;
  const url = `https://varaaai.com/site/${slug}`;
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#faf8f5] p-6">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-black/5">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#fbf6ea]">
          <Globe className="h-7 w-7 text-[#b08a3e]" />
        </span>
        <p className="mt-5 text-sm font-semibold text-[#b08a3e]">{b.name}</p>
        <h1 className="mt-1 text-2xl font-bold text-[#1d1a24]">{title}</h1>
        <p className="mt-3 text-[#5b566a]">{text}</p>
        <p className="mt-2 break-all font-mono text-sm text-[#1d1a24]">varaaai.com/site/{slug}</p>
        <a href={url} className="mt-6 inline-flex rounded-full bg-[#1d1a24] px-6 py-3 font-semibold text-white">
          {cta}
        </a>
      </div>
    </main>
  );
}
