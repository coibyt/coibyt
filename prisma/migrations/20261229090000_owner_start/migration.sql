-- A new salon owner's source and daily how-to emails. The app also creates this table itself (src/lib/owner-start/setup.ts).
CREATE TABLE IF NOT EXISTS `OwnerStart` (
    `userId` VARCHAR(191) NOT NULL,
    `via` VARCHAR(20) NOT NULL,
    `source` VARCHAR(60) NOT NULL,
    `medium` VARCHAR(60) NULL,
    `campaign` VARCHAR(120) NULL,
    `referrer` VARCHAR(120) NULL,
    `landing` VARCHAR(190) NULL,
    `emailsSent` INTEGER NOT NULL DEFAULT 0,
    `lastSentAt` DATETIME(3) NULL,
    `stoppedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    INDEX `OwnerStart_stoppedAt_emailsSent_idx`(`stoppedAt`, `emailsSent`),
    PRIMARY KEY (`userId`),
    CONSTRAINT `OwnerStart_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
