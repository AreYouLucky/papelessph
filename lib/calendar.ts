import type { Reminder } from "./storage";

const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, "");
const escape = (text: string) =>
  text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

export function toIcs(reminder: Reminder, createdAt: number) {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//PapelessPH//Reminders//EN",
    "BEGIN:VEVENT",
    `UID:${reminder.id}@papelessph`,
    `DTSTAMP:${stamp(createdAt)}`,
    `DTSTART:${stamp(reminder.at)}`,
    `DTEND:${stamp(reminder.at + 60 * 60 * 1000)}`,
    `SUMMARY:${escape(reminder.title)}`,
    `DESCRIPTION:${escape(reminder.note)}`,
    ...["-P1D", "-PT1H"].flatMap((trigger) => [
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escape(reminder.title)}`,
      `TRIGGER:${trigger}`,
      "END:VALARM",
    ]),
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

export function downloadIcs(reminder: Reminder) {
  const url = URL.createObjectURL(
    new Blob([toIcs(reminder, Date.now())], { type: "text/calendar;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "papeless-reminder.ics";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const formatWhen = (ms: number) =>
  new Date(ms).toLocaleString("en-PH", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
