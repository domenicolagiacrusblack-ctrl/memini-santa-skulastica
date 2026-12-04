// Gioco dello storyboard: 4 opere a caso (da 4 sale diverse) + 1 genere teatrale.
// Le opere e i generi sono gli stessi delle urne di carta, con lo stesso numero.
const SB_SALE = {
  polese:     { nome: "La collezione Polese",                       colore: "#b8891d" },
  peucezi:    { nome: "Antiche genti di Puglia: i Peucezi",         colore: "#2e6f8e" },
  preistoria: { nome: "Preistoria e protostoria in Terra di Bari",  colore: "#7a5f3e" },
  iapigi:     { nome: "Iapigi e Greci nella Puglia antica",         colore: "#a8432f" },
  bari:       { nome: "Archeologia di Bari",                        colore: "#3e6e3e" },
  monastero:  { nome: "Vita nel monastero",                         colore: "#5a4a8e" }
};

const SB_OPERE = [
  [1, "Gemma in pasta vitrea", "polese"],
  [2, "Diadema in argento dorato", "polese"],
  [3, "Balsamario in vetro", "polese"],
  [4, "Elmo in bronzo apulo «a pileo»", "polese"],
  [5, "Afrodite nella conchiglia", "polese"],
  [6, "Skyphos", "polese"],
  [7, "Kylix", "polese"],
  [8, "Trozzella", "polese"],
  [9, "Olla", "polese"],
  [10, "Askos", "polese"],
  [11, "Cratere a colonnette", "polese"],
  [12, "Cratere a campana", "polese"],
  [13, "Lamina", "peucezi"],
  [14, "Scudo", "peucezi"],
  [15, "Il cinturone", "peucezi"],
  [16, "I reperti della tomba 8", "peucezi"],
  [17, "Cratere a calice da Valenzano", "peucezi"],
  [18, "Cratere a campana da Bitonto", "peucezi"],
  [19, "Bronzetto di Apollo", "peucezi"],
  [20, "Pendaglio in oro con leprotto", "peucezi"],
  [21, "Dischi ornamentali in oro", "peucezi"],
  [22, "Grande contenitore del Pulo di Molfetta", "preistoria"],
  [23, "Capanna 2 di Balsignano", "preistoria"],
  [24, "Macina su calcare", "preistoria"],
  [25, "Tazze dipinte di Serra d'Alto", "preistoria"],
  [26, "Testina femminile di Cala Scizzo", "preistoria"],
  [27, "Olletta di Serra d'Alto da Palese", "preistoria"],
  [28, "Vaso a fiasco di Madonna delle Grazie", "preistoria"],
  [29, "Corredo funerario di Monte Sannace", "preistoria"],
  [30, "Corredo funerario di Porro-Regano (Andria)", "preistoria"],
  [31, "Grande olla di Giovinazzo", "preistoria"],
  [32, "Asce in bronzo tipo Manduria", "preistoria"],
  [33, "Olla con labbro ad imbuto", "iapigi"],
  [34, "Oinochoe a testa femminile", "iapigi"],
  [35, "Idria", "iapigi"],
  [36, "Anfora panatenaica", "iapigi"],
  [37, "Vaso filtro", "iapigi"],
  [38, "Situla", "iapigi"],
  [39, "Askos", "iapigi"],
  [40, "Doppio askos", "iapigi"],
  [41, "Cratere a mascheroni", "iapigi"],
  [42, "Olla", "iapigi"],
  [43, "Trozzella", "iapigi"],
  [44, "Cratere a colonnette", "iapigi"],
  [45, "Coperchio del sepolcro di Adriana Gerumda", "bari"],
  [46, "Testa bifronte in marmo (erma)", "bari"],
  [47, "Bicchiere in vetro di Largo Annunziata", "bari"],
  [48, "Cratere con la nascita di Elena dall'uovo", "bari"],
  [49, "Corredo funerario di San Pietro", "bari"],
  [50, "Reperti del villaggio di San Pietro", "bari"],
  [51, "Reperti di San Francesco della Scarpa", "bari"],
  [52, "Capanna di Santa Maria del Buon Consiglio", "bari"],
  [53, "Le ceramiche del pozzo", "monastero"]
].map(([n, nome, sala]) => ({ n, nome, sala }));

const SB_GENERI = [
  ["Tragedia", "Eroi, destino e una fine che non perdona."],
  ["Commedia", "Equivoci e risate, e alla fine tutto si sistema."],
  ["Farsa", "Comicità esagerata, gag e situazioni assurde."],
  ["Dramma", "Conflitti seri tra persone comuni."],
  ["Tragicommedia", "Si ride e si piange nella stessa scena."],
  ["Commedia dell'arte", "Maschere, lazzi e battute improvvisate."],
  ["Fliacica", "La parodia dei miti, come sui vasi apuli."],
  ["Dramma satiresco", "Satiri pasticcioni dentro un mito greco."],
  ["Parodia", "Prendete una storia famosa e ribaltatela."],
  ["Melodramma", "Tutto cantato: passioni enormi, arie e cori."],
  ["Opera buffa", "L'opera lirica che fa ridere."],
  ["Musical", "Si recita, si canta e si balla."],
  ["Mimo", "Nessuna parola: parlano gesti e corpo."],
  ["Teatro dell'assurdo", "Dialoghi senza logica, situazioni senza senso."],
  ["Giallo", "Un mistero, un colpevole, un colpo di scena."],
  ["Horror", "Paura, buio e qualcosa che non dovrebbe muoversi."],
  ["Fiaba", "C'era una volta… e una morale finale."],
  ["Monologo", "Un solo personaggio racconta tutto."],
  ["Teatro di figura", "Marionette, burattini o ombre cinesi."],
  ["Sceneggiata", "Amore, tradimento e onore, alla napoletana."],
  ["Cabaret", "Sketch brevi e battute rivolte al pubblico."]
].map(([nome, desc]) => ({ nome, desc }));

