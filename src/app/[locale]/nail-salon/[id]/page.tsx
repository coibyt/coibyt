import { SalonProfile, profileMetadata, type ProfileParams } from "@/components/listings/salon-profile";
import { auMarketForListing } from "@/lib/listings";

// Australian nail salons: one salon's page, /nail-salon/<id>; the salon decides the city.
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return profileMetadata(auMarketForListing(id), params);
}

export default async function Page({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return <SalonProfile marketId={auMarketForListing(id)} params={params} />;
}
