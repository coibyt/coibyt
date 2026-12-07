import { resolve4, resolveCname } from "node:dns/promises";
import { prisma } from "@/lib/prisma";
import { DOMAIN_TARGET_HOST } from "@/lib/site-domains";

export interface DomainCheck {
  dnsOk: boolean;
  served: boolean;
  status: string;
  /** What the domain points at now, to show the owner. */
  found: string[];
  expected: string[];
}

/** Checks that the domain points at our hosting and that the hosting already
 * serves it (our /api/site-domain/ping answers there); then marks it ACTIVE. */
export async function checkSiteDomain(id: string): Promise<DomainCheck | null> {
  const row = await prisma.siteDomain.findUnique({ where: { id } });
  if (!row) return null;
  const expected = await resolve4(DOMAIN_TARGET_HOST).catch(() => [] as string[]);
  let found = await resolve4(row.hostname).catch(() => [] as string[]);
  if (!found.length) found = await resolveCname(row.hostname).catch(() => [] as string[]);
  const dnsOk = found.some((f) => expected.includes(f) || f.replace(/\.$/, "") === DOMAIN_TARGET_HOST);

  let served = false;
  for (const proto of ["https", "http"]) {
    try {
      const res = await fetch(`${proto}://${row.hostname}/api/site-domain/ping`, { cache: "no-store", signal: AbortSignal.timeout(8000) });
      const j = res.ok ? await res.json().catch(() => null) : null;
      if (j?.app === "varaaai") {
        served = true;
        break;
      }
    } catch {
      // Not served yet.
    }
  }
  const status = served ? "ACTIVE" : "PENDING";
  if (status !== row.status) {
    await prisma.siteDomain.update({ where: { id }, data: { status, verifiedAt: served ? new Date() : null } });
  }
  return { dnsOk, served, status, found, expected };
}
