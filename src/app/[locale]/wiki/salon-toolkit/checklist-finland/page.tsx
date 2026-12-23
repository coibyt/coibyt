import { checklistMetadata, ChecklistPage } from "@/components/toolkit/checklist-page";

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = async ({ params }: Props) => checklistMetadata((await params).locale, "FI");

export default async function Page({ params }: Props) {
  return <ChecklistPage locale={(await params).locale} country="FI" />;
}
