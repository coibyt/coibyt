-- A Fanpage post can also be a full article on the salon's website (News):
-- a title, a readable address (/site/<salon>/news/<slug>) and a short
-- summary for Google and share previews. All optional: short posts keep
-- working as before.
ALTER TABLE `Post` ADD COLUMN `title` VARCHAR(200) NULL;
ALTER TABLE `Post` ADD COLUMN `slug` VARCHAR(160) NULL;
ALTER TABLE `Post` ADD COLUMN `excerpt` VARCHAR(300) NULL;
CREATE UNIQUE INDEX `Post_businessId_slug_key` ON `Post`(`businessId`, `slug`);
