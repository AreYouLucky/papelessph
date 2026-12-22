"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { papers } from "@/data/papers";
import type { Paper } from "@/data/types";
import { getProgress } from "@/lib/progress";
import {
  nicknameStore,
  progressStore,
  removePaper,
  restorePaper,
  setPaperFinished,
  useHydrated,
  type PaperProgress,
} from "@/lib/storage";
import { Envelope } from "./Envelope";
import { PaperTabs } from "./PaperTabs";

const icon = {
  viewBox: "0 0 24 24",
  className: "size-5 shrink-0",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.25,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const TrashIcon = () => (
  <svg {...icon}>
    <path d="M4 7h16M9.500 7V4h5v3M6.500 7l1 13h9l1-13M10.500 11v5M13.500 11v5" />
  </svg>
);
const CheckIcon = () => (
  <svg {...icon}>
    <path d="M4.500 12.500l5 5 10-11" />
  </svg>
);
const BackIcon = () => (
  <svg {...icon}>
    <path d="M4 9h10a5.500 5.500 0 0 1 0 11H8M4 9l4.500-4.500M4 9l4.500 4.500" />
  </svg>
);

export function ContinueList() {
  const hydrated = useHydrated();
  const nickname = nicknameStore.use();
  const progress = progressStore.use();
  const [removed, setRemoved] = useState<{ paper: Paper; entry: PaperProgress } | null>(null);

  // Next keeps this page's state after navigation. An old undo should not be waiting on return.
  useLayoutEffect(() => () => setRemoved(null), []);

  const added = papers
    .filter((p) => progress[p.slug])
    .sort((a, b) => progress[b.slug].updatedAt - progress[a.slug].updatedAt);
  const active = added.filter((p) => !progress[p.slug].finished);
  const finished = added.filter((p) => progress[p.slug].finished);

  function renderRow(paper: Paper) {
    const { count, total } = getProgress(paper, progress);
    const done = progress[paper.slug].finished;
    return (
      <li key={paper.slug} className="continue-row">
        <Link href={`/papers/${paper.slug}`} className="paper-row paper-row-started">
          <span translate="no" className="font-display text-lg leading-snug font-bold">
            {paper.name}
          </span>
          <span className="paper-row-aside">{done ? "Tapos na" : `${count} sa ${total} handa`}</span>
          <svg viewBox="0 0 12 20" className="paper-row-arrow" aria-hidden>
            <path d="M2 2l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <div className="continue-actions">
          <button
            type="button"
            aria-label={`${done ? "Ituloy ulit" : "Tapos na"}: ${paper.name}`}
            className={done ? "" : "text-go"}
            onClick={() => setPaperFinished(paper.slug, !done)}
          >
            {done ? <BackIcon /> : <CheckIcon />}
            {done ? "Ituloy ulit" : "Tapos na"}
          </button>
          <button
            type="button"
            aria-label={`Burahin: ${paper.name}`}
            className="text-berry"
            onClick={() => {
              setRemoved({ paper, entry: progress[paper.slug] });
              removePaper(paper.slug);
            }}
          >
            <TrashIcon />
            Burahin
          </button>
        </div>
      </li>
    );
  }

  return (
    <Envelope wide pose={finished.length > 0 && active.length === 0 ? "happy" : "wave"}>
      <PaperTabs current="continue" />
      <h1 className="break-words">
        {nickname ? (
          <span key="name">
            <span translate="no" className="env-name">{nickname}</span>, ituloy natin
          </span>
        ) : (
          <span key="no-name">Ituloy natin</span>
        )}
      </h1>

      <section className="paper-group" aria-labelledby="active">
        <h2 id="active">Inaasikaso mo</h2>
        {active.length > 0 ? (
          <ul>{active.map(renderRow)}</ul>
        ) : (
          // Hidden until localStorage is readable, so saved papers never look missing.
          <div className={`paper-text ${hydrated ? "" : "invisible"}`}>
            <p>Wala kang inaasikasong papel ngayon. I-tick sa listahan ang mga kailangan mo.</p>
            <Link href="/papers" className="btn btn-primary mt-4 w-full sm:w-auto">
              Pumili ng papel
            </Link>
          </div>
        )}
      </section>

      {finished.length > 0 && (
        <section className="paper-group" aria-labelledby="finished-papers">
          <h2 id="finished-papers">Tapos na</h2>
          <ul>{finished.map(renderRow)}</ul>
        </section>
      )}

      <div role="status">
        {removed && (
          <div className="sheet-bar">
            <p className="break-words">
              Nabura ang <span translate="no">{removed.paper.name}</span> at ang mga tick nito.</p>
            <button
              type="button"
              className="btn"
              onClick={() => {
                restorePaper(removed.paper.slug, removed.entry);
                setRemoved(null);
              }}
            >
              Ibalik
            </button>
          </div>
        )}
      </div>
    </Envelope>
  );
}
