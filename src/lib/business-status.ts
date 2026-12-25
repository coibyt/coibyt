import type { BusinessStatus } from "@prisma/client";

/** A salon's status on the admin pages. */
export const STATUS_COLORS: Record<BusinessStatus, string> = {
  APPROVED: "bg-sage-50 text-sage-500",
  PENDING: "bg-coral-50 text-coral-600",
  REJECTED: "bg-berry-50 text-berry-500",
  SUSPENDED: "bg-mist-100 text-ink-400",
};
export const STATUS_NAMES: Record<BusinessStatus, string> = {
  APPROVED: "Đang hoạt động",
  PENDING: "Chờ kích hoạt",
  REJECTED: "Bị từ chối",
  SUSPENDED: "Tạm ngưng",
};
