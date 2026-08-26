const { useState, useEffect, useMemo, useCallback } = React;

/* ---------- TOKEN DI DESIGN ---------- */
const C = {
  navy: "#16324F",
  blue: "#2E6F9E",
  blueSoft: "#EAF2F8",
  bg: "#F2F5F7",
  white: "#FFFFFF",
  grayMed: "#8A94A6",
  grayDark: "#2B2F36",
  green: "#3A9D6F",
  amber: "#DB9A22",
  red: "#C94A4A",
  redSoft: "#FBEAEA",
  line: "#E2E7EC",
};

/* ---------- ICONE SVG (senza dipendenze esterne) ---------- */
const ICON_PATHS = {
  home: <><path d="M3 11l9-7 9 7" /><path d="M6 10v9h5v-5h2v5h5v-9" /></>,
  car: <><rect x="3" y="10" width="18" height="6" rx="2" /><circle cx="7.5" cy="18" r="1.4" /><circle cx="16.5" cy="18" r="1.4" /><path d="M5 10l1.8-4h10.4l1.8 4" /></>,
  food: <><path d="M6 8h12l-1 12H7L6 8z" /><path d="M9 8V6a3 3 0 016 0v2" /></>,
  work: <><rect x="3" y="7" width="18" height="12" rx="2" /><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" /></>,
  leisure: <><circle cx="7" cy="17" r="2.3" /><circle cx="17" cy="15" r="2.3" /><path d="M9.3 17V5l9.4-1.7V13" /></>,
  health: <path d="M12 21s-7-4.35-9.5-9A5.5 5.5 0 0112 5a5.5 5.5 0 019.5 7c-2.5 4.65-9.5 9-9.5 9z" />,
  other: <><circle cx="5" cy="12" r="1.4" /><circle cx="12" cy="12" r="1.4" /><circle cx="19" cy="12" r="1.4" /></>,
  plus: <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>,
  camera: <><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.4" /></>,
  close: <><line x1="5" y1="5" x2="19" y2="19" /><line x1="19" y1="5" x2="5" y2="19" /></>,
  trendUp: <><polyline points="3 17 9 11 13 15 21 6" /><polyline points="15 6 21 6 21 12" /></>,
  trendDown: <><polyline points="3 7 9 13 13 9 21 18" /><polyline points="15 18 21 18 21 12" /></>,
  download: <><path d="M12 3v12" /><polyline points="7 11 12 16 17 11" /><line x1="4" y1="20" x2="20" y2="20" /></>,
  trash: <><polyline points="3 6 5 6 21 6" /><path d="M8 6V4h8v2M6 6l1 14h10l1-14" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></>,
  receipt: <><path d="M6 2h12v20l-3-2-3 2-3-2-3 2z" /><line x1="9" y1="7" x2="15" y2="7" /><line x1="9" y1="11" x2="15" y2="11" /></>,
  wallet: <><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18" /><circle cx="17" cy="14" r="1.2" /></>,
  calculator: <><rect x="5" y="3" width="14" height="18" rx="2" /><line x1="8" y1="7" x2="16" y2="7" /><circle cx="8.5" cy="12" r="0.6" fill="currentColor" /><circle cx="12" cy="12" r="0.6" fill="currentColor" /><circle cx="15.5" cy="12" r="0.6" fill="currentColor" /><circle cx="8.5" cy="16" r="0.6" fill="currentColor" /><circle cx="12" cy="16" r="0.6" fill="currentColor" /><circle cx="15.5" cy="16" r="0.6" fill="currentColor" /></>,
  file: <><path d="M6 2h9l5 5v15H6z" /><polyline points="15 2 15 7 20 7" /></>,
  alert: <><path d="M12 3l10 18H2z" /><line x1="12" y1="9" x2="12" y2="14" /><circle cx="12" cy="17" r="0.6" fill="currentColor" /></>,
  check: <polyline points="4 12 9 17 20 6" />,
  lock: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></>,
  arrowLeft: <><line x1="19" y1="12" x2="5" y2="12" /><polyline points="11 6 5 12 11 18" /></>,
  pie: <><path d="M12 2a10 10 0 1010 10H12z" /><path d="M12 2v10h10" /></>,
};
function Icon({ name, size = 18, color = "currentColor", strokeWidth = 1.8, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={style}>
      {ICON_PATHS[name] || ICON_PATHS.other}
    </svg>
  );
}

