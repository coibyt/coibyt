-- Which daily email topics each salon owner has had. The app also creates this table itself (src/lib/owner-start/setup.ts).
CREATE TABLE IF NOT EXISTS `OwnerStartMail` (
    `userId` VARCHAR(191) NOT NULL,
    `topic` VARCHAR(40) NOT NULL,
    `sentAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    PRIMARY KEY (`userId`, `topic`),
    CONSTRAINT `OwnerStartMail_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
