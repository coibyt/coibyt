/** The ListingClaim table, created by the app itself the first time it is needed
 * (like OwnerStart, src/lib/owner-start/setup.ts). Additive and idempotent: the
 * same SQL as prisma/migrations/20261230090000_listing_claim. */
import { prisma } from "@/lib/prisma";

const SQL = `CREATE TABLE IF NOT EXISTS \`ListingClaim\` (
    \`id\` VARCHAR(191) NOT NULL,
    \`token\` VARCHAR(64) NOT NULL,
    \`listingId\` VARCHAR(100) NOT NULL,
    \`approvedFor\` VARCHAR(100) NULL,
    \`name\` VARCHAR(80) NOT NULL,
    \`role\` VARCHAR(10) NOT NULL,
    \`email\` VARCHAR(191) NOT NULL,
    \`phone\` VARCHAR(40) NOT NULL,
    \`note\` TEXT NULL,
    \`locale\` VARCHAR(8) NOT NULL,
    \`proof\` MEDIUMBLOB NULL,
    \`proofType\` VARCHAR(40) NULL,
    \`status\` VARCHAR(10) NOT NULL DEFAULT 'NEW',
    \`confirmedAt\` DATETIME(3) NULL,
    \`question\` TEXT NULL,
    \`answer\` TEXT NULL,
    \`method\` VARCHAR(10) NULL,
    \`reason\` TEXT NULL,
    \`decidedAt\` DATETIME(3) NULL,
    \`businessId\` VARCHAR(191) NULL,
    \`linkedAt\` DATETIME(3) NULL,
    \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX \`ListingClaim_token_key\`(\`token\`),
    UNIQUE INDEX \`ListingClaim_approvedFor_key\`(\`approvedFor\`),
    UNIQUE INDEX \`ListingClaim_businessId_key\`(\`businessId\`),
    INDEX \`ListingClaim_listingId_idx\`(\`listingId\`),
    INDEX \`ListingClaim_status_createdAt_idx\`(\`status\`, \`createdAt\`),
    PRIMARY KEY (\`id\`),
    CONSTRAINT \`ListingClaim_businessId_fkey\` FOREIGN KEY (\`businessId\`) REFERENCES \`Business\`(\`id\`) ON DELETE SET NULL ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`;

let ready: Promise<boolean> | null = null;

/** True once the table exists; a failure is retried on the next call. */
export function ensureClaims(): Promise<boolean> {
  ready ??= prisma.$executeRawUnsafe(SQL).then(
    () => true,
    (err) => {
      console.error("[claims] creating the table failed", err);
      ready = null;
      return false;
    },
  );
  return ready;
}
