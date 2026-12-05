CREATE TABLE `WikiAreaPost` (
    `id` VARCHAR(191) NOT NULL,
    `locale` VARCHAR(8) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `marketId` VARCHAR(32) NOT NULL,
    `service` VARCHAR(64) NOT NULL,
    `place` VARCHAR(64) NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `metaTitle` VARCHAR(255) NOT NULL,
    `description` VARCHAR(400) NOT NULL,
    `body` JSON NOT NULL,
    `position` INTEGER NOT NULL DEFAULT 0,
    `publishAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `WikiAreaPost_locale_slug_key`(`locale`, `slug`),
    INDEX `WikiAreaPost_publishAt_idx`(`publishAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
