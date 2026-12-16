-- The prize wheel on a salon's own website (Pro plan). New tables only.
CREATE TABLE `SalonGame` (
    `businessId` VARCHAR(191) NOT NULL,
    `on` BOOLEAN NOT NULL DEFAULT false,
    `config` TEXT NOT NULL,
    `updatedAt` DATETIME(3) NOT NULL,
    PRIMARY KEY (`businessId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `SalonGameEntry` (
    `id` VARCHAR(191) NOT NULL,
    `businessId` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `emailKey` VARCHAR(191) NOT NULL,
    `name` VARCHAR(80) NULL,
    `locale` VARCHAR(8) NOT NULL DEFAULT 'en',
    `marketingOk` BOOLEAN NOT NULL DEFAULT false,
    `prizeId` VARCHAR(40) NOT NULL,
    `prize` VARCHAR(190) NOT NULL,
    `code` VARCHAR(24) NULL,
    `expiresAt` DATETIME(3) NULL,
    `usedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX `SalonGameEntry_code_key`(`code`),
    UNIQUE INDEX `SalonGameEntry_businessId_emailKey_key`(`businessId`, `emailKey`),
    INDEX `SalonGameEntry_businessId_createdAt_idx`(`businessId`, `createdAt`),
    INDEX `SalonGameEntry_businessId_prizeId_idx`(`businessId`, `prizeId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `SalonGame` ADD CONSTRAINT `SalonGame_businessId_fkey` FOREIGN KEY (`businessId`) REFERENCES `Business`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE `SalonGameEntry` ADD CONSTRAINT `SalonGameEntry_businessId_fkey` FOREIGN KEY (`businessId`) REFERENCES `Business`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
