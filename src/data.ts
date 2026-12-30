
export type EntryStatus = "verified" | "unverified" | "pending";

export type Entry = {
  id: string;
  expression: string;
  language: string;
  country: string;
  region?: string;
  category: string;
  meaning: string;
  status: EntryStatus;

  // Approfondimento linguistico
  pronunciation?: string;
  literalTranslation?: string;
  context?: string;
  etymology?: string;
  variants?: string[];

  // Documentazione
  notes: string;
  source: string;
  sourceUrl?: string;
  dateAdded?: string;
  lastReviewed?: string;
};

export const entries: Entry[] = [];
