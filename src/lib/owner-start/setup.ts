/** The OwnerStart table, created by the app itself the first time it is needed
 * (like the Academy tables, src/lib/academy/setup.ts). Additive and idempotent:
 * the same SQL as prisma/migrations/20261229090000_owner_start. */
import { START_DAYS } from "@/lib/owner-start/lessons";
import { prisma } from "@/lib/prisma";

const SQL = `CREATE TABLE IF NOT EXISTS \`OwnerStart\` (
    \`userId\` VARCHAR(191) NOT NULL,
    \`via\` VARCHAR(20) NOT NULL,
    \`source\` VARCHAR(60) NOT NULL,
    \`medium\` VARCHAR(60) NULL,
    \`campaign\` VARCHAR(120) NULL,
    \`referrer\` VARCHAR(120) NULL,
    \`landing\` VARCHAR(190) NULL,
    \`emailsSent\` INTEGER NOT NULL DEFAULT 0,
    \`lastSentAt\` DATETIME(3) NULL,
    \`stoppedAt\` DATETIME(3) NULL,
    \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    INDEX \`OwnerStart_stoppedAt_emailsSent_idx\`(\`stoppedAt\`, \`emailsSent\`),
    PRIMARY KEY (\`userId\`),
    CONSTRAINT \`OwnerStart_userId_fkey\` FOREIGN KEY (\`userId\`) REFERENCES \`User\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`;

let ready: Promise<boolean> | null = null;

/** True once the table exists; a failure is retried on the next call. */
export function ensureOwnerStart(): Promise<boolean> {
  ready ??= prisma.$executeRawUnsafe(SQL).then(
    () => true,
    (err) => {
      console.error("[owner-start] creating the table failed", err);
      ready = null;
      return false;
    },
  );
  return ready;
}

/** Whether this owner is still being sent a video a day (salons from before the series are not). */
export async function getsDailyVideos(userId: string) {
  if (!(await ensureOwnerStart())) return false;
  return !!(await prisma.ownerStart.findFirst({
    where: { userId, stoppedAt: null, emailsSent: { lt: START_DAYS }, user: { marketingOptOut: false } },
    select: { userId: true },
  }));
}
