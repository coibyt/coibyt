import { serif } from "@/fonts/wiki-serif";

// The serif of the Academy's video title cards, for the wiki's headings.
/** Every Wiki page: reading pages with a serif for headings. */
export default function WikiLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${serif.variable} bg-[#faf9fc] text-ink-700`}>{children}</div>;
}
