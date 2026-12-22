"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { downloadIcs, formatWhen } from "@/lib/calendar";
import { clearAllData, deleteReminder, remindersStore, useHydrated, type Reminder } from "@/lib/storage";
import { Mascot } from "./Mascot";
import { ReminderForm } from "./ReminderForm";

const permissionListeners = new Set<() => void>();

function NotificationToggle() {
  const permission = useSyncExternalStore(
    (listener) => {
      permissionListeners.add(listener);
      return () => permissionListeners.delete(listener);
    },
    () => ("Notification" in window ? Notification.permission : "unsupported"),
    () => "unsupported",
  );
  if (permission === "granted") return <p className="font-bold">Naka-on ang browser notifications.</p>;
  if (permission === "denied") return <p>Naka-block ang notifications. Pwede mo itong buksan sa browser settings.</p>;
  if (permission === "unsupported") return null;
  return (
    <button
      type="button"
      className="btn"
      onClick={async () => {
        await Notification.requestPermission();
        permissionListeners.forEach((l) => l());
      }}
    >
      I-on ang browser notifications
    </button>
  );
}

function ReminderCard({ reminder, onEdit }: { reminder: Reminder; onEdit: () => void }) {
  return (
    <>
      <h3 className={`text-xl font-bold break-words ${reminder.done ? "text-ink-soft line-through" : ""}`}>
        {reminder.title}
      </h3>
      <p>{formatWhen(reminder.at)}</p>
      {!reminder.done && reminder.snoozedUntil && (
        <p className="text-sm font-bold text-leaf">Naka-snooze hanggang {formatWhen(reminder.snoozedUntil)}</p>
      )}
      {reminder.note && <p className="mt-1 break-words whitespace-pre-line text-ink-soft">{reminder.note}</p>}
      <div className="mt-2 flex flex-wrap gap-x-5">
        {reminder.slug && (
          <Link href={`/papers/${reminder.slug}`} className="text-link flex min-h-11 items-center">
            Checklist
          </Link>
        )}
        {!reminder.done && (
          <button type="button" className="text-link min-h-11" onClick={() => downloadIcs(reminder)}>
            Add to calendar
          </button>
        )}
        <button type="button" className="text-link min-h-11" onClick={onEdit}>
          {reminder.done ? "Ulitin" : "Edit"}
        </button>
        <button type="button" className="text-link min-h-11 text-berry" onClick={() => deleteReminder(reminder.id)}>
          Delete
        </button>
      </div>
    </>
  );
}

export function ReminderList() {
  const hydrated = useHydrated();
  const reminders = remindersStore.use();
  const [editing, setEditing] = useState<string | null>(null);
  const sorted = [...reminders].sort((a, b) => Number(a.done) - Number(b.done) || a.at - b.at);

  return (
    <div className="mx-auto w-full max-w-2xl">
      <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">Mga reminder mo</h1>
      <p className="mt-2 text-lg">
        Lalabas ang reminder habang bukas ang site na ito. Para sigurado, i-add mo rin sa calendar.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        {editing !== "new" && (
          <button type="button" className="btn btn-primary" onClick={() => setEditing("new")}>
            Bagong reminder
          </button>
        )}
        <NotificationToggle />
      </div>

      {editing === "new" && (
        <div className="sheet mt-5 p-5">
          <ReminderForm onClose={() => setEditing(null)} />
        </div>
      )}

      {hydrated && reminders.length === 0 && editing !== "new" && (
        <div className="mt-8 text-center">
          <Mascot className="mx-auto w-40" />
          <p className="mt-2 text-lg font-bold">Wala ka pang reminder.</p>
          <p>Gumawa ng isa dito, o mula sa checklist ng papel mo.</p>
        </div>
      )}

      <ul className="mt-6 grid gap-4">
        {sorted.map((r) => (
          <li key={r.id} className="sheet p-5">
            {editing === r.id ? (
              <ReminderForm reminder={r} onClose={() => setEditing(null)} />
            ) : (
              <ReminderCard reminder={r} onEdit={() => setEditing(r.id)} />
            )}
          </li>
        ))}
      </ul>

      <section className="mt-10 border-t-2 border-dashed border-ink/30 pt-5">
        <h2 className="text-xl font-bold">Data mo</h2>
        <p className="mt-1">Nasa browser mo lang ang nickname, checklist at reminders mo.</p>
        <button
          type="button"
          className="text-link min-h-11 text-berry"
          onClick={() => {
            if (window.confirm("Burahin ang nickname, checklists at reminders mo? Hindi na ito maibabalik.")) {
              clearAllData();
            }
          }}
        >
          Burahin lahat ng data ko
        </button>
      </section>
    </div>
  );
}
