-- The customer a warranty fix (personal time of kind WARRANTY) was for, so the
-- customer's history can count their warranty visits. Additive only.

-- AlterTable
ALTER TABLE `StaffTimeOff`
    ADD COLUMN `customerId` VARCHAR(191) NULL,
    ADD COLUMN `customerName` VARCHAR(191) NULL,
    ADD COLUMN `customerPhone` VARCHAR(40) NULL,
    ADD COLUMN `customerEmail` VARCHAR(191) NULL;

-- CreateIndex
CREATE INDEX `StaffTimeOff_customerId_idx` ON `StaffTimeOff`(`customerId`);
