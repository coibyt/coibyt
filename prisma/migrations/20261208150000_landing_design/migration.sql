-- Website design style: CLASSIC (default) or SERENE (spa and wellness).
ALTER TABLE `LandingPage` ADD COLUMN `design` VARCHAR(20) NOT NULL DEFAULT 'CLASSIC';
