-- Who bears discounts: the salon alone, or salon and staff together (default, as before).
ALTER TABLE `Business` ADD COLUMN `discountBySalon` BOOLEAN NOT NULL DEFAULT false;
-- What the salon adds to the staff member's revenue for a report; null = the discount is shared.
ALTER TABLE `StaffIncomeReport` ADD COLUMN `salonCoversCents` INTEGER NULL;
