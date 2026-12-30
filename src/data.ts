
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

export const entries: Entry[] = [
  {
    id: "IT-001",
    expression: "Porco Dio",
    language: "Italiano",
    country: "Italia",
    category: "Diretta",
    meaning: "Bestemmia esplicita e volgare rivolta direttamente a Dio.",
    status: "unverified",
    context: "Imprecazione usata per esprimere rabbia, frustrazione o esasperazione.",
    notes: "Voce da sottoporre a verifica lessicografica.",
    source: "Documentazione da integrare"
  },
  {
    id: "IT-002",
    expression: "Dio cane",
    language: "Italiano",
    country: "Italia",
    category: "Diretta",
    meaning: "Bestemmia che associa direttamente Dio a un epiteto ingiurioso.",
    status: "unverified",
    context: "Imprecazione colloquiale fortemente offensiva.",
    notes: "Voce da sottoporre a verifica lessicografica.",
    source: "Documentazione da integrare"
  },
  {
    id: "IT-003",
    expression: "Mannaggia a Dio",
    language: "Italiano",
    country: "Italia",
    category: "Articolata",
    meaning: "Imprecazione esplicita rivolta a Dio.",
    status: "unverified",
    context: "Espressione di rabbia o esasperazione.",
    notes: "Voce da sottoporre a verifica lessicografica.",
    source: "Documentazione da integrare"
  },
  {
    id: "IT-004",
    expression: "Mannaggia alla Madonna",
    language: "Italiano",
    country: "Italia",
    category: "Articolata",
    meaning: "Imprecazione volgare rivolta alla figura della Madonna.",
    status: "unverified",
    context: "Espressione di rabbia, frustrazione o disappunto.",
    notes: "Voce da sottoporre a verifica lessicografica.",
    source: "Documentazione da integrare"
  },
  {
    id: "IT-005",
    expression: "Porca Madonna",
    language: "Italiano",
    country: "Italia",
    category: "Diretta",
    meaning: "Bestemmia volgare rivolta alla Madonna.",
    status: "unverified",
    context: "Imprecazione colloquiale.",
    notes: "Voce da sottoporre a verifica lessicografica.",
    source: "Documentazione da integrare"
  },
  {
    id: "IT-006",
    expression: "Dio bastardo",
    language: "Italiano",
    country: "Italia",
    category: "Diretta",
    meaning: "Bestemmia costruita mediante un epiteto ingiurioso rivolto a Dio.",
    status: "unverified",
    context: "Imprecazione fortemente offensiva.",
    notes: "Voce da sottoporre a verifica lessicografica.",
    source: "Documentazione da integrare"
  }
];
