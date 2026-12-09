-- VaraaAi Life: extra booking features a business turned on itself
-- (comma list of TABLES, COURTS, STAYS, AT_HOME, CLASSES), on top of the
-- ones its sector shows anyway.
ALTER TABLE `Business` ADD COLUMN `lifeFeatures` VARCHAR(100) NULL;
