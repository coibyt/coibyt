import { SalonProfile, profileMetadata, type ProfileParams } from "@/components/listings/salon-profile";
import { jpMarketForListing } from "@/lib/listings";

// A nail salon in Japan: /japan/salon/<id>; the salon decides the city.
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return profileMetadata(jpMarketForListing(id), params);
}

export default async function Page({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return <SalonProfile marketId={jpMarketForListing(id)} params={params} />;
}
