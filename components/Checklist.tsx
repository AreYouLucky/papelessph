"use client";

import Link from "next/link";
import { useState } from "react";
import { contacts } from "@/data/contacts";
import type { Contact, Paper, Requirement } from "@/data/types";
import { formatWhen } from "@/lib/calendar";
import { getProgress } from "@/lib/progress";
import { nicknameStore, progressStore, remindersStore, saveProgress } from "@/lib/storage";
import { Envelope } from "./Envelope";
import { KeepNames, LinkedText } from "./LinkedText";
import { Mascot } from "./Mascot";
import { ReminderForm } from "./ReminderForm";

function CheckItem({ item, checked, onToggle }: { item: Requirement; checked: boolean; onToggle: () => void }) {
  return (
    <li>
      <label className="tick-row">
        <input type="checkbox" checked={checked} onChange={onToggle} />
        <span>
          {item.when && <span className="block font-bold text-print">{item.when}</span>}
          <span className="font-display text-lg leading-snug font-bold">{item.label}</span>
          {item.unverified && <span className="tick-tag">I-confirm muna</span>}
          {item.hint && (
            <span className="block text-ink-soft">
              <LinkedText>{item.hint}</LinkedText>
            </span>
          )}
        </span>
      </label>
    </li>
  );
}

function CallIssuer({ contact }: { contact?: Contact }) {
  if (!contact) {
    return (
      <>
        <h3 className="mt-6 text-lg font-bold">Tumawag muna</h3>
        <p>Iba-iba ang number kada lugar. Hanapin ito sa website o Facebook page ng barangay o city hall mo.</p>
      </>
    );
  }
  const byPhone = "tel" in contact;
  return (
    <>
      <h3 className="mt-6 text-lg font-bold">
        Tawagan ang <span translate="no">{contact.who}</span>
      </h3>
      <a
        href={byPhone ? `tel:${contact.tel}` : contact.url}
        className="btn mt-2 w-full sm:w-auto"
        {...(!byPhone && { target: "_blank", rel: "noopener noreferrer" })}
      >
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 3.500h4l1.800 4.800-2.500 1.800a12 12 0 0 0 5.600 5.600l1.800-2.500 4.800 1.800v4a1.800 1.800 0 0 1-2 1.800A16.500 16.500 0 0 1 3.200 5.500a1.800 1.800 0 0 1 1.800-2z" />
        </svg>
        {byPhone ? contact.phone : "Tingnan ang mga number"}
      </a>
      {contact.note && (
        <p className="mt-2 text-ink-soft">
          <LinkedText>{contact.note}</LinkedText>
        </p>
      )}
    </>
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
    <ul>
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
    <Envelope wide pose={complete ? "happy" : "wave"}>
      <Link href="/papers" className="text-link -mt-2.5 flex min-h-11 w-fit items-center sm:mt-0">
        Lahat ng papel
      </Link>
      <h1 translate="no" className="font-extrabold break-words sm:mt-1">
        {paper.name}
      </h1>
      <p className="mt-2 text-lg">{paper.blurb}</p>

      {paper.variants.length > 1 && (
        <div className="paper-tabs paper-tabs-wrap" role="group" aria-label="Uri ng application">
          {paper.variants.map((v) => (
            <button key={v.id} type="button" aria-pressed={v.id === variant.id} onClick={() => save(v.id)}>
              {v.name}
            </button>
          ))}
        </div>
      )}

      <dl className="paper-facts">
        {[
          ["Bayad", variant.fee],
          ["Gaano katagal", variant.time],
          ["Saan pupunta", paper.where],
        ].map(([term, detail]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>
              <LinkedText>{detail}</LinkedText>
            </dd>
          </div>
        ))}
      </dl>

      <section className="paper-group" aria-labelledby="needs">
        <div>
          <h2 id="needs">Mga kailangan</h2>
          <p className="mt-1 font-bold text-go" role="status">
            {complete ? "Kumpleto" : `${count} sa ${total} handa`}
          </p>
          <div className="paper-meter" aria-hidden>
            <div style={{ transform: `scaleX(${count / total})` }} />
          </div>
        </div>
        <div>
          {renderItems(core)}
          {complete && (
            <div className="paper-complete">
              <Mascot pose="happy" className="w-20 shrink-0" />
              <div>
                <span className="stamp font-display inline-block rounded-md border-[3px] border-go px-2.5 text-xl font-extrabold text-go">
                  KUMPLETO!
                </span>
                <p className="mt-2.5 text-lg font-bold break-words">
                  Ang galing mo{nickname ? `, ${nickname}` : ""}! Ready ka nang pumunta.
                </p>
              </div>
            </div>
          )}
          {done.length > 0 && (
            <button type="button" className="text-link min-h-11" onClick={() => save(variant.id, [])}>
              I-reset ang checklist
            </button>
          )}
        </div>
      </section>

      {conditional.length > 0 && (
        <section className="paper-group" aria-labelledby="conditional">
          <h2 id="conditional">Kung applicable sa&apos;yo</h2>
          {renderItems(conditional)}
        </section>
      )}

      <section className="paper-group" aria-labelledby="steps">
        <h2 id="steps">Paano mag-apply</h2>
        <ol className="paper-steps">
          {variant.steps.map((step) => (
            <li key={step}>
              <LinkedText>{step}</LinkedText>
            </li>
          ))}
        </ol>
      </section>

      <section className="paper-group" aria-labelledby="confirm">
        <h2 id="confirm">I-double check muna</h2>
        <div className="paper-text">
          <ul className="list-disc space-y-1.5 pl-5">
            {paper.variesByLgu && <li>Nag-iiba ang requirements at fees kada lungsod o barangay.</li>}
            {variant.check?.map((note) => (
              <li key={note}>
                <LinkedText>{note}</LinkedText>
              </li>
            ))}
            <li>Pwedeng magbago ang rules, kaya i-confirm sa <KeepNames>{paper.agency}</KeepNames> bago pumunta.</li>
          </ul>
          <CallIssuer contact={contacts[paper.slug]} />
          <h3 className="mt-6 text-lg font-bold">Sources</h3>
          <ul>
            {paper.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-link inline-block py-1.5">
                  <KeepNames>{s.label}</KeepNames>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-1 text-ink-soft">Huling na-check: {paper.lastChecked}</p>
        </div>
      </section>

      <section className="paper-group" aria-labelledby="reminder">
        <h2 id="reminder">Reminder</h2>
        <div className="paper-text">
          {reminders.map((r) => (
            <p key={r.id} className="mb-3 font-bold break-words">
              <KeepNames>{r.title}</KeepNames>
              <span className="block font-normal">{formatWhen(r.at)}</span>
            </p>
          ))}
          {showForm ? (
            <ReminderForm paper={paper} onClose={() => setShowForm(false)} />
          ) : (
            <>
              {reminders.length === 0 && <p>May schedule ka na? Ipapaalala ni Cody habang bukas ang site.</p>}
              <button type="button" className="btn mt-3" onClick={() => setShowForm(true)}>
                Magdagdag ng reminder
              </button>
            </>
          )}
        </div>
      </section>
    </Envelope>
  );
}
