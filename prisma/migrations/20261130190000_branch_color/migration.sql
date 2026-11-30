-- Each branch's colour in the dashboard (src/lib/branch-colors.ts), so an owner
-- with several branches sees at a glance which one is open. Additive only.

-- AlterTable
ALTER TABLE `Business` ADD COLUMN `branchColor` VARCHAR(16) NULL;
