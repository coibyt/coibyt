import { SalonProfile, profileMetadata, type ProfileParams } from "@/components/listings/salon-profile";
import { gbMarketForListing } from "@/lib/listings";

// British salon directory: one salon's page, /beauty-salon/<id>; the salon decides the city.
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return profileMetadata(gbMarketForListing(id), params);
}

export default async function Page({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return <SalonProfile marketId={gbMarketForListing(id)} params={params} />;
}