/* ---------- GRAFICO A TORTA (senza dipendenze esterne) ---------- */
function PieChartCustom({ data, size = 130, innerRatio = 0.55 }) {
  const total = data.reduce((t, d) => t + d.value, 0);
  if (total <= 0) return null;
  const cx = size / 2, cy = size / 2, r = size / 2 - 3, rInner = r * innerRatio;
  let cum = 0;
  const slices = data.map((d, i) => {
    const a0 = (cum / total) * 2 * Math.PI - Math.PI / 2;
    cum += d.value;
    const a1 = (cum / total) * 2 * Math.PI - Math.PI / 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0);
    const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1);
    const xi1 = cx + rInner * Math.cos(a0), yi1 = cy + rInner * Math.sin(a0);
    const xi2 = cx + rInner * Math.cos(a1), yi2 = cy + rInner * Math.sin(a1);
    const d1 = `M ${xi1} ${yi1} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${xi2} ${yi2} A ${rInner} ${rInner} 0 ${large} 0 ${xi1} ${yi1} Z`;
    return <path key={i} d={d1} fill={d.color} />;
  });
  return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>{slices}</svg>;
}

/* ---------- DATI DI RIFERIMENTO ---------- */
const CATEGORIE = [
  { id: "casa", label: "Casa", icon: "home", color: "#2E6F9E", sub: ["Affitto/Mutuo", "Bollette", "Condominio"] },
  { id: "auto", label: "Auto", icon: "car", color: "#5B8FB9", sub: ["Carburante", "Manutenzione", "Assicurazione"] },
  { id: "cibo", label: "Cibo", icon: "food", color: "#3A9D6F", sub: ["Supermercato", "Ristoranti"] },
  { id: "lavoro", label: "Lavoro", icon: "work", color: "#8A94A6", sub: ["Strumenti", "Formazione", "Trasferte"] },
  { id: "svago", label: "Svago", icon: "leisure", color: "#DB9A22", sub: ["Cinema/Eventi", "Hobby", "Viaggi"] },
  { id: "salute", label: "Salute", icon: "health", color: "#C94A4A", sub: ["Farmacia", "Visite mediche"] },
  { id: "altro", label: "Altro", icon: "other", color: "#6B7280", sub: ["Varie"] },
];
const catById = (id) => CATEGORIE.find((c) => c.id === id) || CATEGORIE[CATEGORIE.length - 1];
const REGIONI = ["Abruzzo","Basilicata","Calabria","Campania","Emilia-Romagna","Friuli-Venezia Giulia","Lazio","Liguria","Lombardia","Marche","Molise","Piemonte","Puglia","Sardegna","Sicilia","Toscana","Trentino-Alto Adige","Umbria","Valle d'Aosta","Veneto"];

const eur = (n) => (Number.isFinite(n) ? n : 0).toLocaleString("it-IT", { style: "currency", currency: "EUR" });
const dataIT = (iso) => { if (!iso) return ""; const [y, m, d] = iso.split("-"); return `${d}/${m}/${y}`; };
const oggiISO = () => new Date().toISOString().slice(0, 10);
const meseChiave = (iso) => iso.slice(0, 7);
const nomeMese = (chiave) => { const [y, m] = chiave.split("-").map(Number); return new Date(y, m - 1, 1).toLocaleDateString("it-IT", { month: "long", year: "numeric" }); };

/* ---------- CALCOLO IRPEF (scaglioni 2024, stima indicativa) ---------- */
function calcolaIrpef({ reddito, detrazioni }) {
  const r = Math.max(0, Number(reddito) || 0);
  const s1 = Math.min(r, 28000) * 0.23;
  const s2 = Math.max(0, Math.min(r, 50000) - 28000) * 0.35;
  const s3 = Math.max(0, r - 50000) * 0.43;
  const irpefLorda = s1 + s2 + s3;
  const irpefNetta = Math.max(0, irpefLorda - (Number(detrazioni) || 0));
  const addizionali = r * 0.019;
  const totaleTasse = irpefNetta + addizionali;
  const aliquotaMedia = r > 0 ? (totaleTasse / r) * 100 : 0;
  const nettoAnnuo = Math.max(0, r - totaleTasse);
  return { irpefLorda, irpefNetta, addizionali, totaleTasse, aliquotaMedia, nettoAnnuo, nettoMensile: nettoAnnuo / 12 };
}

/* ---------- STORAGE LOCALE (IndexedDB via localStorage-safe wrapper) ---------- */
const store = {
  get(key, fallback) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { console.error("Errore salvataggio", e); } },
};

