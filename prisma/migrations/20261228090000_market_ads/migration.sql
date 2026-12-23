-- Salon Market (/market): free ads for jobs, salon transfers and used items.
CREATE TABLE `MarketAd` (
    `id` VARCHAR(191) NOT NULL,
    `kind` VARCHAR(8) NOT NULL,
    `intent` VARCHAR(10) NOT NULL,
    `trade` VARCHAR(10) NOT NULL,
    `country` VARCHAR(2) NOT NULL,
    `city` VARCHAR(80) NOT NULL,
    `title` VARCHAR(120) NOT NULL,
    `body` TEXT NOT NULL,
    `price` VARCHAR(80) NULL,
    `salonName` VARCHAR(120) NULL,
    `contactName` VARCHAR(80) NOT NULL,
    `phone` VARCHAR(40) NULL,
    `email` VARCHAR(191) NOT NULL,
    `showEmail` BOOLEAN NOT NULL DEFAULT false,
    `lang` VARCHAR(8) NOT NULL,
    `status` VARCHAR(10) NOT NULL DEFAULT 'PENDING',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    `publishedAt` DATETIME(3) NULL,
    `expiresAt` DATETIME(3) NULL,
    `flaggedAt` DATETIME(3) NULL,

    INDEX `MarketAd_status_expiresAt_idx`(`status`, `expiresAt`),
    INDEX `MarketAd_email_createdAt_idx`(`email`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `MarketAdPhoto` (
    `id` VARCHAR(191) NOT NULL,
    `adId` VARCHAR(191) NOT NULL,
    `sort` INTEGER NOT NULL DEFAULT 0,
    `data` MEDIUMBLOB NOT NULL,

    INDEX `MarketAdPhoto_adId_sort_idx`(`adId`, `sort`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `MarketAdPhoto` ADD CONSTRAINT `MarketAdPhoto_adId_fkey` FOREIGN KEY (`adId`) REFERENCES `MarketAd`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
