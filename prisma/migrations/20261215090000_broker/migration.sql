-- VaraaAi Estate · Agency: brokerage listings, leads, deals (new tables only).
-- CreateTable
CREATE TABLE `BrokerFirm` (
    `id` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(100) NOT NULL,
    `name` VARCHAR(160) NOT NULL,
    `isDemo` BOOLEAN NOT NULL DEFAULT false,
    `settings` TEXT NOT NULL,
    `resetAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `BrokerFirm_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BrokerMember` (
    `id` VARCHAR(191) NOT NULL,
    `firmId` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NULL,
    `name` VARCHAR(80) NOT NULL,
    `phone` VARCHAR(20) NOT NULL,
    `role` VARCHAR(12) NOT NULL,
    `team` VARCHAR(40) NOT NULL DEFAULT '',
    `photo` VARCHAR(200) NULL,
    `active` BOOLEAN NOT NULL DEFAULT true,
    `lastLeadAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `BrokerMember_firmId_idx`(`firmId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BrokerListing` (
    `id` VARCHAR(191) NOT NULL,
    `firmId` VARCHAR(191) NOT NULL,
    `code` VARCHAR(20) NOT NULL,
    `status` VARCHAR(12) NOT NULL DEFAULT 'PENDING',
    `deal` VARCHAR(6) NOT NULL DEFAULT 'SALE',
    `kind` VARCHAR(12) NOT NULL,
    `title` VARCHAR(160) NOT NULL,
    `description` TEXT NOT NULL,
    `houseNo` VARCHAR(60) NOT NULL DEFAULT '',
    `street` VARCHAR(120) NOT NULL,
    `ward` VARCHAR(80) NOT NULL DEFAULT '',
    `district` VARCHAR(80) NOT NULL,
    `city` VARCHAR(80) NOT NULL,
    `lat` DOUBLE NULL,
    `lng` DOUBLE NULL,
    `area` DOUBLE NOT NULL,
    `floors` INTEGER NOT NULL DEFAULT 1,
    `bedrooms` INTEGER NOT NULL DEFAULT 0,
    `bathrooms` INTEGER NOT NULL DEFAULT 0,
    `facing` VARCHAR(4) NOT NULL DEFAULT '',
    `frontage` DOUBLE NULL,
    `alley` DOUBLE NULL,
    `legal` VARCHAR(12) NOT NULL DEFAULT 'SO_HONG',
    `bookNo` VARCHAR(40) NOT NULL DEFAULT '',
    `price` BIGINT NOT NULL,
    `minPrice` BIGINT NULL,
    `feePct` DOUBLE NOT NULL DEFAULT 2,
    `ownerName` VARCHAR(120) NOT NULL,
    `ownerPhone` VARCHAR(20) NOT NULL,
    `sourceId` VARCHAR(191) NOT NULL,
    `holdUntil` DATETIME(3) NULL,
    `approvedAt` DATETIME(3) NULL,
    `approvedBy` VARCHAR(80) NULL,
    `rejectNote` VARCHAR(300) NULL,
    `bonus` BIGINT NOT NULL DEFAULT 0,
    `bonusPaidAt` DATETIME(3) NULL,
    `checkedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `dupOf` VARCHAR(20) NULL,
    `featured` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `BrokerListing_firmId_status_idx`(`firmId`, `status`),
    INDEX `BrokerListing_firmId_ownerPhone_idx`(`firmId`, `ownerPhone`),
    UNIQUE INDEX `BrokerListing_firmId_code_key`(`firmId`, `code`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BrokerImage` (
    `id` VARCHAR(191) NOT NULL,
    `listingId` VARCHAR(191) NOT NULL,
    `kind` VARCHAR(10) NOT NULL,
    `url` VARCHAR(200) NULL,
    `imageData` LONGBLOB NULL,
    `imageMimeType` VARCHAR(40) NULL,
    `takenLat` DOUBLE NULL,
    `takenLng` DOUBLE NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `BrokerImage_listingId_kind_idx`(`listingId`, `kind`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BrokerLead` (
    `id` VARCHAR(191) NOT NULL,
    `firmId` VARCHAR(191) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `phone` VARCHAR(20) NOT NULL,
    `need` TEXT NOT NULL DEFAULT '',
    `listingId` VARCHAR(191) NULL,
    `source` VARCHAR(12) NOT NULL DEFAULT 'WEB',
    `memberId` VARCHAR(191) NULL,
    `assignedAt` DATETIME(3) NULL,
    `calledAt` DATETIME(3) NULL,
    `status` VARCHAR(10) NOT NULL DEFAULT 'NEW',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `BrokerLead_firmId_status_idx`(`firmId`, `status`),
    INDEX `BrokerLead_firmId_memberId_idx`(`firmId`, `memberId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BrokerDeal` (
    `id` VARCHAR(191) NOT NULL,
    `firmId` VARCHAR(191) NOT NULL,
    `listingId` VARCHAR(191) NOT NULL,
    `leadId` VARCHAR(191) NULL,
    `buyerName` VARCHAR(120) NOT NULL DEFAULT '',
    `price` BIGINT NOT NULL,
    `fee` BIGINT NOT NULL,
    `splits` TEXT NOT NULL,
    `status` VARCHAR(8) NOT NULL DEFAULT 'PENDING',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `earnedAt` DATETIME(3) NULL,
    `paidAt` DATETIME(3) NULL,

    INDEX `BrokerDeal_firmId_status_idx`(`firmId`, `status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BrokerLog` (
    `id` VARCHAR(191) NOT NULL,
    `firmId` VARCHAR(191) NOT NULL,
    `listingId` VARCHAR(191) NULL,
    `leadId` VARCHAR(191) NULL,
    `actor` VARCHAR(80) NOT NULL,
    `type` VARCHAR(16) NOT NULL,
    `detail` VARCHAR(500) NOT NULL DEFAULT '',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `BrokerLog_firmId_createdAt_idx`(`firmId`, `createdAt`),
    INDEX `BrokerLog_listingId_idx`(`listingId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `BrokerMember` ADD CONSTRAINT `BrokerMember_firmId_fkey` FOREIGN KEY (`firmId`) REFERENCES `BrokerFirm`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BrokerListing` ADD CONSTRAINT `BrokerListing_firmId_fkey` FOREIGN KEY (`firmId`) REFERENCES `BrokerFirm`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BrokerImage` ADD CONSTRAINT `BrokerImage_listingId_fkey` FOREIGN KEY (`listingId`) REFERENCES `BrokerListing`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BrokerLead` ADD CONSTRAINT `BrokerLead_firmId_fkey` FOREIGN KEY (`firmId`) REFERENCES `BrokerFirm`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BrokerDeal` ADD CONSTRAINT `BrokerDeal_firmId_fkey` FOREIGN KEY (`firmId`) REFERENCES `BrokerFirm`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BrokerLog` ADD CONSTRAINT `BrokerLog_firmId_fkey` FOREIGN KEY (`firmId`) REFERENCES `BrokerFirm`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

