// Limits for service photos (same file rules as product photos).
export { MAX_PRODUCT_IMAGE_BYTES as MAX_SERVICE_IMAGE_BYTES, ALLOWED_PRODUCT_IMAGE_TYPES as ALLOWED_SERVICE_IMAGE_TYPES } from "@/lib/product-images";
export const MAX_SERVICE_IMAGES = 5;

export const serviceImageUrl = (id: string) => `/api/service-image/${id}`;
