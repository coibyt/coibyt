import { ListingPage, listingMetadata, type ListingParams } from "@/components/listings/listing-page";
import { jpMarketForPlace } from "@/lib/listings";

// Nail salons in Japan: /japan/nail-salons/<place>; the place decides the city.
export const revalidate = 600;

export async function generateMetadata({ params }: { params: ListingParams }) {
  const { place } = await params;
  return listingMetadata(jpMarketForPlace(place), params);
}

export default async function Page({ params }: { params: ListingParams }) {
  const { place } = await params;
  return <ListingPage marketId={jpMarketForPlace(place)} params={params} />;
}
