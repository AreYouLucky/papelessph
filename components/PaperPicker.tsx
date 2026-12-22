"use client";

import Link from "next/link";
import { useState } from "react";
import { categories, papers } from "@/data/papers";
import type { CategoryId, Paper } from "@/data/types";
import { getProgress } from "@/lib/progress";
import { nicknameStore, progressStore } from "@/lib/storage";
import { Mascot } from "./Mascot";

const tabColor: Record<CategoryId, string> = {
  civil: "bg-peach",
  ids: "bg-butter",
  clearances: "bg-mint-deep",
  work: "bg-[#b9d8f7]",
  exams: "bg-[#ffc9c4]",
  local: "bg-[#f7bfd0]",
  special: "bg-[#d6c8f5]",
  business: "bg-peach-soft",
};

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

export function PaperPicker() {
  const nickname = nicknameStore.use();
  const progress = progressStore.use();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");

  const query = toWords(search);
  const visible = papers.filter(
    (p) => (category === "all" || p.category === category) && matches(p, query),
  );
  const started = papers
    .filter((p) => progress[p.slug])
    .sort((a, b) => progress[b.slug].updatedAt - progress[a.slug].updatedAt);

  return (
    <>
      <h1 className="mt-2 text-3xl font-extrabold break-words sm:text-5xl">
        {nickname ? `${nickname}, anong papel` : "Anong papel"} ang kailangan mo?
      </h1>

      {started.length > 0 && (
        <section aria-labelledby="started" className="mt-6">
          <h2 id="started" className="text-xl font-bold">
            Ituloy mo
          </h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {started.map((p) => {
              const { count, total, complete } = getProgress(p, progress);
              return (
                <li key={p.slug}>
                  <Link
                    href={`/papers/${p.slug}`}
                    className="flex min-h-11 items-center gap-2 rounded-full border-2 border-ink bg-paper px-4 font-bold hover:bg-peach-soft"
                  >
                    <span aria-hidden>{p.emoji}</span>
                    {p.name}
                    <span className="text-ink-soft">{complete ? "Kumpleto" : `${count}/${total}`}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <div className="mt-6">
        <label htmlFor="search" className="sr-only">
          Maghanap ng papel
        </label>
        <input
          id="search"
          type="search"
          className="field"
          placeholder="Hanapin: passport, NBI, board exam…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Uri ng papel">
          {[{ id: "all" as const, name: "Lahat" }, ...categories].map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={category === c.id}
              onClick={() => setCategory(c.id)}
              className={`min-h-11 cursor-pointer rounded-full border-2 border-ink px-4 font-bold ${
                category === c.id ? "bg-ink text-paper" : "bg-paper hover:bg-peach-soft"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" role="status">
        {visible.length} papel ang nakita
      </p>

      {visible.length === 0 ? (
        <div className="mt-8 text-center">
          <Mascot pose="oops" className="mx-auto w-36" />
          <p className="mt-2 text-lg font-bold">Wala pa kaming &quot;{search.trim()}&quot; dito.</p>
          <button
            type="button"
            className="text-link min-h-11"
            onClick={() => {
              setSearch("");
              setCategory("all");
            }}
          >
            Ipakita lahat ng papel
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.slug} className="flex">
              <Link href={`/papers/${p.slug}`} className="group flex w-full flex-col">
                <span
                  className={`ml-4 w-fit rounded-t-xl border-2 border-b-0 border-ink px-3 pt-0.5 text-sm font-bold ${tabColor[p.category]}`}
                >
                  {p.agency}
                </span>
                <span className="flex flex-1 items-start gap-3 rounded-2xl border-2 border-ink bg-paper p-4 transition-transform group-hover:-translate-y-1">
                  <span aria-hidden className="text-3xl leading-none">
                    {p.emoji}
                  </span>
                  <span>
                    <span className="font-display block text-xl leading-tight font-bold">{p.name}</span>
                    <span className="mt-1 block text-ink-soft">{p.blurb}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
