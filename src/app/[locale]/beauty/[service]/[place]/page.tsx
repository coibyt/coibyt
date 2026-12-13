import { ListingPage, listingMetadata, type ListingParams } from "@/components/listings/listing-page";
import { gbMarketForPlace } from "@/lib/listings";

// British salon directory: /beauty/<service>/<place>; the place decides the city.
export const revalidate = 600;

export async function generateMetadata({ params }: { params: ListingParams }) {
  const { place } = await params;
  return listingMetadata(gbMarketForPlace(place), params);
}

export default async function Page({ params }: { params: ListingParams }) {
  const { place } = await params;
  return <ListingPage marketId={gbMarketForPlace(place)} params={params} />;
}
