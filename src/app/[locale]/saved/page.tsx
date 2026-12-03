import type { Metadata } from "next";
import { SavedSalons } from "@/components/listings/saved-salons";
import { savedStrings } from "@/lib/saved-strings";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const t = savedStrings((await params).locale);
  return { title: { absolute: `${t.title} | VaraaAi` }, robots: { index: false, follow: true } };
}

/** Salons saved from the directory, kept in the visitor's browser. */
export default async function Page({ params }: { params: Params }) {
  const t = savedStrings((await params).locale);
  return (
    <div className="bg-mist-50">
      <div className="container min-h-[60vh] max-w-4xl py-12">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">{t.title}</h1>
        <p className="mt-2 text-sm text-ink-500">{t.hint}</p>
        <SavedSalons />
      </div>
    </div>
  );
}