/* ---------- COMPONENTI UI DI BASE ---------- */
function Card({ children, style, dashed }) {
  return <div style={{ background: C.white, borderRadius: 14, padding: "14px 16px", border: dashed ? `1.5px dashed ${C.line}` : `1px solid ${C.line}`, ...style }}>{children}</div>;
}
function Pill({ children, bg, color }) {
  return <span style={{ background: bg, color, fontSize: 12, fontWeight: 600, padding: "3px 9px", borderRadius: 20 }}>{children}</span>;
}
function BarraProgresso({ pct, colore }) {
  return <div style={{ height: 8, background: "#EEF1F4", borderRadius: 6, overflow: "hidden" }}><div style={{ width: `${Math.min(pct, 100)}%`, height: "100%", background: colore, transition: "width .3s" }} /></div>;
}
function BottomNav({ tab, setTab }) {
  const items = [
    { id: "home", label: "Home", icon: "home" },
    { id: "budget", label: "Budget", icon: "wallet" },
    { id: "tasse", label: "Tasse", icon: "calculator" },
    { id: "report", label: "Report", icon: "file" },
    { id: "impostazioni", label: "Profilo", icon: "settings" },
  ];
  return (
    <div style={{ position: "sticky", bottom: 0, left: 0, right: 0, background: C.white, borderTop: `1px solid ${C.line}`, display: "flex", padding: "6px 2px 10px" }}>
      {items.map((it) => {
        const active = tab === it.id;
        return (
          <button key={it.id} onClick={() => setTab(it.id)} style={{ flex: 1, background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "6px 0", cursor: "pointer" }}>
            <Icon name={it.icon} size={20} color={active ? C.navy : C.grayMed} strokeWidth={active ? 2.4 : 1.8} />
            <span style={{ fontSize: 11, color: active ? C.navy : C.grayMed, fontWeight: active ? 700 : 500 }}>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}
function Header({ title, right }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 18px 6px" }}>
      <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 700, color: C.navy, margin: 0 }}>{title}</h1>
      {right}
    </div>
  );
}

/* ---------- ONBOARDING ---------- */
function Onboarding({ onDone }) {
  const [step, setStep] = useState(0);
  const passi = [
    { icon: "receipt", titolo: "Aggiungi le tue spese", testo: "Scatta una foto dello scontrino o inseriscila a mano: data, importo, negozio e categoria." },
    { icon: "wallet", titolo: "Imposta un budget", testo: "Definisci un tetto di spesa mensile per ogni categoria e ricevi un avviso se lo superi." },
    { icon: "calculator", titolo: "Stima le tue tasse", testo: "Inserisci reddito e regione per avere una stima dell'IRPEF dovuta e di quanto ti resta netto." },
  ];
  const p = passi[step];
  return (
    <div style={{ position: "fixed", inset: 0, background: C.navy, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "40px 24px 30px", zIndex: 50 }}>
      <div />
      <div style={{ textAlign: "center" }}>
        <div style={{ width: 84, height: 84, borderRadius: 24, background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 26px" }}>
          <Icon name={p.icon} size={38} color={C.white} strokeWidth={1.6} />
        </div>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", color: C.white, fontSize: 22, margin: "0 0 12px" }}>{p.titolo}</h2>
        <p style={{ color: "#C9D6E3", fontSize: 15, lineHeight: 1.5, maxWidth: 280, margin: "0 auto" }}>{p.testo}</p>
      </div>
      <div>
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 22 }}>
          {passi.map((_, i) => <div key={i} style={{ width: i === step ? 20 : 7, height: 7, borderRadius: 4, background: i === step ? C.white : "rgba(255,255,255,0.35)", transition: "all .2s" }} />)}
        </div>
        <button onClick={() => (step < 2 ? setStep(step + 1) : onDone())} style={{ width: "100%", background: C.white, color: C.navy, border: "none", borderRadius: 12, padding: "14px 0", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
          {step < 2 ? "Avanti" : "Inizia"}
        </button>
      </div>
    </div>
  );
}

/* ---------- STILI CONDIVISI ---------- */
const overlayStyle = { position: "fixed", inset: 0, background: "rgba(22,50,79,0.45)", display: "flex", alignItems: "flex-end", zIndex: 40 };
const sheetStyle = { background: C.bg, width: "100%", maxHeight: "88vh", overflowY: "auto", borderRadius: "20px 20px 0 0", padding: "18px 18px 26px" };
const labelUploadStyle = { display: "flex", flexDirection: "column", alignItems: "center", gap: 4, border: `1.5px dashed ${C.blue}`, borderRadius: 12, padding: "16px 10px", cursor: "pointer", background: C.blueSoft, textAlign: "center" };
const fieldLabel = { display: "block", fontSize: 12, color: C.grayMed, fontWeight: 600, marginBottom: 4 };
const inputStyle = { width: "100%", boxSizing: "border-box", border: `1px solid ${C.line}`, borderRadius: 10, padding: "10px 12px", fontSize: 14, background: C.white, color: C.grayDark };
const btnPrimary = { width: "100%", background: C.navy, color: C.white, border: "none", borderRadius: 12, padding: "13px 0", fontSize: 15, fontWeight: 700, cursor: "pointer" };
const btnSecondary = { width: "100%", background: "none", color: C.navy, border: `1px solid ${C.line}`, borderRadius: 12, padding: "13px 0", fontSize: 15, fontWeight: 600, cursor: "pointer" };

/* ---------- MODALE AGGIUNGI SPESA ---------- */
function ModaleSpesa({ onClose, onSalva, bloccato, onUpsell }) {
  const [foto, setFoto] = useState(null);
  const [data, setData] = useState(oggiISO());
  const [importo, setImporto] = useState("");
  const [negozio, setNegozio] = useState("");
  const [categoria, setCategoria] = useState("cibo");
  const [sottocategoria, setSottocategoria] = useState("");
  const [errore, setErrore] = useState("");

  if (bloccato) {
    return (
      <div style={overlayStyle}>
        <div style={{ ...sheetStyle, textAlign: "center", padding: "28px 24px" }}>
          <Icon name="lock" size={30} color={C.amber} style={{ marginBottom: 10 }} />
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", color: C.navy, margin: "0 0 8px" }}>Limite piano gratuito raggiunto</h3>
          <p style={{ color: C.grayMed, fontSize: 14, margin: "0 0 18px" }}>Hai registrato 30 spese questo mese. Passa a Premium per spese illimitate.</p>
          <button onClick={onUpsell} style={{ ...btnPrimary, marginBottom: 10 }}>Scopri Premium</button>
          <button onClick={onClose} style={btnSecondary}>Chiudi</button>
        </div>
      </div>
    );
  }
  function gestisciFoto(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setFoto(reader.result);
    reader.readAsDataURL(file);
  }
  function salva() {
    if (!importo || Number(importo) <= 0) { setErrore("Inserisci un importo valido."); return; }
    if (!negozio.trim()) { setErrore("Inserisci il nome del negozio o una descrizione."); return; }
    onSalva({ id: Date.now().toString(), data, importo: Number(importo), negozio: negozio.trim(), categoria, sottocategoria: sottocategoria.trim() });
  }

  return (
    <div style={overlayStyle}>
      <div style={sheetStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", color: C.navy, margin: 0, fontSize: 18 }}>Aggiungi spesa</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer" }}><Icon name="close" size={20} color={C.grayMed} /></button>
        </div>

        <label style={labelUploadStyle} htmlFor="foto-scontrino">
          {foto ? <img src={foto} alt="Scontrino allegato" style={{ width: "100%", height: 110, objectFit: "cover", borderRadius: 10 }} /> : (
            <>
              <Icon name="camera" size={22} color={C.blue} />
              <span style={{ fontSize: 13, color: C.blue, fontWeight: 600 }}>Scatta foto scontrino/fattura</span>
              <span style={{ fontSize: 11, color: C.grayMed }}>Facoltativo: usala come promemoria, poi conferma i dati sotto</span>
            </>
          )}
        </label>
        <input id="foto-scontrino" type="file" accept="image/*" capture="environment" onChange={gestisciFoto} style={{ display: "none" }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 14 }}>
          <div><span style={fieldLabel}>Data</span><input type="date" value={data} onChange={(e) => setData(e.target.value)} style={inputStyle} /></div>
          <div><span style={fieldLabel}>Importo (EUR)</span><input type="number" inputMode="decimal" placeholder="0,00" value={importo} onChange={(e) => setImporto(e.target.value)} style={{ ...inputStyle, fontFamily: "'IBM Plex Mono', monospace" }} /></div>
          <div><span style={fieldLabel}>Negozio / descrizione</span><input type="text" placeholder="Es. Esselunga, Enel, Autofficina..." value={negozio} onChange={(e) => setNegozio(e.target.value)} style={inputStyle} /></div>
          <div>
            <span style={fieldLabel}>Categoria</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {CATEGORIE.map((c) => {
                const attiva = categoria === c.id;
                return (
                  <button key={c.id} onClick={() => { setCategoria(c.id); setSottocategoria(""); }} style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 10px", borderRadius: 20, border: `1px solid ${attiva ? c.color : C.line}`, background: attiva ? c.color : C.white, cursor: "pointer" }}>
                    <Icon name={c.icon} size={14} color={attiva ? C.white : c.color} />
                    <span style={{ fontSize: 12, color: attiva ? C.white : C.grayDark, fontWeight: 600 }}>{c.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <span style={fieldLabel}>Sottocategoria (facoltativo)</span>
            <input list="sottocat" type="text" placeholder="Scegli o scrivi..." value={sottocategoria} onChange={(e) => setSottocategoria(e.target.value)} style={inputStyle} />
            <datalist id="sottocat">{catById(categoria).sub.map((s) => <option key={s} value={s} />)}</datalist>
          </div>
        </div>

        {errore && <p style={{ color: C.red, fontSize: 13, marginTop: 10 }}>{errore}</p>}
        <button onClick={salva} style={{ ...btnPrimary, marginTop: 16 }}>Salva spesa</button>
      </div>
    </div>
  );
}

/* ---------- SCHERMATA HOME ---------- */
function SchermataHome({ spese, settings, setEntrate, apriModale }) {
  const meseCorrente = meseChiave(oggiISO());
  const speseMese = spese.filter((s) => meseChiave(s.data) === meseCorrente);
  const totaleUscite = speseMese.reduce((t, s) => t + s.importo, 0);
  const entrate = settings.entrateMensili || 0;
  const saldo = entrate - totaleUscite;
  const perCategoria = CATEGORIE.map((c) => ({ name: c.label, value: speseMese.filter((s) => s.categoria === c.id).reduce((t, s) => t + s.importo, 0), color: c.color })).filter((c) => c.value > 0);
  const [editEntrate, setEditEntrate] = useState(false);
  const [valEntrate, setValEntrate] = useState(entrate);
  const recenti = [...spese].sort((a, b) => b.data.localeCompare(a.data) || Number(b.id) - Number(a.id)).slice(0, 6);

  return (
    <div style={{ paddingBottom: 90 }}>
      <Header title="TasseFacile" right={<Pill bg={settings.piano === "premium" ? "#EFE4FA" : C.blueSoft} color={settings.piano === "premium" ? "#6B3FA0" : C.blue}>{settings.piano === "premium" ? "Premium" : "Free"}</Pill>} />
      <div style={{ padding: "6px 18px" }}>
        <Card style={{ background: C.navy, border: "none" }}>
          <span style={{ color: "#AEC4D9", fontSize: 12, fontWeight: 600 }}>Saldo mensile stimato</span>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, margin: "4px 0 10px" }}>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 28, fontWeight: 700, color: saldo >= 0 ? "#8FE3BB" : "#F3A7A7" }}>{eur(saldo)}</span>
            <Icon name={saldo >= 0 ? "trendUp" : "trendDown"} size={18} color={saldo >= 0 ? "#8FE3BB" : "#F3A7A7"} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#C9D6E3" }}>
            <span>Entrate: <b style={{ color: C.white }}>{eur(entrate)}</b></span>
            <span>Uscite: <b style={{ color: C.white }}>{eur(totaleUscite)}</b></span>
          </div>
          {!editEntrate ? (
            <button onClick={() => setEditEntrate(true)} style={{ marginTop: 10, background: "rgba(255,255,255,0.12)", border: "none", color: C.white, borderRadius: 8, padding: "6px 10px", fontSize: 12, cursor: "pointer" }}>Modifica entrate mensili</button>
          ) : (
            <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
              <input type="number" value={valEntrate} onChange={(e) => setValEntrate(e.target.value)} style={{ ...inputStyle, background: "rgba(255,255,255,0.9)" }} />
              <button onClick={() => { setEntrate(Number(valEntrate) || 0); setEditEntrate(false); }} style={{ background: C.white, border: "none", borderRadius: 8, padding: "0 12px", cursor: "pointer" }}><Icon name="check" size={16} color={C.navy} /></button>
            </div>
          )}
        </Card>

        <button onClick={apriModale} style={{ ...btnPrimary, marginTop: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <Icon name="plus" size={18} color={C.white} /> Aggiungi spesa
        </button>

        <Card style={{ marginTop: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
            <Icon name="pie" size={16} color={C.navy} />
            <span style={{ fontSize: 13, fontWeight: 700, color: C.navy, textTransform: "capitalize" }}>Spese per categoria — {nomeMese(meseCorrente)}</span>
          </div>
          {perCategoria.length === 0 ? (
            <p style={{ color: C.grayMed, fontSize: 13, textAlign: "center", padding: "18px 0" }}>Nessuna spesa registrata questo mese.</p>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <PieChartCustom data={perCategoria} size={130} />
              <div style={{ display: "flex", flexDirection: "column", gap: 5, flex: 1 }}>
                {perCategoria.map((c) => (
                  <div key={c.name} style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 5, color: C.grayDark }}><span style={{ width: 8, height: 8, borderRadius: 4, background: c.color, display: "inline-block" }} />{c.name}</span>
                    <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: C.grayDark }}>{eur(c.value)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>

        <div style={{ marginTop: 16, marginBottom: 6, fontSize: 13, fontWeight: 700, color: C.navy }}>Spese recenti</div>
        {recenti.length === 0 && <p style={{ color: C.grayMed, fontSize: 13 }}>Ancora nessuna spesa. Aggiungine una per iniziare.</p>}
        {recenti.map((s) => {
          const cat = catById(s.categoria);
          return (
            <Card key={s.id} dashed style={{ marginBottom: 8, display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: cat.color + "22", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon name={cat.icon} size={16} color={cat.color} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.grayDark, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.negozio}</div>
                <div style={{ fontSize: 11, color: C.grayMed }}>{dataIT(s.data)} · {cat.label}{s.sottocategoria ? ` · ${s.sottocategoria}` : ""}</div>
              </div>
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 700, color: C.grayDark, fontSize: 14 }}>{eur(s.importo)}</div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- SCHERMATA BUDGET ---------- */
function SchermataBudget({ spese, budgets, setBudget }) {
  const meseCorrente = meseChiave(oggiISO());
  const speseMese = spese.filter((s) => meseChiave(s.data) === meseCorrente);
  return (
    <div style={{ paddingBottom: 90 }}>
      <Header title="Budget mensile" />
      <div style={{ padding: "6px 18px" }}>
        <p style={{ color: C.grayMed, fontSize: 13, marginBottom: 14 }}>Imposta un tetto di spesa per categoria. Ricevi un avviso all'80% e al superamento del 100%.</p>
        {CATEGORIE.map((c) => {
          const speso = speseMese.filter((s) => s.categoria === c.id).reduce((t, s) => t + s.importo, 0);
          const budget = budgets[c.id] || 0;
          const pct = budget > 0 ? (speso / budget) * 100 : 0;
          const colore = pct >= 100 ? C.red : pct >= 80 ? C.amber : C.green;
          return (
            <Card key={c.id} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700, color: C.grayDark }}><Icon name={c.icon} size={15} color={c.color} />{c.label}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ fontSize: 12, color: C.grayMed }}>Budget €</span>
                  <input type="number" value={budget || ""} placeholder="0" onChange={(e) => setBudget(c.id, Number(e.target.value) || 0)} style={{ width: 64, border: `1px solid ${C.line}`, borderRadius: 8, padding: "4px 6px", fontSize: 12, fontFamily: "'IBM Plex Mono', monospace" }} />
                </div>
              </div>
              <BarraProgresso pct={pct} colore={colore} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 12, fontFamily: "'IBM Plex Mono', monospace", color: C.grayMed }}>
                <span>{eur(speso)} spesi</span>
                {budget > 0 && <span>{Math.round(pct)}%</span>}
              </div>
              {budget > 0 && pct >= 80 && pct < 100 && <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 8, color: C.amber, fontSize: 12 }}><Icon name="alert" size={13} color={C.amber} /> Hai superato l'80% del budget di {c.label.toLowerCase()}.</div>}
              {budget > 0 && pct >= 100 && <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 8, color: C.red, fontSize: 12 }}><Icon name="alert" size={13} color={C.red} /> Budget di {c.label.toLowerCase()} superato.</div>}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- SCHERMATA TASSE ---------- */
function SchermataTasse({ settings, setSettings }) {
  const [reddito, setReddito] = useState(settings.reddito || "");
  const [regione, setRegione] = useState(settings.regione || REGIONI[8]);
  const [comune, setComune] = useState(settings.comune || "");
  const [detrazioni, setDetrazioni] = useState(settings.detrazioni || "");
  const [risultato, setRisultato] = useState(null);

  function calcola() {
    if (!reddito || Number(reddito) <= 0) return;
    setSettings({ ...settings, reddito, regione, comune, detrazioni });
    setRisultato(calcolaIrpef({ reddito, detrazioni }));
  }

  return (
    <div style={{ paddingBottom: 90 }}>
      <Header title="Stima IRPEF" />
      <div style={{ padding: "6px 18px" }}>
        <Card>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div><span style={fieldLabel}>Reddito lordo annuo (EUR)</span><input type="number" inputMode="decimal" placeholder="Es. 28000" value={reddito} onChange={(e) => setReddito(e.target.value)} style={{ ...inputStyle, fontFamily: "'IBM Plex Mono', monospace" }} /></div>
            <div><span style={fieldLabel}>Regione</span><select value={regione} onChange={(e) => setRegione(e.target.value)} style={inputStyle}>{REGIONI.map((r) => <option key={r} value={r}>{r}</option>)}</select></div>
            <div><span style={fieldLabel}>Comune</span><input type="text" placeholder="Es. Milano" value={comune} onChange={(e) => setComune(e.target.value)} style={inputStyle} /></div>
            <div><span style={fieldLabel}>Detrazioni base (EUR, facoltativo)</span><input type="number" inputMode="decimal" placeholder="0" value={detrazioni} onChange={(e) => setDetrazioni(e.target.value)} style={{ ...inputStyle, fontFamily: "'IBM Plex Mono', monospace" }} /></div>
          </div>
          <button onClick={calcola} style={{ ...btnPrimary, marginTop: 14 }}>Calcola stima</button>
        </Card>

        {risultato && (
          <Card style={{ marginTop: 14, background: C.navy, border: "none" }}>
            <span style={{ color: "#AEC4D9", fontSize: 12, fontWeight: 600 }}>Quanto potresti pagare di tasse</span>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 24, fontWeight: 700, color: "#F3A7A7", margin: "4px 0 10px" }}>{eur(risultato.totaleTasse)}</div>
            <div style={{ height: 1, background: "rgba(255,255,255,0.15)", margin: "10px 0" }} />
            <span style={{ color: "#AEC4D9", fontSize: 12, fontWeight: 600 }}>Quanto ti resta netto (annuo)</span>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 24, fontWeight: 700, color: "#8FE3BB", margin: "4px 0 10px" }}>{eur(risultato.nettoAnnuo)}</div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#C9D6E3", marginTop: 6 }}>
              <span>Netto mensile: <b style={{ color: C.white }}>{eur(risultato.nettoMensile)}</b></span>
              <span>Aliquota media: <b style={{ color: C.white }}>{risultato.aliquotaMedia.toFixed(1)}%</b></span>
            </div>
          </Card>
        )}
        <p style={{ color: C.grayMed, fontSize: 11, marginTop: 12, lineHeight: 1.5 }}>Stima indicativa basata sugli scaglioni IRPEF nazionali e su una media forfettaria di addizionali regionali e comunali. Non sostituisce una consulenza fiscale professionale.</p>
      </div>
    </div>
  );
}

/* ---------- SCHERMATA REPORT ---------- */
function SchermataReport({ spese, settings, onUpsell }) {
  const mesiDisponibili = useMemo(() => { const set = new Set(spese.map((s) => meseChiave(s.data))); set.add(meseChiave(oggiISO())); return [...set].sort().reverse(); }, [spese]);
  const [meseSel, setMeseSel] = useState(mesiDisponibili[0]);
  const speseMese = spese.filter((s) => meseChiave(s.data) === meseSel);
  const totMese = speseMese.reduce((t, s) => t + s.importo, 0);
  const anno = meseSel.slice(0, 4);
  const speseAnno = spese.filter((s) => s.data.startsWith(anno));
  const totAnno = speseAnno.reduce((t, s) => t + s.importo, 0);
  const perCategoriaAnno = CATEGORIE.map((c) => ({ ...c, tot: speseAnno.filter((s) => s.categoria === c.id).reduce((t, s) => t + s.importo, 0) })).filter((c) => c.tot > 0);

  function esportaCSV() {
    if (settings.piano !== "premium") { onUpsell(); return; }
    const righe = [["Data", "Negozio", "Categoria", "Sottocategoria", "Importo"]];
    speseAnno.forEach((s) => righe.push([dataIT(s.data), s.negozio, catById(s.categoria).label, s.sottocategoria || "", s.importo.toFixed(2).replace(".", ",")]));
    const csv = righe.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(";")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `spese_${anno}.csv`; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div style={{ paddingBottom: 90 }}>
      <Header title="Report" />
      <div style={{ padding: "6px 18px" }}>
        <select value={meseSel} onChange={(e) => setMeseSel(e.target.value)} style={{ ...inputStyle, marginBottom: 14, textTransform: "capitalize" }}>
          {mesiDisponibili.map((m) => <option key={m} value={m} style={{ textTransform: "capitalize" }}>{nomeMese(m)}</option>)}
        </select>
        <Card>
          <span style={{ fontSize: 12, color: C.grayMed, fontWeight: 600, textTransform: "capitalize" }}>Totale spese — {nomeMese(meseSel)}</span>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 22, fontWeight: 700, color: C.navy, margin: "4px 0" }}>{eur(totMese)}</div>
        </Card>
        <Card style={{ marginTop: 10 }}>
          <span style={{ fontSize: 12, color: C.grayMed, fontWeight: 600 }}>Totale spese — anno {anno}</span>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 22, fontWeight: 700, color: C.navy, margin: "4px 0 10px" }}>{eur(totAnno)}</div>
          {perCategoriaAnno.map((c) => (
            <div key={c.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "4px 0", borderTop: `1px solid ${C.line}` }}>
              <span style={{ color: C.grayDark }}>{c.label}</span>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: C.grayDark }}>{eur(c.tot)}</span>
            </div>
          ))}
        </Card>
        <button onClick={esportaCSV} style={{ ...btnPrimary, marginTop: 16, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          {settings.piano !== "premium" && <Icon name="lock" size={15} color={C.white} />}
          <Icon name="download" size={16} color={C.white} /> Esporta CSV per il commercialista
        </button>
        {settings.piano !== "premium" && <p style={{ fontSize: 11, color: C.grayMed, textAlign: "center", marginTop: 6 }}>Funzione riservata al piano Premium.</p>}
      </div>
    </div>
  );
}

/* ---------- SCHERMATA IMPOSTAZIONI ---------- */
function RigaImpostazione({ label, valore }) {
  return <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: 13 }}><span style={{ color: C.grayMed }}>{label}</span><span style={{ color: C.grayDark, fontWeight: 600 }}>{valore}</span></div>;
}
function SchermataImpostazioni({ settings, setSettings, spese, onCancellaTutto }) {
  const [confermaCancella, setConfermaCancella] = useState(false);
  const meseCorrente = meseChiave(oggiISO());
  const usoMensile = spese.filter((s) => meseChiave(s.data) === meseCorrente).length;
  return (
    <div style={{ paddingBottom: 90 }}>
      <Header title="Profilo e impostazioni" />
      <div style={{ padding: "6px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.navy }}>Piano {settings.piano === "premium" ? "Premium" : "Gratuito"}</div>
              <div style={{ fontSize: 12, color: C.grayMed }}>{settings.piano === "premium" ? "Spese illimitate, report PDF/CSV" : `${usoMensile}/30 spese usate questo mese`}</div>
            </div>
            <button onClick={() => setSettings({ ...settings, piano: settings.piano === "premium" ? "free" : "premium" })} style={{ background: settings.piano === "premium" ? C.redSoft : C.navy, color: settings.piano === "premium" ? C.red : C.white, border: "none", borderRadius: 10, padding: "8px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
              {settings.piano === "premium" ? "Disattiva" : "Passa a Premium"}
            </button>
          </div>
        </Card>
        <Card>
          <div style={{ fontSize: 12, color: C.grayMed, fontWeight: 600, marginBottom: 8 }}>Preferenze</div>
          <RigaImpostazione label="Lingua" valore="Italiano" />
          <RigaImpostazione label="Valuta" valore="EUR (€)" />
          <RigaImpostazione label="Formato data" valore="GG/MM/AAAA" />
        </Card>
        <Card>
          <div style={{ fontSize: 12, color: C.grayMed, fontWeight: 600, marginBottom: 6 }}>Entrate mensili nette</div>
          <input type="number" value={settings.entrateMensili || ""} onChange={(e) => setSettings({ ...settings, entrateMensili: Number(e.target.value) || 0 })} style={{ ...inputStyle, fontFamily: "'IBM Plex Mono', monospace" }} />
        </Card>
        {!confermaCancella ? (
          <button onClick={() => setConfermaCancella(true)} style={{ ...btnSecondary, color: C.red, borderColor: C.red, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <Icon name="trash" size={16} color={C.red} /> Cancella tutti i dati
          </button>
        ) : (
          <Card style={{ borderColor: C.red }}>
            <p style={{ fontSize: 13, color: C.grayDark, margin: "0 0 10px" }}>Confermi di voler cancellare tutte le spese, i budget e le impostazioni? L'operazione non è reversibile.</p>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setConfermaCancella(false)} style={{ ...btnSecondary, flex: 1 }}>Annulla</button>
              <button onClick={() => { onCancellaTutto(); setConfermaCancella(false); }} style={{ ...btnPrimary, flex: 1, background: C.red }}>Cancella</button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

/* ---------- APP PRINCIPALE ---------- */
function App() {
  const [spese, setSpese] = useState(() => store.get("tf-expenses", []));
  const [budgets, setBudgets] = useState(() => store.get("tf-budgets", {}));
  const [settings, setSettingsState] = useState(() => store.get("tf-settings", { piano: "free", entrateMensili: 0, onboardingDone: false }));
  const [tab, setTab] = useState("home");
  const [modaleAperto, setModaleAperto] = useState(false);

  const setSettings = useCallback((next) => { setSettingsState(next); store.set("tf-settings", next); }, []);
  const setEntrate = useCallback((val) => setSettings({ ...settings, entrateMensili: val }), [settings, setSettings]);
  const setBudget = useCallback((catId, val) => { const next = { ...budgets, [catId]: val }; setBudgets(next); store.set("tf-budgets", next); }, [budgets]);

  const meseCorrente = meseChiave(oggiISO());
  const usoMensile = spese.filter((s) => meseChiave(s.data) === meseCorrente).length;
  const bloccatoDaPiano = settings.piano !== "premium" && usoMensile >= 30;

  function aggiungiSpesa(spesa) {
    const next = [...spese, spesa];
    setSpese(next); store.set("tf-expenses", next);
    setModaleAperto(false);
  }
  function cancellaTutto() {
    setSpese([]); setBudgets({});
    const nuove = { piano: "free", entrateMensili: 0, onboardingDone: true };
    setSettingsState(nuove);
    store.set("tf-expenses", []); store.set("tf-budgets", {}); store.set("tf-settings", nuove);
  }
  function completaOnboarding() { setSettings({ ...settings, onboardingDone: true }); }

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: C.bg, minHeight: "100vh", maxWidth: 480, margin: "0 auto", position: "relative" }}>
      {!settings.onboardingDone && <Onboarding onDone={completaOnboarding} />}
      {tab === "home" && <SchermataHome spese={spese} settings={settings} setEntrate={setEntrate} apriModale={() => setModaleAperto(true)} />}
      {tab === "budget" && <SchermataBudget spese={spese} budgets={budgets} setBudget={setBudget} />}
      {tab === "tasse" && <SchermataTasse settings={settings} setSettings={setSettings} />}
      {tab === "report" && <SchermataReport spese={spese} settings={settings} onUpsell={() => setTab("impostazioni")} />}
      {tab === "impostazioni" && <SchermataImpostazioni settings={settings} setSettings={setSettings} spese={spese} onCancellaTutto={cancellaTutto} />}
      <BottomNav tab={tab} setTab={setTab} />
      {modaleAperto && <ModaleSpesa onClose={() => setModaleAperto(false)} onSalva={aggiungiSpesa} bloccato={bloccatoDaPiano} onUpsell={() => { setModaleAperto(false); setTab("impostazioni"); }} />}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
