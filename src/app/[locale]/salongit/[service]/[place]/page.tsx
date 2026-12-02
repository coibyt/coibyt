import { ListingPage, listingMetadata, type ListingParams } from "@/components/listings/listing-page";

// Finnish salon directory: /salongit/<service>/<place>.
// Salons come from the database (VaraaAi salons) and a file (the others);
// refresh the page at most every 10 minutes.
export const revalidate = 600;

export function generateMetadata({ params }: { params: ListingParams }) {
  return listingMetadata("fi", params);
}

export default function Page({ params }: { params: ListingParams }) {
  return <ListingPage marketId="fi" params={params} />;
}
