ALTER TABLE `TelegramGroup` ADD COLUMN `notifySchedule` BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN `lastScheduleOn` VARCHAR(10) NULL;
