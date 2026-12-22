-- The discount as it was at booking, kept once staff change the service or its price.
ALTER TABLE `Booking` ADD COLUMN `discountTerms` JSON NULL;
