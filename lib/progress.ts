import type { Paper } from "@/data/types";
import type { Progress } from "./storage";

/** Progress of the chosen variant. Conditional requirements are not counted. */
export function getProgress(paper: Paper, progress: Progress) {
  const saved = progress[paper.slug];
  const variant = paper.variants.find((v) => v.id === saved?.variant) ?? paper.variants[0];
  const done = saved?.done[variant.id] ?? [];
  const core = variant.requirements.filter((r) => !r.when);
  const count = core.filter((r) => done.includes(r.label)).length;
  return { variant, done, count, total: core.length, complete: count === core.length };
}
