/** The OwnerStart tables, created by the app itself the first time they are needed
 * (like the Academy tables, src/lib/academy/setup.ts). Additive and idempotent:
 * the same SQL as prisma/migrations/20261229090000_owner_start and 20261229100000_owner_start_mail. */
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

const MAIL_SQL = `CREATE TABLE IF NOT EXISTS \`OwnerStartMail\` (
    \`userId\` VARCHAR(191) NOT NULL,
    \`topic\` VARCHAR(40) NOT NULL,
    \`sentAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    PRIMARY KEY (\`userId\`, \`topic\`),
    CONSTRAINT \`OwnerStartMail_userId_fkey\` FOREIGN KEY (\`userId\`) REFERENCES \`User\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`;

let ready: Promise<boolean> | null = null;

/** True once the tables exist; a failure is retried on the next call. */
export function ensureOwnerStart(): Promise<boolean> {
  ready ??= prisma
    .$executeRawUnsafe(SQL)
    .then(() => prisma.$executeRawUnsafe(MAIL_SQL))
    .then(
    () => true,
    (err) => {
      console.error("[owner-start] creating the table failed", err);
      ready = null;
      return false;
    },
  );
  return ready;
}

/** Whether this owner gets the daily how-to emails. */
export async function getsDailyVideos(userId: string) {
  if (!(await ensureOwnerStart())) return false;
  return !!(await prisma.ownerStart.findFirst({
    where: { userId, stoppedAt: null, user: { marketingOptOut: false } },
    select: { userId: true },
  }));
}
