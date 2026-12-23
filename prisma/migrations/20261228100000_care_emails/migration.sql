-- Aftercare emails and automatic "book again" reminders (src/lib/care).
ALTER TABLE `Business` ADD COLUMN `aftercareOn` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `rebookAutoOn` BOOLEAN NULL,
    ADD COLUMN `careSettings` JSON NULL;
ALTER TABLE `Service` ADD COLUMN `careKind` VARCHAR(20) NULL;
ALTER TABLE `Booking` ADD COLUMN `locale` VARCHAR(8) NULL,
    ADD COLUMN `careCheckedAt` DATETIME(3) NULL,
    ADD COLUMN `aftercareSentAt` DATETIME(3) NULL;
