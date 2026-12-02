import { SalonProfile, profileMetadata, type ProfileParams } from "@/components/listings/salon-profile";
import { vnMarketForListing } from "@/lib/listings";

// Vietnamese salon directory: one salon's page, /tiem/<id> (Ho Chi Minh City or Hà Nội).
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return profileMetadata(vnMarketForListing(id), params);
}

export default async function Page({ params }: { params: ProfileParams }) {
  const { id } = await params;
  return <SalonProfile marketId={vnMarketForListing(id)} params={params} />;
}
