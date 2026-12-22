"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { formatWhen } from "@/lib/calendar";
import { useNow } from "@/lib/clock";
import { nicknameStore, remindersStore, updateReminder } from "@/lib/storage";
import { KeepNames } from "./LinkedText";
import { Mascot } from "./Mascot";

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

export function ReminderWatcher() {
  const now = useNow();
  const nickname = nicknameStore.use();
  const reminders = remindersStore.use();
  const dialog = useRef<HTMLDialogElement>(null);
  const notified = useRef(new Set<string>());

  const due = reminders.filter((r) => !r.done && (r.snoozedUntil ?? r.at) <= now);
  const current = due.at(0);
  const notifyKey = current && `${current.id}:${current.snoozedUntil ?? current.at}`;

  useEffect(() => {
    if (current) {
      if (!dialog.current?.open) dialog.current?.showModal();
    } else {
      dialog.current?.close();
    }
  }, [current]);

  useEffect(() => {
    if (!current || !notifyKey || notified.current.has(notifyKey)) return;
    notified.current.add(notifyKey);
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    try {
      new Notification(current.title, { body: current.note, icon: "/icon.svg", tag: notifyKey });
    } catch {
      // Android Chrome only allows notifications from a service worker. The popup still shows.
    }
  }, [current, notifyKey]);

  const snooze = (ms: number) => current && updateReminder(current.id, { snoozedUntil: Date.now() + ms });

  return (
    <dialog
      ref={dialog}
      aria-labelledby="due-title"
      className="sheet w-[min(26rem,calc(100vw-2rem))] p-6 text-center"
      onCancel={(event) => {
        event.preventDefault();
        snooze(10 * MINUTE);
      }}
    >
      {current && (
        <>
          <Mascot pose="alert" className="mx-auto w-36" />
          <p className="mt-2 font-bold">{`Psst${nickname ? `, ${nickname}` : ""}! Oras na:`}</p>
          <h2 id="due-title" className="mt-1 text-2xl font-extrabold break-words">
            <KeepNames>{current.title}</KeepNames>
          </h2>
          <p className="mt-1 text-ink-soft">{formatWhen(current.at)}</p>
          {current.note && <p className="mt-2 break-words whitespace-pre-line">{current.note}</p>}
          <div className="mt-5 grid gap-3">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => updateReminder(current.id, { done: true, snoozedUntil: undefined })}
            >
              Tapos na!
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" className="btn px-2" onClick={() => snooze(10 * MINUTE)}>
                10 minutes pa
              </button>
              <button type="button" className="btn px-2" onClick={() => snooze(DAY)}>
                Bukas na
              </button>
            </div>
          </div>
          {current.slug && (
            <Link
              href={`/papers/${current.slug}`}
              className="text-link mt-3 inline-flex min-h-11 items-center"
              onClick={() => snooze(10 * MINUTE)}
            >
              Buksan ang checklist
            </Link>
          )}
          {due.length > 1 && <p className="mt-2 text-sm">{`May ${due.length - 1} pang reminder pagkatapos nito.`}</p>}
        </>
      )}
    </dialog>
  );
}
