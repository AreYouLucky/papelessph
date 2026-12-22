"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { categories, papers } from "@/data/papers";
import type { CategoryId, Paper } from "@/data/types";
import { addPapers, nicknameStore, progressStore } from "@/lib/storage";
import { Envelope } from "./Envelope";
import { KeepNames } from "./LinkedText";
import { Mascot } from "./Mascot";
import { PaperTabs } from "./PaperTabs";

const toWords = (text: string) =>
  text
    .toLowerCase()
    .replace(/['’]/g, "")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

/** Every search word must start some word of the paper, so "LET" does not match "outlet". */
function matches(paper: Paper, query: string[]) {
  const words = toWords(
    [paper.name, paper.agency, paper.blurb, ...(paper.keywords ?? []), ...paper.variants.map((v) => v.name)].join(" "),
  );
  return query.every((q) => words.some((w) => w.startsWith(q)));
}

/** One line of the list: a box to add the paper to Continue, then a link to its checklist. */
function PaperRow({
  paper,
  added,
  picked,
  onPick,
}: {
  paper: Paper;
  added: boolean;
  picked: boolean;
  onPick: () => void;
}) {
  return (
    <li className="pick-row">
      <label className="pick-box">
        <input
          type="checkbox"
          checked={added || picked}
          disabled={added}
          onChange={onPick}
          aria-label={added ? `Nasa Continue na ang ${paper.name}` : `Piliin ang ${paper.name}`}
        />
      </label>
      <Link href={`/papers/${paper.slug}`} className="paper-row">
        <span translate="no" className="font-display text-lg leading-snug font-bold">
            {paper.name}
          </span>
        <span className="paper-row-blurb">{paper.blurb}</span>
        <span className={`paper-row-aside ${added ? "font-bold text-go" : ""}`}>
          <KeepNames>{added ? "Nasa Continue na" : paper.agency}</KeepNames>
        </span>
        <svg viewBox="0 0 12 20" className="paper-row-arrow" aria-hidden>
          <path d="M2 2l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </li>
  );
}

export function PaperPicker() {
  const router = useRouter();
  const nickname = nicknameStore.use();
  const progress = progressStore.use();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [picked, setPicked] = useState<string[]>([]);

  const query = toWords(search);
  const visible = papers.filter((p) => (category === "all" || p.category === category) && matches(p, query));
  const groups = categories.map((c) => ({ ...c, items: visible.filter((p) => p.category === c.id) }));
  const toAdd = papers.filter((p) => picked.includes(p.slug) && !progress[p.slug]);

  function add() {
    addPapers(toAdd.map((p) => ({ slug: p.slug, variant: p.variants[0].id })));
    setPicked([]);
    router.push("/continue");
  }

  function renderGroup({ id, name, items }: (typeof groups)[number]) {
    if (items.length === 0) return null;
    return (
      <section key={id} aria-labelledby={`group-${id}`} className="paper-group">
        <h2 id={`group-${id}`}>{name}</h2>
        <ul>
          {items.map((p) => (
            <PaperRow
              key={p.slug}
              paper={p}
              added={Boolean(progress[p.slug])}
              picked={picked.includes(p.slug)}
              onPick={() =>
                setPicked((all) => (all.includes(p.slug) ? all.filter((s) => s !== p.slug) : [...all, p.slug]))
              }
            />
          ))}
        </ul>
      </section>
    );
  }

  return (
    <Envelope wide>
      <PaperTabs current="papers" />
      <h1 className="text-3xl font-extrabold break-words sm:text-[2.6rem]">
        {nickname ? (
          <span key="name">
            <span translate="no" className="env-name">{nickname}</span>, anong papel
          </span>
        ) : (
          <span key="no-name">Anong papel</span>
        )}{" "}
        ang kailangan mo?
      </h1>
      <p className="mt-2 text-lg">I-tick ang mga kailangan mo para idagdag sa Continue.</p>

      <div className="mt-5 sm:mt-6">
        <label htmlFor="search" className="block font-bold">
          Maghanap ng papel
        </label>
        <div className="relative mt-1.5">
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2" aria-hidden>
            <path d="M16 16l5 5M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <input
            id="search"
            type="search"
            className="field pl-11"
            placeholder="Passport, NBI, board exam"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="paper-tabs" role="group" aria-label="Uri ng papel">
          {[{ id: "all" as const, name: "Lahat" }, ...categories].map((c) => (
            <button key={c.id} type="button" aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" role="status">
        {`${visible.length} papel ang nakita`}
      </p>

      {visible.length === 0 ? (
        <div className="py-10 text-center">
          <Mascot pose="oops" className="mx-auto w-28" />
          <p className="mt-2 text-lg font-bold">Walang tumugma sa hinahanap mo.</p>
          <p className="mt-1">Subukan ang ibang salita, o tingnan ang buong listahan.</p>
          <button
            type="button"
            className="btn mt-4"
            onClick={() => {
              setSearch("");
              setCategory("all");
            }}
          >
            Ipakita lahat ng papel
          </button>
        </div>
      ) : (
        <div className="mt-2">{groups.map(renderGroup)}</div>
      )}

      {toAdd.length > 0 && (
        <div className="sheet-bar" role="group" aria-label="Mga napili">
          <p>
            <span role="status">{`${toAdd.length} papel ang napili`}</span>
            <button type="button" className="text-link ml-3 min-h-11" onClick={() => setPicked([])}>
              I-clear
            </button>
          </p>
          <button type="button" className="btn btn-primary" onClick={add}>
            Idagdag sa Continue
          </button>
        </div>
      )}
    </Envelope>
  );
}
