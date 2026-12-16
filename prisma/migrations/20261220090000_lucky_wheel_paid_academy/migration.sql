-- Lucky wheel, referrals and paid Academy courses. New tables only.
CREATE TABLE `WheelPlayer` (
    `id` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `emailKey` VARCHAR(191) NOT NULL,
    `locale` VARCHAR(8) NOT NULL DEFAULT 'fi',
    `token` VARCHAR(64) NOT NULL,
    `code` VARCHAR(24) NOT NULL,
    `refCode` VARCHAR(16) NOT NULL,
    `displayName` VARCHAR(40) NULL,
    `confirmedAt` DATETIME(3) NULL,
    `marketingOk` BOOLEAN NOT NULL DEFAULT false,
    `marketingAt` DATETIME(3) NULL,
    `spinsLeft` INTEGER NOT NULL DEFAULT 1,
    `playedAt` DATETIME(3) NULL,
    `deviceId` VARCHAR(64) NULL,
    `ipHash` VARCHAR(64) NULL,
    `page` VARCHAR(190) NULL,
    `referredById` VARCHAR(191) NULL,
    `countedAt` DATETIME(3) NULL,
    `notCounted` VARCHAR(24) NULL,
    `inviteSentAt` DATETIME(3) NULL,
    `blocked` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX `WheelPlayer_email_key`(`email`),
    UNIQUE INDEX `WheelPlayer_emailKey_key`(`emailKey`),
    UNIQUE INDEX `WheelPlayer_token_key`(`token`),
    UNIQUE INDEX `WheelPlayer_code_key`(`code`),
    UNIQUE INDEX `WheelPlayer_refCode_key`(`refCode`),
    INDEX `WheelPlayer_referredById_countedAt_idx`(`referredById`, `countedAt`),
    INDEX `WheelPlayer_deviceId_idx`(`deviceId`),
    INDEX `WheelPlayer_playedAt_idx`(`playedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `WheelSpin` (
    `id` VARCHAR(191) NOT NULL,
    `playerId` VARCHAR(191) NOT NULL,
    `prizeId` VARCHAR(40) NOT NULL,
    `kind` VARCHAR(16) NOT NULL,
    `name` VARCHAR(190) NOT NULL,
    `valueCents` INTEGER NOT NULL DEFAULT 0,
    `rewardCode` VARCHAR(40) NULL,
    `paidAt` DATETIME(3) NULL,
    `note` VARCHAR(500) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    INDEX `WheelSpin_playerId_idx`(`playerId`),
    INDEX `WheelSpin_prizeId_idx`(`prizeId`),
    PRIMARY KEY (`id`),
    CONSTRAINT `WheelSpin_playerId_fkey` FOREIGN KEY (`playerId`) REFERENCES `WheelPlayer`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `WheelPrizeCount` (
    `prizeId` VARCHAR(40) NOT NULL,
    `won` INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (`prizeId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `CourseGrant` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `courseId` VARCHAR(40) NOT NULL,
    `source` VARCHAR(16) NOT NULL,
    `expiresAt` DATETIME(3) NULL,
    `amountCents` INTEGER NULL,
    `currency` VARCHAR(3) NULL,
    `sourceRef` VARCHAR(190) NOT NULL,
    `note` VARCHAR(190) NULL,
    `revokedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX `CourseGrant_sourceRef_key`(`sourceRef`),
    INDEX `CourseGrant_userId_idx`(`userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `CourseCode` (
    `id` VARCHAR(191) NOT NULL,
    `code` VARCHAR(40) NOT NULL,
    `courseId` VARCHAR(40) NOT NULL DEFAULT 'any',
    `percentOff` INTEGER NOT NULL DEFAULT 100,
    `months` INTEGER NULL,
    `maxUses` INTEGER NOT NULL DEFAULT 1,
    `uses` INTEGER NOT NULL DEFAULT 0,
    `expiresAt` DATETIME(3) NULL,
    `active` BOOLEAN NOT NULL DEFAULT true,
    `note` VARCHAR(190) NULL,
    `sourceRef` VARCHAR(190) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX `CourseCode_code_key`(`code`),
    UNIQUE INDEX `CourseCode_sourceRef_key`(`sourceRef`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
