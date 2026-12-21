-- Loyalty card: tickets from approved income reports, and reward codes (owner, 2026-12-21).
-- New columns and a new table only.
ALTER TABLE `LoyaltyScan` ADD COLUMN `bookingId` VARCHAR(191) NULL;
CREATE UNIQUE INDEX `LoyaltyScan_bookingId_key` ON `LoyaltyScan`(`bookingId`);

CREATE TABLE `LoyaltyVoucher` (
    `id` VARCHAR(191) NOT NULL,
    `cardId` VARCHAR(191) NOT NULL,
    `businessId` VARCHAR(191) NOT NULL,
    `code` VARCHAR(16) NOT NULL,
    `percent` INTEGER NOT NULL,
    `expiresAt` DATETIME(3) NOT NULL,
    `giftedToEmail` VARCHAR(191) NULL,
    `giftedToName` VARCHAR(191) NULL,
    `giftedAt` DATETIME(3) NULL,
    `bookingId` VARCHAR(191) NULL,
    `usedAt` DATETIME(3) NULL,
    `usedByEmail` VARCHAR(191) NULL,
    `usedByName` VARCHAR(191) NULL,
    `discountCents` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX `LoyaltyVoucher_code_key`(`code`),
    INDEX `LoyaltyVoucher_cardId_idx`(`cardId`),
    INDEX `LoyaltyVoucher_bookingId_idx`(`bookingId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `LoyaltyVoucher` ADD CONSTRAINT `LoyaltyVoucher_cardId_fkey` FOREIGN KEY (`cardId`) REFERENCES `LoyaltyCard`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
