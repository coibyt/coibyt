-- Estate: self-serve projects (plan, publish flag) and their images.
ALTER TABLE `EstateProject`
  ADD COLUMN `planUntil` DATETIME(3) NULL,
  ADD COLUMN `planPaid` BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN `published` BOOLEAN NOT NULL DEFAULT true;

CREATE TABLE `EstateImage` (
  `id` VARCHAR(191) NOT NULL,
  `projectId` VARCHAR(191) NOT NULL,
  `kind` VARCHAR(20) NOT NULL,
  `imageData` LONGBLOB NOT NULL,
  `imageMimeType` VARCHAR(40) NOT NULL,
  `width` INTEGER NOT NULL DEFAULT 0,
  `height` INTEGER NOT NULL DEFAULT 0,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  INDEX `EstateImage_projectId_idx`(`projectId`),
  PRIMARY KEY (`id`),
  CONSTRAINT `EstateImage_projectId_fkey` FOREIGN KEY (`projectId`) REFERENCES `EstateProject`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
