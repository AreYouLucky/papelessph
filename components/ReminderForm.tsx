"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Paper } from "@/data/types";
import { saveReminder, type Reminder } from "@/lib/storage";

const pad = (n: number) => String(n).padStart(2, "0");
const toDate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const toTime = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

const presets = [
  { name: "Bukas", days: 1 },
  { name: "Sa isang linggo", days: 7 },
];

export function ReminderForm({
  paper,
  reminder,
  onClose,
}: {
  paper?: Paper;
  reminder?: Reminder;
  onClose: () => void;
}) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [title, setTitle] = useState(reminder?.title ?? (paper ? `Asikasuhin ang ${paper.name}` : ""));
  const [date, setDate] = useState(() => (reminder ? toDate(new Date(reminder.at)) : ""));
  const [time, setTime] = useState(() => (reminder ? toTime(new Date(reminder.at)) : "08:00"));
  const [note, setNote] = useState(reminder?.note ?? "");
  const [error, setError] = useState("");

  // The button that opened this form is gone, so keep keyboard focus here.
  useEffect(() => form.current?.focus(), []);

  function pick(days: number) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    setDate(toDate(d));
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const at = new Date(`${date}T${time}`).getTime();
    if (!title.trim()) return setError("Lagyan ng pangalan ang reminder.");
    if (!Number.isFinite(at)) return setError("Pumili ng petsa at oras.");
    if (at <= Date.now()) return setError("Tapos na ang oras na 'yan. Pumili ng mas huling oras.");
    saveReminder({
      id: reminder?.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: title.trim(),
      note: note.trim(),
      slug: reminder?.slug ?? paper?.slug,
      at,
      done: false,
    });
    onClose();
  }

  return (
    <form
      ref={form}
      tabIndex={-1}
      aria-label="Reminder"
      onSubmit={submit}
      noValidate
      className="grid max-w-[34rem] gap-4 outline-none"
    >
      <div>
        <label htmlFor={`${id}-title`} className="font-bold">
          Ano ang ipapaalala?
        </label>
        <input
          id={`${id}-title`}
          className="field mt-1"
          maxLength={80}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => pick(p.days)}
            className="btn min-h-11 text-base"
          >
            {p.name}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-date`} className="font-bold">
            Petsa
          </label>
          <input
            id={`${id}-date`}
            type="date"
            className="field mt-1"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor={`${id}-time`} className="font-bold">
            Oras
          </label>
          <input
            id={`${id}-time`}
            type="time"
            className="field mt-1"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-note`} className="font-bold">
          Note (optional)
        </label>
        <textarea
          id={`${id}-note`}
          className="field mt-1"
          rows={2}
          maxLength={300}
          placeholder="Hal. DFA Aseana, dala ang originals"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>
      {error && (
        <p role="alert" className="font-bold text-berry">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:justify-start">
        <button type="submit" className="btn btn-primary w-full sm:w-auto">
          I-save ang reminder
        </button>
        <button type="button" className="text-link min-h-11" onClick={onClose}>
          Huwag na
        </button>
      </div>
    </form>
  );
}
