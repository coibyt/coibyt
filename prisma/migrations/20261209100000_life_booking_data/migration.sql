-- VaraaAi Life (docs/LIFE-PLAN.md): booking data for restaurants, courts and
-- rooms, pet hotels, group classes and at-home services. Additive only: every
-- new column is nullable or has a default that keeps beauty bookings as they are.

ALTER TABLE `Business` ADD COLUMN `vertical` ENUM('BEAUTY', 'DINING', 'COURTS', 'PET_HOTEL', 'CLASSES', 'AT_HOME') NOT NULL DEFAULT 'BEAUTY';

ALTER TABLE `Service`
    ADD COLUMN `bookingMode` ENUM('STAFF', 'PARTY', 'RESOURCE', 'STAY', 'CLASS') NOT NULL DEFAULT 'STAFF',
    ADD COLUMN `capacity` INTEGER NULL,
    ADD COLUMN `maxPartySize` INTEGER NULL,
    ADD COLUMN `atCustomerAddress` BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE `Booking`
    ADD COLUMN `partySize` INTEGER NULL,
    ADD COLUMN `resourceId` VARCHAR(191) NULL,
    ADD COLUMN `customerAddress` VARCHAR(300) NULL;

CREATE TABLE `Resource` (
    `id` VARCHAR(191) NOT NULL,
    `businessId` VARCHAR(191) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `kind` VARCHAR(16) NOT NULL DEFAULT 'OTHER',
    `capacity` INTEGER NOT NULL DEFAULT 1,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `active` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `Resource_businessId_idx`(`businessId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `ResourceService` (
    `resourceId` VARCHAR(191) NOT NULL,
    `serviceId` VARCHAR(191) NOT NULL,

    INDEX `ResourceService_serviceId_idx`(`serviceId`),
    PRIMARY KEY (`resourceId`, `serviceId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE INDEX `Booking_resourceId_startsAt_idx` ON `Booking`(`resourceId`, `startsAt`);

ALTER TABLE `Booking` ADD CONSTRAINT `Booking_resourceId_fkey` FOREIGN KEY (`resourceId`) REFERENCES `Resource`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE `Resource` ADD CONSTRAINT `Resource_businessId_fkey` FOREIGN KEY (`businessId`) REFERENCES `Business`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE `ResourceService` ADD CONSTRAINT `ResourceService_resourceId_fkey` FOREIGN KEY (`resourceId`) REFERENCES `Resource`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE `ResourceService` ADD CONSTRAINT `ResourceService_serviceId_fkey` FOREIGN KEY (`serviceId`) REFERENCES `Service`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
