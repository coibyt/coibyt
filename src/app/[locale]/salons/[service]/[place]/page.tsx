import { ListingPage, listingMetadata, type ListingParams } from "@/components/listings/listing-page";
import { deMarketForPlace } from "@/lib/listings";

// German salon directory: /salons/<service>/<place>; the place decides the city.
export const revalidate = 600;

export async function generateMetadata({ params }: { params: ListingParams }) {
  const { place } = await params;
  return listingMetadata(deMarketForPlace(place), params);
}

export default async function Page({ params }: { params: ListingParams }) {
  const { place } = await params;
  return <ListingPage marketId={deMarketForPlace(place)} params={params} />;
}
