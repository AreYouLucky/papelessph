import type { Metadata } from "next";
import { ReminderList } from "@/components/ReminderList";

export const metadata: Metadata = { title: "Reminders" };

export default function RemindersPage() {
  return <ReminderList />;
}
