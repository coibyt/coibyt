-- Estate (estate.varaaai.com): real-estate inventory and launch portal.
CREATE TABLE `EstateProject` (
  `id` VARCHAR(191) NOT NULL,
  `slug` VARCHAR(100) NOT NULL,
  `name` VARCHAR(160) NOT NULL,
  `isDemo` BOOLEAN NOT NULL DEFAULT false,
  `data` LONGTEXT NOT NULL,
  `resetAt` DATETIME(3) NULL,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` DATETIME(3) NOT NULL,
  UNIQUE INDEX `EstateProject_slug_key`(`slug`),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `EstateLot` (
  `id` VARCHAR(191) NOT NULL,
  `projectId` VARCHAR(191) NOT NULL,
  `code` VARCHAR(20) NOT NULL,
  `zone` VARCHAR(20) NOT NULL,
  `block` VARCHAR(20) NOT NULL,
  `kind` VARCHAR(20) NOT NULL,
  `shape` VARCHAR(200) NOT NULL,
  `area` DOUBLE NOT NULL,
  `frontage` DOUBLE NOT NULL,
  `depth` DOUBLE NOT NULL,
  `facing` VARCHAR(4) NOT NULL,
  `corner` BOOLEAN NOT NULL DEFAULT false,
  `price` BIGINT NOT NULL,
  `status` VARCHAR(12) NOT NULL DEFAULT 'AVAILABLE',
  `holdUntil` DATETIME(3) NULL,
  `salesId` VARCHAR(60) NULL,
  `salesName` VARCHAR(80) NULL,
  `customerName` VARCHAR(120) NULL,
  `customerPhone` VARCHAR(20) NULL,
  `customerIdNo` VARCHAR(20) NULL,
  `customerAddress` VARCHAR(200) NULL,
  `soldAt` DATETIME(3) NULL,
  `updatedAt` DATETIME(3) NOT NULL,
  UNIQUE INDEX `EstateLot_projectId_code_key`(`projectId`, `code`),
  INDEX `EstateLot_projectId_status_idx`(`projectId`, `status`),
  PRIMARY KEY (`id`),
  CONSTRAINT `EstateLot_projectId_fkey` FOREIGN KEY (`projectId`) REFERENCES `EstateProject`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `EstateReceipt` (
  `id` VARCHAR(191) NOT NULL,
  `lotId` VARCHAR(191) NOT NULL,
  `imageData` LONGBLOB NOT NULL,
  `imageMimeType` VARCHAR(40) NOT NULL,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  INDEX `EstateReceipt_lotId_idx`(`lotId`),
  PRIMARY KEY (`id`),
  CONSTRAINT `EstateReceipt_lotId_fkey` FOREIGN KEY (`lotId`) REFERENCES `EstateLot`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `EstateEvent` (
  `id` VARCHAR(191) NOT NULL,
  `projectId` VARCHAR(191) NOT NULL,
  `lotCode` VARCHAR(20) NULL,
  `type` VARCHAR(20) NOT NULL,
  `actor` VARCHAR(80) NOT NULL,
  `detail` VARCHAR(200) NULL,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  INDEX `EstateEvent_projectId_createdAt_idx`(`projectId`, `createdAt`),
  PRIMARY KEY (`id`),
  CONSTRAINT `EstateEvent_projectId_fkey` FOREIGN KEY (`projectId`) REFERENCES `EstateProject`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `EstateMember` (
  `id` VARCHAR(191) NOT NULL,
  `projectId` VARCHAR(191) NOT NULL,
  `userId` VARCHAR(191) NOT NULL,
  `role` VARCHAR(12) NOT NULL,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE INDEX `EstateMember_projectId_userId_key`(`projectId`, `userId`),
  PRIMARY KEY (`id`),
  CONSTRAINT `EstateMember_projectId_fkey` FOREIGN KEY (`projectId`) REFERENCES `EstateProject`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
