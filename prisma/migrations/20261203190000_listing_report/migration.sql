-- Visitors' "this salon has closed" reports from the salon directory, with an
-- optional photo. Additive only.

-- CreateTable
CREATE TABLE `ListingReport` (
    `id` VARCHAR(191) NOT NULL,
    `listingId` VARCHAR(100) NOT NULL,
    `photo` MEDIUMBLOB NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `handledAt` DATETIME(3) NULL,

    INDEX `ListingReport_handledAt_createdAt_idx`(`handledAt`, `createdAt`),
    INDEX `ListingReport_listingId_idx`(`listingId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
