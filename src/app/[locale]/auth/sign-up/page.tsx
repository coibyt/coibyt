import type { Metadata } from "next";
import { AuthCard } from "@/components/auth-card";
import { SignUpForm } from "@/components/sign-up-form";
import { getTranslations } from "next-intl/server";
import { Store } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { previewStrings } from "@/lib/business-landing/preview-strings";
import { BUSINESS_SIGNUP_HREF } from "@/lib/business-landing/signup-link";
import { alternatesFor } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "auth" });
  const name = t("signUpTitle");
  return {
    title: { absolute: name.includes("VaraaAi") ? name : `${name} | VaraaAi` },
    alternates: alternatesFor("/auth/sign-up", locale),
  };
}

export default async function SignUpPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations("auth");
  const owner = previewStrings(locale);
  return (
    <AuthCard title={t("signUpTitle")}>
      {/* This form makes a customer account: salon owners have their own. */}
      <Link href={BUSINESS_SIGNUP_HREF} className="mb-6 flex items-center gap-3 rounded-2xl bg-[#faf6ee] px-4 py-3 text-sm ring-1 ring-[#e8d3a6] hover:ring-[#b08a3e]">
        <Store className="h-5 w-5 shrink-0 text-[#b08a3e]" />
        <span className="text-ink-700">
          {owner.ownerQ} <span className="font-bold text-primary-700 underline underline-offset-2">{owner.ownerLink}</span>
        </span>
      </Link>
      <SignUpForm />
    </AuthCard>
  );
}
