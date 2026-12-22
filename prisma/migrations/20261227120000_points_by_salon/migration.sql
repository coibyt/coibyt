-- Third choice of who bears discounts: percents shared, points and points gift cards by the salon.
ALTER TABLE `Business` ADD COLUMN `pointsBySalon` BOOLEAN NOT NULL DEFAULT false;
-- Whether a report's salon part includes percent discounts (true) or only points and points cards.
ALTER TABLE `StaffIncomeReport` ADD COLUMN `salonCoversPercent` BOOLEAN NOT NULL DEFAULT true;
