-- VaraaAi Life group classes: waitlist for full sessions. New table only.
CREATE TABLE `ClassWaitlist` (
    `id` VARCHAR(191) NOT NULL,
    `businessId` VARCHAR(191) NOT NULL,
    `serviceId` VARCHAR(191) NOT NULL,
    `startsAt` DATETIME(3) NOT NULL,
    `userId` VARCHAR(191) NULL,
    `name` VARCHAR(120) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `phone` VARCHAR(30) NULL,
    `places` INTEGER NOT NULL DEFAULT 1,
    `locale` VARCHAR(5) NOT NULL DEFAULT 'en',
    `token` VARCHAR(64) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `notifiedAt` DATETIME(3) NULL,
    `bookedAt` DATETIME(3) NULL,
    `leftAt` DATETIME(3) NULL,

    UNIQUE INDEX `ClassWaitlist_token_key`(`token`),
    INDEX `ClassWaitlist_serviceId_startsAt_idx`(`serviceId`, `startsAt`),
    INDEX `ClassWaitlist_businessId_idx`(`businessId`),
    INDEX `ClassWaitlist_email_idx`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `ClassWaitlist` ADD CONSTRAINT `ClassWaitlist_businessId_fkey` FOREIGN KEY (`businessId`) REFERENCES `Business`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `ClassWaitlist` ADD CONSTRAINT `ClassWaitlist_serviceId_fkey` FOREIGN KEY (`serviceId`) REFERENCES `Service`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

