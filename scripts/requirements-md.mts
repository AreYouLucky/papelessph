// Regenerates docs/REQUIREMENTS.md from data/papers.ts. Run: npm run docs:requirements
import { writeFileSync } from "node:fs";
import { contacts } from "../data/contacts.ts";
import { categories, papers } from "../data/papers.ts";

const out: string[] = [
  "# Philippine government paper requirements",
  "",
  "> Generated from `data/papers.ts` by `npm run docs:requirements`. Edit the data file, not this one.",
  "",
  "Requirements change and offices differ, so confirm with the agency before going.",
  "",
  "**(unverified)** and *To confirm* mark details that were not confirmed on an official source.",
  "PSA, DFA, LTO, CSC, NAPOLCOM, TESDA and Supreme Court sites block automated reading, so their entries come from search excerpts of their official documents, not a full read.",
  "",
];

for (const c of categories) {
  out.push(`## ${c.name}`, "");
  for (const p of papers.filter((x) => x.category === c.id)) {
    out.push(`### ${p.name} (${p.agency})`, "", `- **Where:** ${p.where}`, `- **Last checked:** ${p.lastChecked}`);
    const contact = contacts[p.slug];
    if (contact) {
      const how = "tel" in contact ? contact.phone : `[contact page](${contact.url})`;
      out.push(`- **Contact:** ${contact.who}, ${how}${contact.note ? `. ${contact.note}` : ""}`);
    }
    if (p.variesByLgu) out.push("- **Varies by city or barangay**");
    out.push(`- **Sources:** ${p.sources.map((s) => `[${s.label}](${s.url})`).join(", ")}`, "");
    for (const v of p.variants) {
      out.push(`#### ${v.name}`, "", `Fee: ${v.fee}  `, `Time: ${v.time}`, "", "Requirements:", "");
      for (const r of v.requirements) {
        out.push(
          `- [ ] ${r.when ? `*${r.when}:* ` : ""}${r.label}${r.unverified ? " **(unverified)**" : ""}${r.hint ? `. ${r.hint}` : ""}`,
        );
      }
      out.push("", "Steps:", "", ...v.steps.map((s, i) => `${i + 1}. ${s}`), "");
      if (v.check) out.push(...v.check.map((n) => `> *To confirm:* ${n}  `), "");
    }
  }
}

writeFileSync(new URL("../docs/REQUIREMENTS.md", import.meta.url), out.join("\n"));
console.log(`Wrote ${papers.length} papers`);
