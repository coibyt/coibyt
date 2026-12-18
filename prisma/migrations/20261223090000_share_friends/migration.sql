-- Share with friends (owner, 2026-12-18). New columns and new tables only.
ALTER TABLE `Booking`
    ADD COLUMN `shareCodeId` VARCHAR(191) NULL,
    ADD COLUMN `shareSharerPercent` INTEGER NULL,
    ADD COLUMN `shareDiscountCents` INTEGER NULL,
    ADD COLUMN `sharePointsCents` INTEGER NULL,
    ADD COLUMN `shareGiftId` VARCHAR(191) NULL,
    ADD COLUMN `shareRewardAt` DATETIME(3) NULL;

CREATE TABLE `ShareProgram` (
    `businessId` VARCHAR(191) NOT NULL,
    `on` BOOLEAN NOT NULL DEFAULT false,
    `totalPercent` INTEGER NOT NULL DEFAULT 15,
    `friendMin` INTEGER NOT NULL DEFAULT 5,
    `friendDefault` INTEGER NOT NULL DEFAULT 10,
    `allowSplit` BOOLEAN NOT NULL DEFAULT true,
    `repeatPercent` DOUBLE NOT NULL DEFAULT 1,
    `repeatMonths` INTEGER NOT NULL DEFAULT 12,
    `updatedAt` DATETIME(3) NOT NULL,
    PRIMARY KEY (`businessId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `ShareCode` (
    `id` VARCHAR(191) NOT NULL,
    `businessId` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `code` VARCHAR(16) NOT NULL,
    `linkKey` VARCHAR(16) NOT NULL,
    `sharerPercent` INTEGER NULL,
    `oldCode` VARCHAR(16) NULL,
    `oldCodeUntil` DATETIME(3) NULL,
    `renames` INTEGER NOT NULL DEFAULT 0,
    `clicks` INTEGER NOT NULL DEFAULT 0,
    `reportEmails` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX `ShareCode_code_key`(`code`),
    UNIQUE INDEX `ShareCode_linkKey_key`(`linkKey`),
    UNIQUE INDEX `ShareCode_oldCode_key`(`oldCode`),
    UNIQUE INDEX `ShareCode_businessId_userId_key`(`businessId`, `userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `ShareFriend` (
    `id` VARCHAR(191) NOT NULL,
    `businessId` VARCHAR(191) NOT NULL,
    `shareCodeId` VARCHAR(191) NOT NULL,
    `friendUserId` VARCHAR(191) NOT NULL,
    `firstBookingId` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX `ShareFriend_firstBookingId_key`(`firstBookingId`),
    UNIQUE INDEX `ShareFriend_businessId_friendUserId_key`(`businessId`, `friendUserId`),
    INDEX `ShareFriend_shareCodeId_idx`(`shareCodeId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `SharePoint` (
    `id` VARCHAR(191) NOT NULL,
    `businessId` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `amountCents` INTEGER NOT NULL,
    `kind` VARCHAR(12) NOT NULL,
    `bookingId` VARCHAR(191) NULL,
    `giftId` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    INDEX `SharePoint_businessId_userId_idx`(`businessId`, `userId`),
    INDEX `SharePoint_bookingId_idx`(`bookingId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `ShareGift` (
    `id` VARCHAR(191) NOT NULL,
    `businessId` VARCHAR(191) NOT NULL,
    `fromUserId` VARCHAR(191) NOT NULL,
    `code` VARCHAR(16) NOT NULL,
    `amountCents` INTEGER NOT NULL,
    `toName` VARCHAR(80) NULL,
    `cancelledAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX `ShareGift_code_key`(`code`),
    INDEX `ShareGift_businessId_fromUserId_idx`(`businessId`, `fromUserId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
