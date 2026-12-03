-- Visitors' reviews of salons in the directory, the replies to them, and
-- review photos. Additive only.

-- CreateTable
CREATE TABLE `ListingReview` (
    `id` VARCHAR(191) NOT NULL,
    `listingId` VARCHAR(100) NOT NULL,
    `parentId` VARCHAR(191) NULL,
    `nickname` VARCHAR(60) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `emailPublic` BOOLEAN NOT NULL DEFAULT false,
    `rating` INTEGER NULL,
    `comment` TEXT NULL,
    `month` VARCHAR(7) NULL,
    `status` VARCHAR(10) NOT NULL DEFAULT 'PENDING',
    `flaggedAt` DATETIME(3) NULL,
    `checkedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `ListingReview_listingId_email_month_key`(`listingId`, `email`, `month`),
    INDEX `ListingReview_listingId_status_idx`(`listingId`, `status`),
    INDEX `ListingReview_status_createdAt_idx`(`status`, `createdAt`),
    INDEX `ListingReview_parentId_idx`(`parentId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ListingReviewPhoto` (
    `id` VARCHAR(191) NOT NULL,
    `reviewId` VARCHAR(191) NOT NULL,
    `data` MEDIUMBLOB NOT NULL,

    INDEX `ListingReviewPhoto_reviewId_idx`(`reviewId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `ListingReview` ADD CONSTRAINT `ListingReview_parentId_fkey` FOREIGN KEY (`parentId`) REFERENCES `ListingReview`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ListingReviewPhoto` ADD CONSTRAINT `ListingReviewPhoto_reviewId_fkey` FOREIGN KEY (`reviewId`) REFERENCES `ListingReview`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
