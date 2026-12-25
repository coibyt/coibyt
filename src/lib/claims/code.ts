/** The short code an applicant can read out when the admin calls the salon. */
export const claimCode = (id: string) => id.slice(-6).toUpperCase();
export const statusPath = (token: string) => `/claim/status/${token}`;
export const claimPath = (listingId: string) => `/claim/${listingId}`;
