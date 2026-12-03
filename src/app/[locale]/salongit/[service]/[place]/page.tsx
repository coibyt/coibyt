import { ListingPage, listingMetadata, type ListingParams } from "@/components/listings/listing-page";
import { fiMarketForPlace } from "@/lib/listings";

// Finnish salon directory: /salongit/<service>/<place>, Helsinki, Espoo or
// Vantaa depending on the place.
// Salons come from the database (VaraaAi salons) and a file (the others);
// refresh the page at most every 10 minutes.
export const revalidate = 600;

export async function generateMetadata({ params }: { params: ListingParams }) {
  const { place } = await params;
  return listingMetadata(fiMarketForPlace(place), params);
}

export default async function Page({ params }: { params: ListingParams }) {
  const { place } = await params;
  return <ListingPage marketId={fiMarketForPlace(place)} params={params} />;
}
