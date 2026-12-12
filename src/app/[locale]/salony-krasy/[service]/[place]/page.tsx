import { ListingPage, listingMetadata, type ListingParams } from "@/components/listings/listing-page";
import { czMarketForPlace } from "@/lib/listings";

// Czech salon directory: /salony-krasy/<service>/<place>; the place decides the city.
export const revalidate = 600;

export async function generateMetadata({ params }: { params: ListingParams }) {
  const { place } = await params;
  return listingMetadata(czMarketForPlace(place), params);
}

export default async function Page({ params }: { params: ListingParams }) {
  const { place } = await params;
  return <ListingPage marketId={czMarketForPlace(place)} params={params} />;
}
