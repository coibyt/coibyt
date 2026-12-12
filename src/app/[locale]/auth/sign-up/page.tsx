import type { Metadata } from "next";
import { AuthCard } from "@/components/auth-card";
import { SignUpForm } from "@/components/sign-up-form";
import { getTranslations } from "next-intl/server";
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

export default async function SignUpPage() {
  const t = await getTranslations("auth");
  return (
    <AuthCard title={t("signUpTitle")}>
      <SignUpForm />
    </AuthCard>
  );
}
