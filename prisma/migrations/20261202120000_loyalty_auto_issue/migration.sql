-- A salon's switch to give every customer a loyalty card automatically (with
-- the welcome email) when they book or create an account. Additive only.

-- AlterTable
ALTER TABLE `LoyaltyProgram` ADD COLUMN `autoIssue` BOOLEAN NOT NULL DEFAULT false;
