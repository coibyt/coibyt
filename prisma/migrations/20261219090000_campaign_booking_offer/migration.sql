-- A campaign email's offer that takes itself off the price when the customer
-- books from the email. Additive only.
ALTER TABLE `EmailCampaign` ADD COLUMN `offerPercent` INTEGER NOT NULL DEFAULT 0;
ALTER TABLE `Booking` ADD COLUMN `emailCampaignId` VARCHAR(191) NULL, ADD COLUMN `campaignDiscountCents` INTEGER NULL;
CREATE INDEX `Booking_emailCampaignId_idx` ON `Booking`(`emailCampaignId`);
