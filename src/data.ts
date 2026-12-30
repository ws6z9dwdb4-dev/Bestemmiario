export type Entry = {
  id: string; expression: string; language: string; country: string;
  region?: string; category: string; meaning: string; status: "verified" | "unverified";
  notes: string; source: string;
};

// Seed dimostrativo: non contiene espressioni blasfeme inventate né attribuzioni storiche non verificate.
export const entries: Entry[] = [
  { id: "DEMO-001", expression: "Voce dimostrativa", language: "Italiano", country: "Italia", region: "Abruzzo", category: "Scheda esempio", meaning: "Questa è una scheda segnaposto per mostrare la struttura dell'enciclopedia.", status: "unverified", notes: "Da sostituire con una voce documentata e revisionata.", source: "Nessuna fonte associata" },
  { id: "DEMO-002", expression: "Esempio linguistico", language: "Spagnolo", country: "Spagna", category: "Scheda esempio", meaning: "Esempio di voce internazionale; non rappresenta un'espressione reale.", status: "unverified", notes: "La traduzione e il contesto culturale dovranno essere verificati.", source: "Nessuna fonte associata" }
];