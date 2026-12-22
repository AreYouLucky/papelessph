import type { Metadata } from "next";
import Link from "next/link";
import { CoffeeIcon } from "@/components/CoffeeIcon";
import { Envelope } from "@/components/Envelope";
import { papers } from "@/data/papers";
import { COFFEE_URL, ISSUES_URL, MAKER } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Ano ang PapelessPH, saan galing ang mga requirements, at sino ang gumawa nito.",
};

export default function AboutPage() {
  return (
    <Envelope wide>
      <h1>
        About <span translate="no">PapelessPH</span>
      </h1>
      <p className="mt-2 max-w-[38rem] text-lg">
        Mga checklist para sa {papers.length} government papers sa Pilipinas, para kumpleto ka na bago pumunta sa
        opisina.
      </p>

      <section className="paper-group" aria-labelledby="how">
        <h2 id="how">Paano gamitin</h2>
        <ol className="paper-steps">
          <li>I-tick sa listahan ang mga papel na kailangan mo.</li>
          <li>Buksan ang bawat papel at i-tick ang mga requirement na handa na.</li>
          <li>Maglagay ng reminder para sa schedule mo.</li>
        </ol>
      </section>

      <section className="paper-group" aria-labelledby="info">
        <h2 id="info">Saan galing ang info</h2>
        <div className="paper-text grid gap-3">
          <p>
            Karamihan ay galing sa mga official site at document ng bawat ahensya. May ilang galing sa guides at balita.
            Nakalista sa bawat papel ang sources at kung kailan ito huling na-check.
          </p>
          <p>
            Hindi ito government website, at pwedeng magbago ang rules. Tumawag muna sa ahensya kung hindi ka sigurado.
          </p>
        </div>
      </section>

      <section className="paper-group" aria-labelledby="privacy">
        <h2 id="privacy">Data mo</h2>
        <div className="paper-text">
          <p>
            Walang account. Nasa browser mo lang ang nickname, checklist at reminders mo, at hindi ito ipinapadala sa
            amin. Pwede mo itong burahin sa{" "}
            <Link href="/reminders" className="paper-link">
              Reminders
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="paper-group" aria-labelledby="maker">
        <h2 id="maker">Sino ang gumawa</h2>
        <div className="paper-text grid gap-3">
          <p>
            Gawa ni{" "}
            <a href={MAKER.url} target="_blank" rel="noopener noreferrer" className="paper-link" translate="no">
              {MAKER.name}
            </a>
            .
          </p>
          <p>
            May mali o kulang?{" "}
            <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className="paper-link">
              I-report sa GitHub
            </a>
            .
          </p>
        </div>
      </section>

      <section className="paper-group" aria-labelledby="support">
        <h2 id="support">Suportahan</h2>
        <div className="paper-text">
          <p>
            Libre ang <span translate="no">PapelessPH</span>. Kung nakatulong ito sa&apos;yo, pwede mo akong ilibre ng kape.</p>
          <a
            href={COFFEE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-3 w-full sm:w-auto"
          >
            <CoffeeIcon />
            Buy me a coffee
          </a>
        </div>
      </section>
    </Envelope>
  );
}
