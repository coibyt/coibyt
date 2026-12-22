-- Points gifts as real gift cards: a design, names, a greeting, and how often it was emailed
-- (owner, 2026-12-22). New columns only.
ALTER TABLE `ShareGift` ADD COLUMN `design` VARCHAR(20) NULL,
    ADD COLUMN `fromName` VARCHAR(80) NULL,
    ADD COLUMN `message` VARCHAR(200) NULL,
    ADD COLUMN `locale` VARCHAR(5) NULL,
    ADD COLUMN `sentTo` VARCHAR(191) NULL,
    ADD COLUMN `sentAt` DATETIME(3) NULL,
    ADD COLUMN `sends` INTEGER NOT NULL DEFAULT 0;
