"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { BUSINESS_SIGNUP_EVENT, BUSINESS_SIGNUP_HREF } from "@/lib/business-landing/signup-link";

// Pages written for salon owners: there the menu's "Sign up" opens the salon
// sign-up. It used to open the customers' form, so an owner who came from an ad
// made a customer account. The last one is the comparison page (COMPARE_PATH,
// written out so its strings don't load on every page).
const OWNER_PAGES = ["/business", "/website", "/website-service", "/loyalty-lite", "/salon-check", "/salon-quiz", "/tools", "/ajanvarausjarjestelma-vertailu"];

export function NavSignUp({ className, children }: { className?: string; children: React.ReactNode }) {
  const path = usePathname();
  // A customer's own loyalty card (/loyalty-lite/c/…) is not an owner page.
  const owner = !path.startsWith("/loyalty-lite/c/") && OWNER_PAGES.some((p) => path === p || path.startsWith(`${p}/`));
  return (
    <Link
      href={owner ? BUSINESS_SIGNUP_HREF : "/auth/sign-up"}
      onClick={() => {
        if (owner) window.dispatchEvent(new Event(BUSINESS_SIGNUP_EVENT));
      }}
      className={className}
    >
      {children}
    </Link>
  );
}
