import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { requireAdmin } from "@/lib/require-admin";

/** First line of every page under /admin. The layout's own check is not enough: Next renders the page at the same
 * time and sends its content along with the layout's redirect, so it must stop before it reads anything. */
export async function adminOnly() {
  if (!(await requireAdmin())) redirect({ href: "/", locale: await getLocale() });
}
