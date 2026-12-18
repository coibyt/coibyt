-- Invite friends on a salon's prize wheel (Moja Beauty, 2026-12-18). New columns and a new table only.
ALTER TABLE `SalonGameEntry`
    ADD COLUMN `refCode` VARCHAR(16) NULL,
    ADD COLUMN `referredById` VARCHAR(191) NULL,
    ADD COLUMN `countedAt` DATETIME(3) NULL;
CREATE UNIQUE INDEX `SalonGameEntry_refCode_key` ON `SalonGameEntry`(`refCode`);
CREATE INDEX `SalonGameEntry_referredById_idx` ON `SalonGameEntry`(`referredById`);

CREATE TABLE `SalonGameReward` (
    `id` VARCHAR(191) NOT NULL,
    `businessId` VARCHAR(191) NOT NULL,
    `entryId` VARCHAR(191) NOT NULL,
    `code` VARCHAR(24) NOT NULL,
    `percent` INTEGER NOT NULL,
    `expiresAt` DATETIME(3) NOT NULL,
    `usedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX `SalonGameReward_code_key`(`code`),
    INDEX `SalonGameReward_businessId_createdAt_idx`(`businessId`, `createdAt`),
    INDEX `SalonGameReward_entryId_idx`(`entryId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `SalonGameReward` ADD CONSTRAINT `SalonGameReward_businessId_fkey` FOREIGN KEY (`businessId`) REFERENCES `Business`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE `SalonGameReward` ADD CONSTRAINT `SalonGameReward_entryId_fkey` FOREIGN KEY (`entryId`) REFERENCES `SalonGameEntry`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
