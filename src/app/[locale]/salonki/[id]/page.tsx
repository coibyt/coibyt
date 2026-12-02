import { SalonProfile, profileMetadata, type ProfileParams } from "@/components/listings/salon-profile";

// Finnish salon directory: one salon's page, /salonki/<id>.
export const revalidate = 3600;

export function generateMetadata({ params }: { params: ProfileParams }) {
  return profileMetadata("fi", params);
}

export default function Page({ params }: { params: ProfileParams }) {
  return <SalonProfile marketId="fi" params={params} />;
}
