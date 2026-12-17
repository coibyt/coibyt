import { getSiteThemeSetting } from "@/lib/platform-season";
import { SiteThemeAdmin } from "@/components/site-theme-admin";
import { adminOnly } from "@/lib/admin-only";

export default async function AdminSiteThemePage() {
  await adminOnly();
  return <SiteThemeAdmin initial={await getSiteThemeSetting()} />;
}
