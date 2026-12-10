-- Weekly staff schedule: staff send next week's hours, the owner approves (additive only).
ALTER TABLE `Business` ADD COLUMN `weeklyScheduleOn` BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE `StaffWeekSchedule` (
    `id` VARCHAR(191) NOT NULL,
    `ownerId` VARCHAR(191) NOT NULL,
    `businessId` VARCHAR(191) NOT NULL,
    `staffId` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `weekStart` VARCHAR(10) NOT NULL,
    `status` VARCHAR(12) NOT NULL,
    `days` JSON NULL,
    `previous` JSON NULL,
    `note` VARCHAR(500) NULL,
    `ownerNote` VARCHAR(500) NULL,
    `askedAt` DATETIME(3) NULL,
    `remindedAt` DATETIME(3) NULL,
    `sentAt` DATETIME(3) NULL,
    `decidedAt` DATETIME(3) NULL,
    `decidedById` VARCHAR(191) NULL,
    `staffSeenAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `StaffWeekSchedule_staffId_weekStart_key`(`staffId`, `weekStart`),
    INDEX `StaffWeekSchedule_ownerId_status_idx`(`ownerId`, `status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
