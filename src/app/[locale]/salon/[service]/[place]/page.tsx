import { ListingPage, listingMetadata, type ListingParams } from "@/components/listings/listing-page";
import { vnMarketForPlace } from "@/lib/listings";

// Vietnamese salon directory: /salon/<service>/<place>, Ho Chi Minh City or
// Hà Nội depending on the place.
export const revalidate = 600;

export async function generateMetadata({ params }: { params: ListingParams }) {
  const { place } = await params;
  return listingMetadata(vnMarketForPlace(place), params);
}

export default async function Page({ params }: { params: ListingParams }) {
  const { place } = await params;
  return <ListingPage marketId={vnMarketForPlace(place)} params={params} />;
}
