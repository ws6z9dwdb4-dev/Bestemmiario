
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
    expression: "Porco mondo",
    language: "Italiano",
    country: "Italia",
    category: "Espressione blasfema",
    meaning: "Formula imprecativa blasfema attestata nel lessico italiano.",
    status: "verified",
    context: "Espressione appartenente al linguaggio popolare e al turpiloquio.",
    notes: "La fonte attesta la locuzione, ma non ne ricostruisce una storia autonoma.",
    source: "Treccani, Vocabolario, voce porco",
    sourceUrl: "https://www.treccani.it/vocabolario/porco/"
  },
  {
    id: "IT-002",
    expression: "Porco diavolo",
    language: "Italiano",
    country: "Italia",
    category: "Espressione blasfema",
    meaning: "Formula imprecativa blasfema attestata nel lessico italiano.",
    status: "verified",
    context: "Espressione popolare usata nel linguaggio imprecativo.",
    notes: "Attestazione lessicografica della locuzione.",
    source: "Treccani, Vocabolario, voce porco",
    sourceUrl: "https://www.treccani.it/vocabolario/porco/"
  },
  {
    id: "IT-003",
    expression: "Porco cane",
    language: "Italiano",
    country: "Italia",
    category: "Espressione blasfema",
    meaning: "Formula imprecativa blasfema attestata nel lessico italiano.",
    status: "verified",
    context: "Forma del linguaggio popolare e imprecativo.",
    notes: "La fonte attesta la locuzione tra le espressioni blasfeme.",
    source: "Treccani, Vocabolario, voce porco",
    sourceUrl: "https://www.treccani.it/vocabolario/porco/"
  },
  {
    id: "IT-004",
    expression: "Porco Giuda",
    language: "Italiano",
    country: "Italia",
    category: "Espressione blasfema",
    meaning: "Formula imprecativa blasfema che richiama il nome di Giuda.",
    status: "verified",
    context: "Espressione del linguaggio popolare.",
    notes: "La locuzione è registrata tra gli esempi lessicografici della voce porco.",
    source: "Treccani, Vocabolario, voce porco",
    sourceUrl: "https://www.treccani.it/vocabolario/porco/"
  },
  {
    id: "IT-005",
    expression: "Porca miseria",
    language: "Italiano",
    country: "Italia",
    category: "Imprecazione popolare",
    meaning: "Esclamazione popolare che esprime dispetto o disappunto.",
    status: "verified",
    context: "Usata per manifestare irritazione, sorpresa o frustrazione.",
    notes: "La definizione è documentata dal Vocabolario Treccani.",
    source: "Treccani, Vocabolario, voce porca miseria",
    sourceUrl: "https://www.treccani.it/vocabolario/ricerca/Porca%2Bmiseria%21/"
  },
  {
    id: "IT-006",
    expression: "Mannaggia",
    language: "Italiano",
    country: "Italia",
    region: "Italia centro-meridionale",
    category: "Imprecazione popolare",
    meaning: "Imprecazione rivolta contro una persona, un avvenimento o una cosa; spesso esprime sfogo o disappunto.",
    status: "verified",
    pronunciation: "mannàggia",
    context: "Diffusa nell'Italia centro-meridionale e utilizzata anche da sola come esclamazione.",
    etymology: "Deriva dalla locuzione meridionale mal n'aggia, cioè male ne abbia.",
    variants: ["Mannaggia la miseria", "Mannaggia la iella"],
    notes: "Origine, significato e diffusione sono riportati dal Vocabolario Treccani.",
    source: "Treccani, Vocabolario, voce mannaggia",
    sourceUrl: "https://www.treccani.it/vocabolario/ricerca/mannaggia/"
  }
];
