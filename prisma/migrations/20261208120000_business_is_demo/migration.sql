-- Demo salons: shown as website templates, hidden from search, no real bookings.
ALTER TABLE `Business` ADD COLUMN `isDemo` BOOLEAN NOT NULL DEFAULT false;
