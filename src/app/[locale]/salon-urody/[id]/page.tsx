import { SalonProfile, profileMetadata, type ProfileParams } from "@/components/listings/salon-profile";
import { plMarketForListing } from "@/lib/listings";

// Polish salon directory: one salon's page, /salon-urody/<id>; the salon decides the city.
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return profileMetadata(plMarketForListing(id), params);
}

export default async function Page({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return <SalonProfile marketId={plMarketForListing(id)} params={params} />;
}
