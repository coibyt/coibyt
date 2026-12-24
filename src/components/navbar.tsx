import { getTranslations, getLocale } from "next-intl/server";
import { auth } from "@/auth";
import { Link } from "@/i18n/navigation";
import { NavUserMenu } from "@/components/nav-user-menu";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { NavSignUp } from "@/components/nav-sign-up";
import { SearchBarCompact } from "@/components/search-bar";
import { homeTabs, restaurantRegion } from "@/lib/home-restaurants";
import { regionBase } from "@/lib/restaurants/types";
import { knownCountry } from "@/lib/visitor-country";
import { InstallAppButton } from "@/components/install-app-button";

export async function Navbar() {
  const [t, session, locale, country] = await Promise.all([getTranslations("nav"), auth(), getLocale(), knownCountry()]);

  const food = restaurantRegion(country, locale);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/90 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-2 sm:gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="text-xl font-extrabold tracking-tight text-primary-500">
            Varaa<span className="text-ink-900">Ai</span>
          </span>
        </Link>

        <div className="hidden flex-1 justify-center md:flex">
          <SearchBarCompact />
        </div>

        <nav className="flex items-center gap-1 sm:gap-2">
          <LocaleSwitcher />
          <InstallAppButton locale={locale} className="btn-ghost hidden sm:inline-flex" />
          {food && (
            <Link href={regionBase(food)} className="btn-ghost hidden whitespace-nowrap xl:inline-flex">
              {homeTabs(locale).food}
            </Link>
          )}
          <Link href="/website" className="btn-ghost hidden font-bold text-primary-700 sm:inline-flex">
            {locale === "vi" ? "Làm website" : locale === "fi" ? "Kotisivut" : "Websites"}
          </Link>
          {!session?.user && (
            <>
              <Link href="/business" className="btn-ghost hidden sm:inline-flex">
                {t("forBusiness")}
              </Link>
              <Link href="/salon-check" className={`btn-ghost hidden text-primary-600 ${food ? "2xl:inline-flex" : "lg:inline-flex"}`}>
                {locale === "vi" ? "Kiểm tra salon" : locale === "fi" ? "Salonkitarkistus" : "Salon check"}
              </Link>
            </>
          )}
          {session?.user ? (
            <NavUserMenu
              name={session.user.name ?? ""}
              image={session.user.image}
              role={session.user.role}
            />
          ) : (
            <>
              <Link href="/auth/sign-in" className="btn-ghost whitespace-nowrap !px-3 sm:!px-5">
                {locale === "pl" ? <>Zaloguj<span className="hidden sm:inline">&nbsp;się</span></> : locale === "cs" ? <>Přihlásit<span className="hidden sm:inline">&nbsp;se</span></> : t("signIn")}
              </Link>
              <NavSignUp className="btn-primary whitespace-nowrap !px-4 sm:!px-5">
                {locale === "cs" ? <>Registrovat<span className="hidden sm:inline">&nbsp;se</span></> : locale === "fr" ? <><span className="sm:hidden">S’inscrire</span><span className="hidden sm:inline">{t("signUp")}</span></> : t("signUp")}
              </NavSignUp>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
