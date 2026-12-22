"use client";

import Link from "next/link";
import { papers } from "@/data/papers";
import { progressStore } from "@/lib/storage";

/** The two halves of the paper page: every paper, and the ones the visitor is working on. */
export function PaperTabs({ current }: { current: "papers" | "continue" }) {
  const progress = progressStore.use();
  const active = papers.filter((p) => progress[p.slug] && !progress[p.slug].finished).length;

  return (
    <nav className="sheet-tabs" aria-label="Mga papel">
      <Link href="/papers" aria-current={current === "papers" ? "page" : undefined}>
        Papers
      </Link>
      <Link href="/continue" aria-current={current === "continue" ? "page" : undefined}>
        Continue
        {active > 0 && (
          <span className="sheet-tabs-count">
            <span>{active}</span>
            <span className="sr-only"> papel</span>
          </span>
        )}
      </Link>
    </nav>
  );
}
