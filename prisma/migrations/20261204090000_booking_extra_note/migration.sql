-- The salon's own note on each service of a visit. Additive only.
ALTER TABLE `BookingExtraService` ADD COLUMN `note` TEXT NULL;
