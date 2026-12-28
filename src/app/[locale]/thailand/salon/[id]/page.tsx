import { SalonProfile, profileMetadata, type ProfileParams } from "@/components/listings/salon-profile";
import { thMarketForListing } from "@/lib/listings";

// A nail salon in Thailand: /thailand/salon/<id>; the salon decides the city.
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return profileMetadata(thMarketForListing(id), params);
}

export default async function Page({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return <SalonProfile marketId={thMarketForListing(id)} params={params} />;
}
