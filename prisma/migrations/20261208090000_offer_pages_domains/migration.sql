-- Ad landing pages ("trang ưu đãi"): one offer on one service, with its own
-- countdown, tracking pixels and booking form. Content is JSON keyed by
-- locale so a page can carry any number of languages.
CREATE TABLE `OfferPage` (
    `id` VARCHAR(191) NOT NULL,
    `businessId` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(80) NOT NULL,
    `published` BOOLEAN NOT NULL DEFAULT false,
    `template` VARCHAR(20) NOT NULL DEFAULT 'GENERAL',
    `theme` VARCHAR(20) NOT NULL DEFAULT 'ROSE',
    `serviceId` VARCHAR(191) NULL,
    `discountPercent` INTEGER NOT NULL DEFAULT 0,
    `endsAt` DATETIME(3) NULL,
    `defaultLocale` VARCHAR(8) NOT NULL DEFAULT 'vi',
    `content` JSON NOT NULL,
    `imageUrl` VARCHAR(255) NULL,
    `metaPixelId` VARCHAR(40) NULL,
    `tiktokPixelId` VARCHAR(40) NULL,
    `googleAdsId` VARCHAR(40) NULL,
    `googleAdsLabel` VARCHAR(80) NULL,
    `adSpendCents` INTEGER NOT NULL DEFAULT 0,
    `views` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `OfferPage_businessId_slug_key`(`businessId`, `slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `OfferPage` ADD CONSTRAINT `OfferPage_businessId_fkey` FOREIGN KEY (`businessId`) REFERENCES `Business`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- The photo a salon uploads for an offer (kept in the DB: deploys wipe public/uploads).
CREATE TABLE `OfferImage` (
    `id` VARCHAR(191) NOT NULL,
    `offerPageId` VARCHAR(191) NOT NULL,
    `data` LONGBLOB NOT NULL,
    `mimeType` VARCHAR(40) NOT NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `OfferImage_offerPageId_key`(`offerPageId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `OfferImage` ADD CONSTRAINT `OfferImage_offerPageId_fkey` FOREIGN KEY (`offerPageId`) REFERENCES `OfferPage`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- Which offer page a booking came from (no foreign key: deleting an offer keeps its bookings).
ALTER TABLE `Booking` ADD COLUMN `offerPageId` VARCHAR(191) NULL;
CREATE INDEX `Booking_offerPageId_idx` ON `Booking`(`offerPageId`);

-- A salon's own domain (mojabeauty.fi) pointing at its VaraaAi website.
CREATE TABLE `SiteDomain` (
    `id` VARCHAR(191) NOT NULL,
    `businessId` VARCHAR(191) NOT NULL,
    `hostname` VARCHAR(253) NOT NULL,
    `status` VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    `verifiedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `SiteDomain_hostname_key`(`hostname`),
    INDEX `SiteDomain_businessId_idx`(`businessId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `SiteDomain` ADD CONSTRAINT `SiteDomain_businessId_fkey` FOREIGN KEY (`businessId`) REFERENCES `Business`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- "Làm website hộ": a salon (or a visitor) asks VaraaAi to build its site.
-- While status is IN_PROGRESS a VaraaAi admin may edit that salon's website.
CREATE TABLE `WebsiteRequest` (
    `id` VARCHAR(191) NOT NULL,
    `businessId` VARCHAR(191) NULL,
    `package` VARCHAR(20) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `phone` VARCHAR(40) NULL,
    `salonName` VARCHAR(160) NOT NULL,
    `city` VARCHAR(120) NULL,
    `locale` VARCHAR(8) NOT NULL,
    `message` TEXT NULL,
    `status` VARCHAR(20) NOT NULL DEFAULT 'NEW',
    `adminNote` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `WebsiteRequest_businessId_idx`(`businessId`),
    INDEX `WebsiteRequest_status_idx`(`status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `WebsiteRequest` ADD CONSTRAINT `WebsiteRequest_businessId_fkey` FOREIGN KEY (`businessId`) REFERENCES `Business`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
