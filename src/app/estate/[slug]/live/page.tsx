import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { loadProject, projectState } from "@/lib/estate/server";
import { estateLocale } from "@/lib/estate/strings";
import { estatePro } from "@/lib/estate/plan";
import { LiveScreen } from "@/components/estate/live-screen";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { robots: { index: false, follow: false } };

/** The launch-hall LED screen: shown to everyone, so it is always the
 * customer's view (no buyer details beyond a masked name). */
export default async function EstateLive({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ locale?: string }> }) {
  const { slug } = await params;
  const locale = estateLocale((await searchParams).locale);
  const project = await loadProject(slug);
  // A Pro feature, and only for projects shown to the public.
  if (!project || !project.published || !estatePro(project)) notFound();
  const state = await projectState(project.id, { role: "CUSTOMER", id: "guest", name: "" });
  return <LiveScreen slug={slug} name={project.name} plan={project.plan} initial={{ lots: state.lots, events: state.events, zones: project.plan.zones }} locale={locale} />;
}
