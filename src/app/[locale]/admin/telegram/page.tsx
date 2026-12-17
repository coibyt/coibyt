import { TelegramAdmin } from "@/components/telegram-admin";
import { botStatus } from "@/lib/telegram";
import { adminOnly } from "@/lib/admin-only";

export default async function AdminTelegramPage() {
  await adminOnly();
  return <TelegramAdmin initial={await botStatus()} />;
}
