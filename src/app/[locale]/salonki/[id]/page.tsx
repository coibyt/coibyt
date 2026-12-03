import { SalonProfile, profileMetadata, type ProfileParams } from "@/components/listings/salon-profile";
import { fiMarketForListing } from "@/lib/listings";

// Finnish salon directory: one salon's page, /salonki/<id> (Helsinki, Espoo
// or Vantaa depending on the salon).
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return profileMetadata(fiMarketForListing(id), params);
}

export default async function Page({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return <SalonProfile marketId={fiMarketForListing(id)} params={params} />;
}
