import { serif } from "@/fonts/wiki-serif";

// The serif of the Academy's video title cards, for the headings.
/** Every video page: the same serif headings as the Wiki. */
export default function VideoLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${serif.variable} bg-[#faf9fc] text-ink-700`}>{children}</div>;
}
