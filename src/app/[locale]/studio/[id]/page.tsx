import { SalonProfile, profileMetadata, type ProfileParams } from "@/components/listings/salon-profile";
import { deMarketForListing } from "@/lib/listings";

// German salon directory: one salon's page, /studio/<id>; the salon decides the city.
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return profileMetadata(deMarketForListing(id), params);
}

export default async function Page({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return <SalonProfile marketId={deMarketForListing(id)} params={params} />;
}
