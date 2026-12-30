
import { useMemo, useState } from "react";
import {
  BookOpen, Search, Globe2, Map, History, Volume2,
  Bookmark, PlusCircle, Menu, X, ShieldCheck, Filter
} from "lucide-react";
import { entries, type Entry, type EntryCategory } from "./data";

type Section =
  | "home"
  | "encyclopedia"
  | "regions"
  | "world"
  | "history"
  | "favorites"
  | "contribute";

const categories: EntryCategory[] = [
  "Diretta",
  "Articolata",
  "Dialettale",
  "Variante locale"
];

export default function App() {
  const [section, setSection] = useState<Section>("home");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [showMenu, setShowMenu] = useState(false);
  const [category, setCategory] = useState("");
  const [region, setRegion] = useState("");
  const [province, setProvince] = useState("");
  const [locality, setLocality] = useState("");
  const [proposal, setProposal] = useState({
    expression: "",
    language: "",
    country: "",
    region: "",
    meaning: "",
    source: ""
  });
  const [sent, setSent] = useState(false);

  const regions = useMemo(
    () => [...new Set(entries.map(e => e.region).filter(Boolean))].sort(),
    []
  );

  const provinces = useMemo(
    () => [...new Set(
      entries
        .filter(e => !region || e.region === region)
        .map(e => e.province)
        .filter(Boolean)
    )].sort(),
    [region]
  );

  const localities = useMemo(
    () => [...new Set(
      entries
        .filter(e =>
          (!region || e.region === region) &&
          (!province || e.province === province)
        )
        .map(e => e.locality)
        .filter(Boolean)
    )].sort(),
    [region, province]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return entries.filter(e => {
      const searchable = [
        e.expression,
        e.language,
        e.country,
        e.region,
        e.province,
        e.locality,
        e.category,
        e.meaning,
        e.context,
        e.etymology,
        e.literalTranslation,
        ...(e.variants || [])
      ].some(v => (v || "").toLowerCase().includes(q));

      if (!searchable) return false;
      if (category && e.category !== category) return false;
      if (region && e.region !== region) return false;
      if (province && e.province !== province) return false;
      if (locality && e.locality !== locality) return false;

      if (section === "favorites") {
        return saved.includes(e.id);
      }

      if (section === "regions") {
        return e.country === "Italia";
      }

      if (section === "world") {
        return e.country !== "Italia";
      }

      if (section === "history") {
        return Boolean(e.etymology || e.dateAdded || e.lastReviewed);
      }

      return true;
    });
  }, [
    query, category, region, province, locality,
    section, saved
  ]);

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

  function resetFilters() {
    setQuery("");
    setCategory("");
    setRegion("");
    setProvince("");
    setLocality("");
  }

  function statusLabel(status: string) {
    if (status === "verified") return "VERIFICATA";
    if (status === "pending") return "IN REVISIONE";
    return "NON VERIFICATA";
  }

  function openSection(next: Section) {
    setSection(next);
    setSelected(null);
    setShowMenu(false);
    resetFilters();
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
            onClick={() => openSection(id)}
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
                  Un archivio linguistico dedicato alle bestemmie
                  esplicite, alle forme articolate e alle varianti
                  dialettali delle culture del mondo.
                </p>
                <button
                  className="gold-button"
                  onClick={() => openSection("encyclopedia")}
                >
                  ESPLORA L'ENCICLOPEDIA <span>↗</span>
                </button>
                <div className="hero-seal">B</div>
              </div>

              <div className="section-head">
                <div>
                  <div className="eyebrow">IL PATRIMONIO LINGUISTICO</div>
                  <h2>Esplora l'archivio</h2>
                </div>
                <span className="muted">{entries.length} VOCI</span>
              </div>

              <div className="feature-grid">
                {[
                  {
                    icon: BookOpen,
                    title: "Enciclopedia",
                    desc: "Tutte le espressioni",
                    go: "encyclopedia" as Section
                  },
                  {
                    icon: Map,
                    title: "Italia e dialetti",
                    desc: "Regioni e territori",
                    go: "regions" as Section
                  },
                  {
                    icon: Globe2,
                    title: "Mondo",
                    desc: "Lingue internazionali",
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
                    onClick={() => openSection(go)}
                  >
                    <Icon />
                    <b>{title}</b>
                    <span>{desc}</span>
                    <small>SCOPRI ↗</small>
                  </button>
                ))}
              </div>

              <div className="notice">
                <b>Un archivio linguistico documentato.</b>
                <span>
                  Le voci vengono accompagnate da informazioni
                  geografiche, linguistiche e fonti consultabili.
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
                    Segnala un'espressione e indica il territorio
                    e una fonte utile alla verifica.
                  </p>

                  {sent ? (
                    <div className="success">
                      Proposta compilata. L'invio al sistema editoriale
                      sarà disponibile dopo il collegamento del backend.
                    </div>
                  ) : (
                    <form
                      onSubmit={e => {
                        e.preventDefault();
                        setSent(true);
                      }}
                    >
                      <label>
                        Espressione completa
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
                          Lingua o dialetto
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
                        Regione o territorio
                        <input
                          value={proposal.region}
                          onChange={e =>
                            setProposal({
                              ...proposal,
                              region: e.target.value
                            })
                          }
                        />
                      </label>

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
                      placeholder="Cerca espressioni, lingue, territori..."
                      value={query}
                      onChange={e => setQuery(e.target.value)}
                    />
                    <span>{filtered.length} RISULTATI</span>
                  </div>

                  <div className="panel" style={{ marginTop: 18, padding: 18 }}>
                    <div className="eyebrow">
                      <Filter size={14} /> FILTRA L'ARCHIVIO
                    </div>

                    <label>
                      Categoria
                      <select
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                      >
                        <option value="">Tutte le categorie</option>
                        {categories.map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </label>

                    <label>
                      Regione
                      <select
                        value={region}
                        onChange={e => {
                          setRegion(e.target.value);
                          setProvince("");
                          setLocality("");
                        }}
                      >
                        <option value="">Tutte le regioni</option>
                        {regions.map(r => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </label>

                    <label>
                      Provincia
                      <select
                        value={province}
                        onChange={e => {
                          setProvince(e.target.value);
                          setLocality("");
                        }}
                      >
                        <option value="">Tutte le province</option>
                        {provinces.map(p => (
                          <option key={p} value={p}>{p}</option>
                        ))}
                      </select>
                    </label>

                    <label>
                      Località
                      <select
                        value={locality}
                        onChange={e => setLocality(e.target.value)}
                      >
                        <option value="">Tutte le località</option>
                        {localities.map(l => (
                          <option key={l} value={l}>{l}</option>
                        ))}
                      </select>
                    </label>

                    <button className="outline-button" onClick={resetFilters}>
                      AZZERA FILTRI
                    </button>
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
                            {e.province ? ` · ${e.province}` : ""}
                          </div>
                          <h3>{e.expression}</h3>
                          <p>{e.meaning}</p>
                          <small>{e.category.toUpperCase()}</small>
                        </div>
                        <span className={`status ${e.status}`}>
                          {statusLabel(e.status)}
                        </span>
                      </button>
                    ))}

                    {filtered.length === 0 && (
                      <div className="empty">
                        Nessuna voce corrispondente.
                        L'archivio è in fase di popolamento.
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
                  {active.province ? ` · ${active.province}` : ""}
                  {active.locality ? ` · ${active.locality}` : ""}
                </div>

                <p>{active.meaning}</p>

                <div className="detail-row">
                  <b>Categoria</b>
                  <span>{active.category}</span>
                </div>

                {active.pronunciation && (
                  <div className="detail-row">
                    <b>Pronuncia</b>
                    <span>{active.pronunciation}</span>
                  </div>
                )}

                {active.literalTranslation && (
                  <div className="detail-row">
                    <b>Traduzione letterale</b>
                    <span>{active.literalTranslation}</span>
                  </div>
                )}

                {active.context && (
                  <div className="detail-row">
                    <b>Contesto</b>
                    <span>{active.context}</span>
                  </div>
                )}

                {active.etymology && (
                  <div className="detail-row">
                    <b>Etimologia</b>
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
                    <b>Documentazione</b>
                    <a
                      href={active.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Consulta la fonte ↗
                    </a>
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
          COLLABORATIVA <span>·</span> PROTOTIPO 0.3
        </footer>
      </main>
    </div>
  );
}
