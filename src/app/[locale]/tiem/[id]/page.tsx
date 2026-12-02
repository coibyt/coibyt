import { SalonProfile, profileMetadata, type ProfileParams } from "@/components/listings/salon-profile";

// Vietnamese salon directory: one salon's page, /tiem/<id>.
export const revalidate = 3600;

export function generateMetadata({ params }: { params: ProfileParams }) {
  return profileMetadata("vn", params);
}

export default function Page({ params }: { params: ProfileParams }) {
  return <SalonProfile marketId="vn" params={params} />;
}
