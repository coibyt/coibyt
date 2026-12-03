-- Directory reviews are shown at once, and can carry a sticker and a short
-- video (stored in pieces, like team media). Additive only.

-- AlterTable
ALTER TABLE `ListingReview` ADD COLUMN `sticker` VARCHAR(20) NULL,
    ALTER COLUMN `status` SET DEFAULT 'VISIBLE';

-- CreateTable
CREATE TABLE `ListingReviewVideo` (
    `id` VARCHAR(191) NOT NULL,
    `reviewId` VARCHAR(191) NULL,
    `mimeType` VARCHAR(40) NOT NULL,
    `size` INTEGER NOT NULL,
    `chunkSize` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `ListingReviewVideo_reviewId_key`(`reviewId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ListingReviewVideoChunk` (
    `videoId` VARCHAR(191) NOT NULL,
    `idx` INTEGER NOT NULL,
    `data` MEDIUMBLOB NOT NULL,

    PRIMARY KEY (`videoId`, `idx`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `ListingReviewVideo` ADD CONSTRAINT `ListingReviewVideo_reviewId_fkey` FOREIGN KEY (`reviewId`) REFERENCES `ListingReview`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ListingReviewVideoChunk` ADD CONSTRAINT `ListingReviewVideoChunk_videoId_fkey` FOREIGN KEY (`videoId`) REFERENCES `ListingReviewVideo`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
