
import { useMemo, useState } from "react";
import {
  BookOpen, Search, Globe2, Map, History, Volume2,
  Bookmark, PlusCircle, Menu, X, ShieldCheck
} from "lucide-react";
import { entries } from "./data";

type Section =
  | "home"
  | "encyclopedia"
  | "regions"
  | "world"
  | "history"
  | "favorites"
  | "contribute";

export default function App() {
  const [section, setSection] = useState<Section>("home");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [showMenu, setShowMenu] = useState(false);
  const [proposal, setProposal] = useState({
    expression: "",
    language: "",
    country: "",
    meaning: "",
    source: ""
  });
  const [sent, setSent] = useState(false);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();

    return entries.filter(e => {
      const searchable = [
        e.expression,
        e.language,
        e.country,
        e.region,
        e.category,
        e.meaning,
        e.context,
        e.etymology,
        e.literalTranslation,
        ...(e.variants || [])
      ].some(v => (v || "").toLowerCase().includes(q));

      if (!searchable) return false;

      if (section === "favorites") {
        return saved.includes(e.id);
      }

      if (section === "regions") {
        return e.country.toLowerCase() === "italia";
      }

      if (section === "world") {
        return e.country.toLowerCase() !== "italia";
      }

      if (section === "history") {
        return Boolean(e.etymology || e.dateAdded || e.lastReviewed);
      }

      return true;
    });
  }, [query, section, saved]);

  const active = entries.find(e => e.id === selected);

  const nav = [
    ["home", "Panoramica", BookOpen],
    ["encyclopedia", "Enciclopedia", Search],
    ["regions", "Italia e dialetti", Map],
    ["world", "Mondo", Globe2],
    ["history", "Storia", History],
    ["favorites", "Preferiti", Bookmark],
    ["contribute", "Contribuisci", PlusCircle]
  ] as const;

  function toggleSave(id: string) {
    setSaved(s =>
      s.includes(id) ? s.filter(x => x !== id) : [...s, id]
    );
  }

  function statusLabel(status: string) {
    if (status === "verified") return "VERIFICATA";
    if (status === "pending") return "IN REVISIONE";
    return "NON VERIFICATA";
  }

  return (
    <div className="shell">
      <aside className={`sidebar ${showMenu ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">B</div>
          <div>
            <b>BESTEMMIARIO</b>
            <small>ENCICLOPEDIA UNIVERSALE</small>
          </div>
          <button className="close" onClick={() => setShowMenu(false)}>
            <X />
          </button>
        </div>

        <div className="side-label">ESPLORA</div>

        {nav.map(([id, label, Icon]) => (
          <button
            key={id}
            className={`nav-item ${section === id ? "active" : ""}`}
            onClick={() => {
              setSection(id);
              setSelected(null);
              setShowMenu(false);
            }}
          >
            <Icon size={17} />
            {label}
          </button>
        ))}

        <div className="sidebar-bottom">
          <ShieldCheck size={16} />
          <span>Archivio con verifica editoriale</span>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="menu" onClick={() => setShowMenu(true)}>
            <Menu />
          </button>
          <div className="crumb">
            ARCHIVIO <span>/</span> {section.toUpperCase()}
          </div>
          <div className="top-right">
            EDIZIONE DIGITALE <i />
          </div>
        </header>

        <div className="content">
          {section === "home" && (
            <>
              <div className="hero">
                <div className="eyebrow">LINGUA · STORIA · CULTURA</div>
                <h1>Le parole hanno<br /><em>una storia.</em></h1>
                <p>
                  Un archivio internazionale dedicato alle espressioni
                  blasfeme, alle imprecazioni e al linguaggio popolare
                  nelle culture del mondo.
                </p>
                <button
                  className="gold-button"
                  onClick={() => setSection("encyclopedia")}
                >
                  ESPLORA L'ENCICLOPEDIA <span>↗</span>
                </button>
                <div className="hero-seal">B</div>
              </div>

              <div className="section-head">
                <div>
                  <div className="eyebrow">IL PATRIMONIO LINGUISTICO</div>
                  <h2>Esplora per categoria</h2>
                </div>
                <span className="muted">EDIZIONE 01</span>
              </div>

              <div className="feature-grid">
                {[
                  {
                    icon: BookOpen,
                    title: "Enciclopedia",
                    desc: "Voci, significati e varianti",
                    go: "encyclopedia" as Section
                  },
                  {
                    icon: Map,
                    title: "Italia e dialetti",
                    desc: "Territori e tradizioni locali",
                    go: "regions" as Section
                  },
                  {
                    icon: Globe2,
                    title: "Mondo",
                    desc: "Lingue e culture internazionali",
                    go: "world" as Section
                  },
                  {
                    icon: History,
                    title: "Storia",
                    desc: "Origini e attestazioni",
                    go: "history" as Section
                  }
                ].map(({ icon: Icon, title, desc, go }) => (
                  <button
                    className="feature"
                    key={title}
                    onClick={() => setSection(go)}
                  >
                    <Icon />
                    <b>{title}</b>
                    <span>{desc}</span>
                    <small>SCOPRI ↗</small>
                  </button>
                ))}
              </div>

              <div className="notice">
                <b>Un archivio collaborativo, una responsabilità condivisa.</b>
                <span>
                  Ogni contributo può arricchire la raccolta. Le voci
                  vengono distinte tra verificate e non ancora verificate.
                </span>
              </div>
            </>
          )}

          {section !== "home" && (
            <>
              <div className="eyebrow">BESTEMMIARIO / ARCHIVIO</div>
              <h1 className="page-title">
                {nav.find(n => n[0] === section)?.[1]}
              </h1>

              {section === "contribute" ? (
                <div className="panel form-panel">
                  <h3>Proponi una nuova voce</h3>
                  <p>
                    Inserisci informazioni attendibili. Le proposte
                    saranno sottoposte a revisione prima della pubblicazione.
                  </p>

                  {sent ? (
                    <div className="success">
                      Proposta compilata. L'invio al sistema editoriale
                      sarà disponibile quando collegheremo il backend.
                    </div>
                  ) : (
                    <form
                      onSubmit={e => {
                        e.preventDefault();
                        setSent(true);
                      }}
                    >
                      <label>
                        Espressione
                        <input
                          required
                          value={proposal.expression}
                          onChange={e =>
                            setProposal({
                              ...proposal,
                              expression: e.target.value
                            })
                          }
                        />
                      </label>

                      <div className="two">
                        <label>
                          Lingua
                          <input
                            required
                            value={proposal.language}
                            onChange={e =>
                              setProposal({
                                ...proposal,
                                language: e.target.value
                              })
                            }
                          />
                        </label>
                        <label>
                          Paese
                          <input
                            required
                            value={proposal.country}
                            onChange={e =>
                              setProposal({
                                ...proposal,
                                country: e.target.value
                              })
                            }
                          />
                        </label>
                      </div>

                      <label>
                        Significato e contesto
                        <textarea
                          required
                          value={proposal.meaning}
                          onChange={e =>
                            setProposal({
                              ...proposal,
                              meaning: e.target.value
                            })
                          }
                        />
                      </label>

                      <label>
                        Fonte o riferimento
                        <input
                          value={proposal.source}
                          onChange={e =>
                            setProposal({
                              ...proposal,
                              source: e.target.value
                            })
                          }
                        />
                      </label>

                      <button className="gold-button">
                        INVIA PROPOSTA ↗
                      </button>
                    </form>
                  )}
                </div>
              ) : (
                <>
                  <div className="searchbox">
                    <Search size={18} />
                    <input
                      placeholder="Cerca espressioni, lingue, paesi, significati..."
                      value={query}
                      onChange={e => setQuery(e.target.value)}
                    />
                    <span>{filtered.length} RISULTATI</span>
                  </div>

                  <div className="entry-list">
                    {filtered.map(e => (
                      <button
                        className="entry"
                        key={e.id}
                        onClick={() => setSelected(e.id)}
                      >
                        <div>
                          <div className="entry-meta">
                            {e.language} · {e.country}
                            {e.region ? ` · ${e.region}` : ""}
                          </div>
                          <h3>{e.expression}</h3>
                          <p>{e.meaning}</p>
                        </div>
                        <span className={`status ${e.status}`}>
                          {statusLabel(e.status)}
                        </span>
                      </button>
                    ))}

                    {filtered.length === 0 && (
                      <div className="empty">
                        Nessuna voce corrispondente. L'archivio è ancora
                        in fase di popolamento.
                      </div>
                    )}
                  </div>
                </>
              )}
            </>
          )}

          {active && (
            <div
              className="modal-backdrop"
              onClick={() => setSelected(null)}
            >
              <div
                className="detail panel"
                onClick={e => e.stopPropagation()}
              >
                <button
                  className="modal-close"
                  onClick={() => setSelected(null)}
                >
                  <X />
                </button>

                <div className="eyebrow">
                  SCHEDA ENCICLOPEDICA · {active.id}
                </div>

                <h2>{active.expression}</h2>

                <div className="entry-meta">
                  {active.language} · {active.country}
                  {active.region ? ` · ${active.region}` : ""}
                </div>

                <p>{active.meaning}</p>

                {active.literalTranslation && (
                  <div className="detail-row">
                    <b>Traduzione letterale</b>
                    <span>{active.literalTranslation}</span>
                  </div>
                )}

                {active.pronunciation && (
                  <div className="detail-row">
                    <b>Pronuncia</b>
                    <span>{active.pronunciation}</span>
                  </div>
                )}

                {active.context && (
                  <div className="detail-row">
                    <b>Contesto culturale</b>
                    <span>{active.context}</span>
                  </div>
                )}

                {active.etymology && (
                  <div className="detail-row">
                    <b>Etimologia e storia</b>
                    <span>{active.etymology}</span>
                  </div>
                )}

                {active.variants && active.variants.length > 0 && (
                  <div className="detail-row">
                    <b>Varianti</b>
                    <span>{active.variants.join(" · ")}</span>
                  </div>
                )}

                <div className="detail-row">
                  <b>Categoria</b>
                  <span>{active.category}</span>
                </div>

                <div className="detail-row">
                  <b>Stato editoriale</b>
                  <span>{statusLabel(active.status)}</span>
                </div>

                {active.notes && (
                  <div className="detail-row">
                    <b>Note</b>
                    <span>{active.notes}</span>
                  </div>
                )}

                {active.source && (
                  <div className="detail-row">
                    <b>Fonte</b>
                    <span>{active.source}</span>
                  </div>
                )}

                {active.sourceUrl && (
                  <div className="detail-row">
                    <b>Collegamento alla fonte</b>
                    <a
                      href={active.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Consulta la documentazione ↗
                    </a>
                  </div>
                )}

                {active.dateAdded && (
                  <div className="detail-row">
                    <b>Inserita il</b>
                    <span>{active.dateAdded}</span>
                  </div>
                )}

                {active.lastReviewed && (
                  <div className="detail-row">
                    <b>Ultima revisione</b>
                    <span>{active.lastReviewed}</span>
                  </div>
                )}

                <div className="detail-actions">
                  <button
                    className="outline-button"
                    onClick={() => toggleSave(active.id)}
                  >
                    <Bookmark size={16} />
                    {saved.includes(active.id)
                      ? "RIMUOVI DAI PREFERITI"
                      : "SALVA NEI PREFERITI"}
                  </button>

                  <button
                    className="outline-button"
                    disabled
                    title="Audio disponibile dopo il collegamento del servizio audio"
                  >
                    <Volume2 size={16} />
                    AUDIO IN ARRIVO
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <footer>
          BESTEMMIARIO <span>·</span> ENCICLOPEDIA LINGUISTICA
          COLLABORATIVA <span>·</span> PROTOTIPO 0.2
        </footer>
      </main>
    </div>
  );
}