// ---------- stato ----------
const SB_KEY = "memini-storyboard-v1";
function sbLeggi() { try { return JSON.parse(localStorage.getItem(SB_KEY)) || null; } catch (e) { return null; } }
function sbSalva(s) { try { localStorage.setItem(SB_KEY, JSON.stringify(s)); } catch (e) {} }

function mescola(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// 4 opere da 4 sale diverse: così non escono due «Olla» o due «Askos» insieme
function estraiOpere(evita) {
  const scelte = [], sale = new Set();
  const pool = mescola(SB_OPERE.filter(o => !evita.includes(o.n)));
  for (const o of pool) {
    if (sale.has(o.sala)) continue;
    scelte.push(o.n); sale.add(o.sala);
    if (scelte.length === 4) break;
  }
  return scelte;
}

function nuovaEstrazione(vecchia) {
  const evita = vecchia ? vecchia.opere : [];
  let g;
  do { g = Math.floor(Math.random() * SB_GENERI.length); } while (vecchia && SB_GENERI.length > 1 && g === vecchia.genere);
  return { opere: estraiOpere(evita), genere: g, titolo: "", gruppo: (vecchia && vecchia.gruppo) || "", didascalie: ["", "", "", ""], quando: Date.now() };
}

function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
const opera = n => SB_OPERE.find(o => o.n === n);

// ---------- pagina ----------
function avviaStoryboard() {
  const $ = id => document.getElementById(id);
  let st = sbLeggi();

  function scritto() { return st && (st.titolo || st.didascalie.some(d => d.trim())); }

  function disegna(anima) {
    const area = $("estrazione");
    if (!st) { area.hidden = true; $("btn-estrai").textContent = "Estrai le carte"; return; }
    area.hidden = false;
    $("btn-estrai").textContent = "Estrai altre carte ↻";

    const g = SB_GENERI[st.genere];
    $("genere").innerHTML =
      `<div class="sb-genere ${anima ? "entra" : ""}"><small>Il vostro genere</small><b>${esc(g.nome)}</b><span>${esc(g.desc)}</span></div>`;

    $("carte").innerHTML = st.opere.map((n, i) => {
      const o = opera(n), s = SB_SALE[o.sala];
      return `<article class="sb-carta ${anima ? "entra" : ""}" style="--c:${s.colore};animation-delay:${0.12 * (i + 1)}s">
        <div class="sb-carta-top"><i class="num">${i + 1}</i><small>Vignetta ${i + 1}</small><span>n. ${String(o.n).padStart(2, "0")}</span></div>
        <h4>${esc(o.nome)}</h4>
        <div class="sb-dove"><small>Dove si trova</small><span class="sb-sala">Sala «${esc(s.nome)}»</span></div></article>`;
    }).join("");

    $("sb-titolo").value = st.titolo || "";
    $("sb-gruppo").value = st.gruppo || "";
    $("vignette").innerHTML = st.opere.map((n, i) => {
      const o = opera(n);
      return `<div class="sb-vign" style="--c:${SB_SALE[o.sala].colore}">
        <div class="sb-vign-top"><i class="num">${i + 1}</i><div><small>In scena</small><b>${esc(o.nome)}</b></div></div>
        <label for="did-${i}">Didascalia</label>
        <textarea id="did-${i}" data-i="${i}" rows="3" placeholder="${esc(SEGNAPOSTO[i])}">${esc(st.didascalie[i] || "")}</textarea>
      </div>`;
    }).join("");
    $("vignette").querySelectorAll("textarea").forEach(t => t.addEventListener("input", () => {
      st.didascalie[+t.dataset.i] = t.value; sbSalva(st);
    }));
  }

  const SEGNAPOSTO = [
    "Come comincia? Chi c'è in scena?",
    "Succede qualcosa che cambia le cose…",
    "Le cose si complicano.",
    "Come va a finire?"
  ];

  $("btn-estrai").addEventListener("click", () => {
    if (scritto() && !confirm("Avete già scritto qualcosa. Estraendo di nuovo lo perdete: andiamo avanti?")) return;
    st = nuovaEstrazione(st);
    sbSalva(st);
    disegna(true);
    $("estrazione").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("sb-titolo").addEventListener("input", e => { st.titolo = e.target.value; sbSalva(st); });
  $("sb-gruppo").addEventListener("input", e => { st.gruppo = e.target.value; sbSalva(st); });
  $("btn-cancella").addEventListener("click", () => {
    if (!confirm("Cancello carte e didascalie?")) return;
    st = null; try { localStorage.removeItem(SB_KEY); } catch (e) {}
    disegna(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  disegna(false);
}
