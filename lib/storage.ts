"use client";

import { useSyncExternalStore } from "react";

export type PaperProgress = {
  variant: string;
  done: Record<string, string[]>;
  updatedAt: number;
  /** Set by the visitor once they have the paper. */
  finished?: boolean;
};
export type Progress = Record<string, PaperProgress>;

export type Reminder = {
  id: string;
  title: string;
  note: string;
  slug?: string;
  /** Epoch milliseconds. */
  at: number;
  snoozedUntil?: number;
  done: boolean;
};

const PREFIX = "papeless:";
const listeners = new Set<() => void>();
const cache = new Map<string, { raw: string | null; value: unknown }>();
// Used when localStorage is blocked or full, so the current visit still works.
const memory = new Map<string, string | null>();

function readRaw(key: string): string | null {
  if (memory.has(key)) return memory.get(key) ?? null;
  try {
    return window.localStorage.getItem(PREFIX + key);
  } catch {
    return null;
  }
}

function writeRaw(key: string, raw: string | null) {
  try {
    if (raw === null) window.localStorage.removeItem(PREFIX + key);
    else window.localStorage.setItem(PREFIX + key, raw);
    memory.delete(key);
  } catch {
    memory.set(key, raw);
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** One localStorage entry. `parse` must turn any junk into a valid value. */
function createStore<T>(key: string, empty: T, parse: (value: unknown) => T) {
  const get = (): T => {
    const raw = readRaw(key);
    const hit = cache.get(key);
    if (hit && hit.raw === raw) return hit.value as T;
    let value = empty;
    if (raw !== null) {
      try {
        value = parse(JSON.parse(raw));
      } catch {
        value = empty;
      }
    }
    cache.set(key, { raw, value });
    return value;
  };
  return {
    get,
    set: (value: T) => writeRaw(key, JSON.stringify(value)),
    clear: () => writeRaw(key, null),
    use: () => useSyncExternalStore(subscribe, get, () => empty),
  };
}

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

export const nicknameStore = createStore<string>("nickname", "", (v) =>
  typeof v === "string" ? v.slice(0, 20) : "",
);

export const progressStore = createStore<Progress>("progress", {}, (v) => {
  if (!isObject(v)) return {};
  const clean: Progress = {};
  for (const [slug, entry] of Object.entries(v)) {
    if (!isObject(entry) || typeof entry.variant !== "string" || !isObject(entry.done)) continue;
    const done: Record<string, string[]> = {};
    for (const [variant, items] of Object.entries(entry.done)) {
      if (Array.isArray(items)) done[variant] = items.filter((i) => typeof i === "string");
    }
    clean[slug] = {
      variant: entry.variant,
      done,
      updatedAt: typeof entry.updatedAt === "number" ? entry.updatedAt : 0,
      finished: entry.finished === true || undefined,
    };
  }
  return clean;
});

export const remindersStore = createStore<Reminder[]>("reminders", [], (v) => {
  if (!Array.isArray(v)) return [];
  return v.flatMap((r): Reminder[] => {
    if (!isObject(r) || typeof r.id !== "string" || typeof r.title !== "string") return [];
    if (typeof r.at !== "number" || !Number.isFinite(new Date(r.at).getTime())) return [];
    return [
      {
        id: r.id,
        title: r.title,
        note: typeof r.note === "string" ? r.note : "",
        slug: typeof r.slug === "string" ? r.slug : undefined,
        at: r.at,
        snoozedUntil: typeof r.snoozedUntil === "number" ? r.snoozedUntil : undefined,
        done: r.done === true,
      },
    ];
  });
});

/** Remembers the chosen variant and, when given, its ticked items. */
export function saveProgress(slug: string, variant: string, items?: string[]) {
  const all = progressStore.get();
  const previous = all[slug]?.done ?? {};
  progressStore.set({
    ...all,
    [slug]: {
      ...all[slug],
      variant,
      done: items ? { ...previous, [variant]: items } : previous,
      updatedAt: Date.now(),
    },
  });
}

/** Puts papers on the Continue list. Papers already there keep their ticks. */
export function addPapers(entries: { slug: string; variant: string }[]) {
  const updatedAt = Date.now();
  const added = Object.fromEntries(entries.map(({ slug, variant }) => [slug, { variant, done: {}, updatedAt }]));
  progressStore.set({ ...added, ...progressStore.get() });
}

export function setPaperFinished(slug: string, finished: boolean) {
  const all = progressStore.get();
  if (all[slug]) progressStore.set({ ...all, [slug]: { ...all[slug], finished: finished || undefined, updatedAt: Date.now() } });
}

export function removePaper(slug: string) {
  progressStore.set(Object.fromEntries(Object.entries(progressStore.get()).filter(([key]) => key !== slug)));
}

/** Undoes removePaper, unless the paper was started again in the meantime. */
export function restorePaper(slug: string, entry: PaperProgress) {
  progressStore.set({ [slug]: entry, ...progressStore.get() });
}

export function saveReminder(reminder: Reminder) {
  const rest = remindersStore.get().filter((r) => r.id !== reminder.id);
  remindersStore.set([...rest, reminder].sort((a, b) => a.at - b.at));
}

export function updateReminder(id: string, patch: Partial<Reminder>) {
  remindersStore.set(remindersStore.get().map((r) => (r.id === id ? { ...r, ...patch } : r)));
}

export function deleteReminder(id: string) {
  remindersStore.set(remindersStore.get().filter((r) => r.id !== id));
}

export function clearAllData() {
  nicknameStore.clear();
  progressStore.clear();
  remindersStore.clear();
}

const noop = () => () => {};
/** False on the server and during hydration, true once browser data is readable. */
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);
