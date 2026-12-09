-- The website as it was before the owner last applied a library template
-- (JSON of the design, texts and highlights; its photos are kept as
-- LandingImage rows with a "prev-" slot), for the "Undo" button.
ALTER TABLE `LandingPage` ADD COLUMN `previousVersion` LONGTEXT NULL;
ALTER TABLE `LandingPage` ADD COLUMN `previousAt` DATETIME(3) NULL;
