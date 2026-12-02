import { ListingPage, listingMetadata, type ListingParams } from "@/components/listings/listing-page";

// Vietnamese salon directory: /salon/<service>/<place> (Ho Chi Minh City).
export const revalidate = 600;

export function generateMetadata({ params }: { params: ListingParams }) {
  return listingMetadata("vn", params);
}

export default function Page({ params }: { params: ListingParams }) {
  return <ListingPage marketId="vn" params={params} />;
}
