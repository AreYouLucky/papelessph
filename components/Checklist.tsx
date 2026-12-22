"use client";

import Link from "next/link";
import { useState } from "react";
import type { Paper, Requirement } from "@/data/types";
import { getProgress } from "@/lib/progress";
import { nicknameStore, progressStore, remindersStore, saveProgress } from "@/lib/storage";
import { formatWhen } from "@/lib/calendar";
import { Mascot } from "./Mascot";
import { ReminderForm } from "./ReminderForm";

function CheckItem({ item, checked, onToggle }: { item: Requirement; checked: boolean; onToggle: () => void }) {
  return (
    <li>
      <label className="flex cursor-pointer gap-3 rounded-2xl p-3 hover:bg-peach-soft">
        <input type="checkbox" checked={checked} onChange={onToggle} className="mt-0.5 size-6 shrink-0 accent-leaf" />
        <span>
          {item.when && <span className="block text-sm font-bold text-leaf">{item.when}</span>}
          <span className={`font-bold ${checked ? "text-ink-soft line-through" : ""}`}>{item.label}</span>
          {item.unverified && (
            <span className="ml-2 rounded-full bg-butter px-2 py-0.5 text-sm font-bold whitespace-nowrap">
              I-confirm muna
            </span>
          )}
          {item.hint && <span className="block text-ink-soft">{item.hint}</span>}
        </span>
      </label>
    </li>
  );
}

export function Checklist({ paper }: { paper: Paper }) {
  const nickname = nicknameStore.use();
  const progress = progressStore.use();
  const reminders = remindersStore.use().filter((r) => r.slug === paper.slug && !r.done);
  const [showForm, setShowForm] = useState(false);

  const { variant, done, count, total, complete } = getProgress(paper, progress);
  const core = variant.requirements.filter((r) => !r.when);
  const conditional = variant.requirements.filter((r) => r.when);

  const save = (variantId: string, items?: string[]) => saveProgress(paper.slug, variantId, items);

  const toggle = (label: string) =>
    save(variant.id, done.includes(label) ? done.filter((d) => d !== label) : [...done, label]);

  const renderItems = (items: Requirement[]) => (
    <ul className="mt-2 -ml-3">
      {items.map((item) => (
        <CheckItem
          key={item.label}
          item={item}
          checked={done.includes(item.label)}
          onToggle={() => toggle(item.label)}
        />
      ))}
    </ul>
  );

  return (
    <>
      <Link href="/papers" className="text-link flex min-h-11 w-fit items-center">
        Lahat ng papel
      </Link>
      <h1 className="mt-1 text-4xl font-extrabold sm:text-5xl">
        <span aria-hidden>{paper.emoji}</span> {paper.name}
      </h1>
      <p className="mt-2 text-lg">{paper.blurb}</p>

      {paper.variants.length > 1 && (
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Uri ng application">
          {paper.variants.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={v.id === variant.id}
              onClick={() => save(v.id)}
              className={`min-h-11 cursor-pointer rounded-full border-2 border-ink px-4 font-bold ${
                v.id === variant.id ? "bg-ink text-paper" : "bg-paper hover:bg-peach-soft"
              }`}
            >
              {v.name}
            </button>
          ))}
        </div>
      )}

      <div className="mt-6 grid items-start gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="sheet relative p-5 sm:p-7">
          <div className="flex items-end justify-between gap-3">
            <h2 className="text-2xl font-bold">Mga kailangan</h2>
            <p className="font-extrabold" role="status">
              {count} / {total}
            </p>
          </div>
          <div className="mt-2 h-4 overflow-hidden rounded-full border-2 border-ink bg-white" aria-hidden>
            <div
              className="h-full origin-left bg-mint-deep transition-transform duration-300"
              style={{ transform: `scaleX(${count / total})` }}
            />
          </div>

          {renderItems(core)}

          {conditional.length > 0 && (
            <>
              <h3 className="mt-5 text-xl font-bold">Kung applicable sa&apos;yo</h3>
              {renderItems(conditional)}
            </>
          )}

          {complete && (
            <div className="mt-5 flex flex-wrap items-center gap-4 border-t-2 border-dashed border-line pt-5">
              <Mascot pose="happy" className="w-24" />
              <div className="flex-1">
                <span className="stamp font-display inline-block rounded-lg border-4 border-leaf px-3 text-2xl font-extrabold text-leaf">
                  KUMPLETO!
                </span>
                <p className="mt-3 font-bold break-words">
                  Ang galing mo{nickname ? `, ${nickname}` : ""}! Ready ka nang pumunta.
                </p>
              </div>
            </div>
          )}

          {done.length > 0 && (
            <button type="button" className="text-link mt-3 min-h-11" onClick={() => save(variant.id, [])}>
              I-reset ang checklist
            </button>
          )}
        </div>

        <div className="grid gap-5">
          <section className="sheet p-5">
            <dl className="grid gap-3">
              {[
                ["Fee", variant.fee],
                ["Gaano katagal", variant.time],
                ["Saan pupunta", paper.where],
              ].map(([term, detail]) => (
                <div key={term}>
                  <dt className="font-extrabold">{term}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="sheet bg-butter p-5">
            <h2 className="text-xl font-bold">Reminder</h2>
            {reminders.map((r) => (
              <p key={r.id} className="mt-2 font-bold break-words">
                {r.title}
                <span className="block font-normal">{formatWhen(r.at)}</span>
              </p>
            ))}
            {showForm ? (
              <ReminderForm paper={paper} onClose={() => setShowForm(false)} />
            ) : (
              <>
                {reminders.length === 0 && <p className="mt-1">May schedule ka na? Ipapaalala ko sa&apos;yo.</p>}
                <button type="button" className="btn mt-3" onClick={() => setShowForm(true)}>
                  Magdagdag ng reminder
                </button>
              </>
            )}
          </section>
        </div>

        <section className="sheet p-5 sm:p-7">
          <h2 className="text-2xl font-bold">Paano mag-apply</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-6 marker:font-extrabold">
            {variant.steps.map((step) => (
              <li key={step} className="pl-1">
                {step}
              </li>
            ))}
          </ol>
        </section>

        <section className="sheet p-5">
          <h2 className="text-xl font-bold">I-double check muna</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            {paper.variesByLgu && <li>Nag-iiba ang requirements at fees kada lungsod o barangay.</li>}
            {variant.check?.map((note) => (
              <li key={note}>{note}</li>
            ))}
            <li>Pwedeng magbago ang rules, kaya i-confirm sa {paper.agency} bago pumunta.</li>
          </ul>
          <h3 className="mt-4 font-bold">Sources</h3>
          <ul className="mt-1">
            {paper.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-link inline-block py-1">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-ink-soft">Huling na-check: {paper.lastChecked}</p>
        </section>
      </div>
    </>
  );
}
