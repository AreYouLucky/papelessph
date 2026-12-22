"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { downloadIcs, formatWhen } from "@/lib/calendar";
import { clearAllData, deleteReminder, remindersStore, useHydrated, type Reminder } from "@/lib/storage";
import { Envelope } from "./Envelope";
import { KeepNames } from "./LinkedText";
import { ReminderForm } from "./ReminderForm";

const permissionListeners = new Set<() => void>();

function NotificationSection() {
  const permission = useSyncExternalStore(
    (listener) => {
      permissionListeners.add(listener);
      return () => permissionListeners.delete(listener);
    },
    () => ("Notification" in window ? Notification.permission : "unsupported"),
    () => "unsupported",
  );
  if (permission === "unsupported") return null;
  return (
    <section className="paper-group" aria-labelledby="notifications">
      <h2 id="notifications">Notifications</h2>
      <div className="paper-text">
        {permission === "granted" ? (
          <p className="font-bold text-go">Naka-on ang browser notifications.</p>
        ) : permission === "denied" ? (
          <p>Naka-block ang notifications. Pwede mo itong buksan sa browser settings.</p>
        ) : (
          <>
            <p>Sa computer, may lalabas ding notification kahit nasa ibang tab ka. Hindi pa ito gumagana sa phone.</p>
            <button
              type="button"
              className="btn mt-3 w-full sm:w-auto"
              onClick={async () => {
                await Notification.requestPermission();
                permissionListeners.forEach((l) => l());
              }}
            >
              I-on ang notifications
            </button>
          </>
        )}
      </div>
    </section>
  );
}

function ReminderRow({ reminder, onEdit }: { reminder: Reminder; onEdit: () => void }) {
  return (
    <>
      <h3 className={`text-xl leading-snug font-bold break-words ${reminder.done ? "text-ink-soft line-through" : ""}`}>
        <KeepNames>{reminder.title}</KeepNames>
      </h3>
      <p className="mt-0.5 font-bold text-ink-soft">{formatWhen(reminder.at)}</p>
      {!reminder.done && reminder.snoozedUntil && (
        <p className="font-bold text-print">Naka-snooze hanggang {formatWhen(reminder.snoozedUntil)}</p>
      )}
      {reminder.note && <p className="mt-1 break-words whitespace-pre-line text-ink-soft">{reminder.note}</p>}
      <div className="mt-1 flex flex-wrap gap-x-4 max-[389px]:grid max-[389px]:w-fit max-[389px]:grid-cols-[auto_auto] max-[389px]:justify-items-start sm:gap-x-5">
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
  const byTime = [...reminders].sort((a, b) => a.at - b.at);
  const upcoming = byTime.filter((r) => !r.done);
  const finished = byTime.filter((r) => r.done).reverse();

  function renderRows(rows: Reminder[]) {
    return (
      <ul>
        {rows.map((r) => (
          <li key={r.id} className="reminder-row">
            {editing === r.id ? (
              <ReminderForm reminder={r} onClose={() => setEditing(null)} />
            ) : (
              <ReminderRow reminder={r} onEdit={() => setEditing(r.id)} />
            )}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <Envelope wide pose="alert">
      <h1>Mga reminder mo</h1>
      <p className="mt-2 max-w-[38rem] text-lg">
        Lalabas ang reminder habang bukas ang site na ito. Para sigurado, i-add mo rin sa calendar.
      </p>

      {editing === "new" ? (
        <section className="paper-group" aria-labelledby="new-reminder">
          <h2 id="new-reminder">Bagong reminder</h2>
          <div className="reminder-row">
            <ReminderForm onClose={() => setEditing(null)} />
          </div>
        </section>
      ) : (
        <button type="button" className="btn btn-primary mt-4 w-full sm:w-auto" onClick={() => setEditing("new")}>
          Bagong reminder
        </button>
      )}

      <section className="paper-group" aria-labelledby="upcoming">
        <h2 id="upcoming">Paparating</h2>
        {upcoming.length > 0 ? (
          renderRows(upcoming)
        ) : (
          // Hidden until localStorage is readable, so saved reminders never look missing.
          <div className={`paper-text ${hydrated ? "" : "invisible"}`}>
            <p>Wala ka pang paparating na reminder. Pwede ka ring gumawa mula sa checklist ng papel mo.</p>
            <Link href="/papers" className="text-link inline-flex min-h-11 items-center">
              Tingnan ang mga papel
            </Link>
          </div>
        )}
      </section>

      {finished.length > 0 && (
        <section className="paper-group" aria-labelledby="finished">
          <h2 id="finished">Tapos na</h2>
          {renderRows(finished)}
        </section>
      )}

      <NotificationSection />

      <section className="paper-group" aria-labelledby="data">
        <h2 id="data">Data mo</h2>
        <div className="paper-text">
          <p>Nasa browser mo lang ang nickname, checklist at reminders mo.</p>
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
        </div>
      </section>
    </Envelope>
  );
}
