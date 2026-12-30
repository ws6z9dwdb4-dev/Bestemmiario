
export type EntryStatus = "verified" | "unverified" | "pending";

export type EntryCategory =
  | "Diretta"
  | "Articolata"
  | "Dialettale"
  | "Variante locale";

export type Entry = {
  id: string;
  expression: string;
  language: string;
  country: string;
  region?: string;
  province?: string;
  locality?: string;

  category: EntryCategory;
  meaning: string;
  status: EntryStatus;

  pronunciation?: string;
  literalTranslation?: string;
  context?: string;
  etymology?: string;
  variants?: string[];

  notes: string;
  source: string;
  sourceUrl?: string;
  dateAdded?: string;
  lastReviewed?: string;
};

export const entries: Entry[] = [];
