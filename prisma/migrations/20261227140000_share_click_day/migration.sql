-- Share with friends: how often a sharer's link was opened, per day (ShareCode.clicks stays the total).
CREATE TABLE `ShareClickDay` (
  `shareCodeId` VARCHAR(191) NOT NULL,
  `day` VARCHAR(10) NOT NULL,
  `opens` INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (`shareCodeId`, `day`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
