import { SalonProfile, profileMetadata, type ProfileParams } from "@/components/listings/salon-profile";
import { czMarketForListing } from "@/lib/listings";

// Czech salon directory: one salon's page, /salon-krasy/<id>; the salon decides the city.
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return profileMetadata(czMarketForListing(id), params);
}

export default async function Page({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return <SalonProfile marketId={czMarketForListing(id)} params={params} />;
}
