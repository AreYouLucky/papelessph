export type CategoryId =
  | "civil"
  | "ids"
  | "clearances"
  | "work"
  | "exams"
  | "local"
  | "special"
  | "business";

export type Requirement = {
  label: string;
  hint?: string;
  /** Only needed in this situation. Shown separately and not counted in progress. */
  when?: string;
  /** Not confirmed on an official source. */
  unverified?: boolean;
};

export type Variant = {
  id: string;
  name: string;
  requirements: Requirement[];
  steps: string[];
  fee: string;
  time: string;
  /** Details that could not be confirmed on an official source. */
  check?: string[];
};

export type Source = { label: string; url: string };

export type Paper = {
  slug: string;
  name: string;
  emoji: string;
  agency: string;
  category: CategoryId;
  blurb: string;
  keywords?: string[];
  where: string;
  variesByLgu?: boolean;
  variants: Variant[];
  sources: Source[];
  lastChecked: string;
};
