-- Self-serve website plan: free first year with a gift code from an ad,
-- 500k VND a year after. Null planUntil = website made before the plan (unaffected).
ALTER TABLE `LandingPage` ADD COLUMN `planUntil` DATETIME(3) NULL,
    ADD COLUMN `planCode` VARCHAR(40) NULL;

CREATE TABLE `WebsiteGiftCode` (
    `id` VARCHAR(191) NOT NULL,
    `code` VARCHAR(40) NOT NULL,
    `months` INTEGER NOT NULL DEFAULT 12,
    `maxUses` INTEGER NULL,
    `uses` INTEGER NOT NULL DEFAULT 0,
    `expiresAt` DATETIME(3) NULL,
    `active` BOOLEAN NOT NULL DEFAULT true,
    `note` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `WebsiteGiftCode_code_key`(`code`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
