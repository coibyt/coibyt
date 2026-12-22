-- Share with friends: a trial for invited people, a start day, and points from approved income
-- reports (owner, 2026-12-22). New columns only.
ALTER TABLE `ShareProgram` ADD COLUMN `trial` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `testers` JSON NULL,
    ADD COLUMN `startsOn` VARCHAR(10) NULL,
    ADD COLUMN `byReport` BOOLEAN NULL;
ALTER TABLE `SharePoint` ADD COLUMN `trial` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `byReport` BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE `ShareGift` ADD COLUMN `trial` BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE `Booking` ADD COLUMN `shareTrial` BOOLEAN NOT NULL DEFAULT false;
