"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { nicknameStore, useHydrated } from "@/lib/storage";
import { Mascot } from "./Mascot";

export function Welcome() {
  const router = useRouter();
  const hydrated = useHydrated();
  const nickname = nicknameStore.use();
  const [renaming, setRenaming] = useState(false);
  const [error, setError] = useState("");
  const returning = nickname !== "" && !renaming;

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget).get("nickname") ?? "").trim();
    if (!name) {
      setError("Lagay ka muna ng nickname, kahit ano!");
      return;
    }
    nicknameStore.set(name.slice(0, 20));
    router.push("/papers");
  }

  return (
    <section className="my-auto grid items-center gap-2 md:grid-cols-2 md:gap-10">
      <Mascot className="mx-auto w-52 sm:w-64 md:w-full md:max-w-sm" />

      {/* Hidden until localStorage is readable, so returning users never see the form flash. */}
      <div className={`sheet p-6 sm:p-8 ${hydrated ? "" : "invisible"}`}>
        {returning ? (
          <>
            <h1 className="text-4xl font-extrabold break-words sm:text-5xl">Uy, {nickname}! Welcome back.</h1>
            <p className="mt-3 text-lg">Ituloy na natin ang mga papel mo?</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link href="/papers" className="btn btn-primary">
                Tara, ituloy natin
              </Link>
              <button type="button" className="text-link min-h-11" onClick={() => setRenaming(true)}>
                Palitan ang nickname
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={submit} noValidate>
            <h1 className="text-4xl font-extrabold sm:text-5xl">Hi! Ako si Papel.</h1>
            <p className="mt-3 text-lg">
              Tutulungan kitang ihanda ang government papers mo, para isang punta lang.
            </p>
            <label htmlFor="nickname" className="mt-6 block font-extrabold">
              Ano&apos;ng nickname mo?
            </label>
            <input
              id="nickname"
              name="nickname"
              className="field mt-2"
              maxLength={20}
              autoComplete="nickname"
              placeholder="Hal. Bea"
              defaultValue={nickname}
              aria-invalid={error !== ""}
              aria-describedby={error ? "nickname-error" : undefined}
              onChange={() => setError("")}
            />
            {error && (
              <p id="nickname-error" role="alert" className="mt-2 font-bold text-berry">
                {error}
              </p>
            )}
            <button type="submit" className="btn btn-primary mt-5 w-full sm:w-auto">
              Tara, simulan natin
            </button>
            <p className="mt-4 text-sm text-ink-soft">Sa browser mo lang ito naka-save. Walang account.</p>
          </form>
        )}
      </div>
    </section>
  );
}
