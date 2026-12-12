import { ListingPage, listingMetadata, type ListingParams } from "@/components/listings/listing-page";
import { plMarketForPlace } from "@/lib/listings";

// Polish salon directory: /salony/<service>/<place>; the place decides the city.
export const revalidate = 600;

export async function generateMetadata({ params }: { params: ListingParams }) {
  const { place } = await params;
  return listingMetadata(plMarketForPlace(place), params);
}

export default async function Page({ params }: { params: ListingParams }) {
  const { place } = await params;
  return <ListingPage marketId={plMarketForPlace(place)} params={params} />;
}
