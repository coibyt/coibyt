import { ListingPage, listingMetadata, type ListingParams } from "@/components/listings/listing-page";
import { auMarketForPlace } from "@/lib/listings";

// Australian nail salons: /australia/<service>/<place>; the place decides the city.
export const revalidate = 600;

export async function generateMetadata({ params }: { params: ListingParams }) {
  const { place } = await params;
  return listingMetadata(auMarketForPlace(place), params);
}

export default async function Page({ params }: { params: ListingParams }) {
  const { place } = await params;
  return <ListingPage marketId={auMarketForPlace(place)} params={params} />;
}
