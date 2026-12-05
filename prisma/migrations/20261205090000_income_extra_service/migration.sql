-- A visit with services by different staff: each extra service done by someone
-- other than the booking's own staff member gets its own income report. Additive only.
ALTER TABLE `StaffIncomeReport` ADD COLUMN `extraServiceId` VARCHAR(191) NULL;
CREATE UNIQUE INDEX `StaffIncomeReport_extraServiceId_key` ON `StaffIncomeReport`(`extraServiceId`);
