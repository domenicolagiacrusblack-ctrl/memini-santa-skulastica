// ---------- confronto delle risposte ----------
function norm(s) {
  return (s || "")
    .toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[«»"“”'’`.,;:!?()\-_/]/g, " ")
    .replace(/\b(il|lo|la|i|gli|le|un|uno|una|l)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

const GENERICHE = new Set(["vaso", "cratere", "statua", "statuetta", "testa", "oro", "bronzo", "marmo", "ceramica", "opera", "reperto"]);

// punteggio 0..1 di quanto una risposta corrisponde a un'opera
function punteggio(risposta, soggetto) {
  const r = norm(risposta);
  if (r.length < 3 || GENERICHE.has(r)) return 0;
  let best = 0;
  for (const a0 of soggetto.alias.concat([soggetto.opera])) {
    const a = norm(a0);
    if (!a) continue;
    if (r === a) return 1;
    // l'alias compare dentro la risposta (es. "l'elmo a pileo in bronzo")
    if (a.length >= 4 && (" " + r + " ").includes(" " + a + " ")) best = Math.max(best, 0.95);
    // somiglianza complessiva (errori di battitura)
    const sim = 1 - lev(r, a) / Math.max(r.length, a.length);
    best = Math.max(best, sim);
    // parola per parola: una parola della risposta quasi uguale a un alias di una parola
    if (!a.includes(" ") && a.length >= 5) {
      for (const w of r.split(" ")) {
        if (w.length >= 4 && 1 - lev(w, a) / Math.max(w.length, a.length) >= 0.8) best = Math.max(best, 0.9);
      }
    }
  }
  return best;
}

// abbina ogni risposta a un'opera diversa (ordine libero)
function valuta(risposte, soggetti) {
  const SOGLIA = 0.78;
  const coppie = [];
  risposte.forEach((r, i) => soggetti.forEach((s, j) => {
    const p = punteggio(r, s);
    if (p >= SOGLIA) coppie.push({ i, j, p });
  }));
  coppie.sort((x, y) => y.p - x.p);
  const usateR = new Set(), usateS = new Set(), esito = risposte.map(() => null);
  for (const c of coppie) {
    if (usateR.has(c.i) || usateS.has(c.j)) continue;
    usateR.add(c.i); usateS.add(c.j); esito[c.i] = c.j;
  }
  return esito; // per ogni slot: indice dell'opera indovinata, oppure null
}

// ---------- stato ----------
const KEY = "memini-santa-scolastica";
function leggiStato() { try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
function salvaStato(s) { try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

function scegliMemino() {
  const st = leggiStato();
  const visti = st.visti || [];
  let pool = MEMINI.filter(m => !visti.includes(m.id));
  if (!pool.length) { pool = MEMINI.slice(); st.visti = []; }
  const m = pool[Math.floor(Math.random() * pool.length)];
  st.visti = (st.visti || []).concat(m.id);
  st.corrente = m.id; st.tentativi = 0; st.risposte = null; st.arreso = false;
  salvaStato(st);
  return m;
}

// ---------- pagina di gioco ----------
function avviaGioco() {
  const params = new URLSearchParams(location.search);
  const forzato = MEMINI.find(m => String(m.id) === params.get("m"));
  const st = leggiStato();
  const m = forzato || (params.get("nuovo") ? null : MEMINI.find(x => x.id === st.corrente)) || scegliMemino();
  if (forzato) { st.corrente = m.id; st.tentativi = 0; salvaStato(st); }

  document.getElementById("meme-img").src = m.img;
  document.getElementById("meme-img").alt = "Memino: " + m.titolo;
  document.getElementById("meme-formato").textContent = "Formato: " + m.formato;
  document.getElementById("meme-titolo").textContent = m.titolo;

  const form = document.getElementById("form");
  const slots = document.getElementById("slots");
  slots.innerHTML = "";
  m.soggetti.forEach((s, i) => {
    const div = document.createElement("div");
    div.className = "slot";
    div.innerHTML = `
      <div class="num">${i + 1}</div>
      <div>
        <label for="r${i}">${s.ruolo}</label>
        <div class="field"><input id="r${i}" autocomplete="off" spellcheck="false" placeholder="Nome dell'opera"><span class="esito"></span></div>
        <div class="hint">Indizio: si trova nella sala «${SALE[s.sala]}»</div>
      </div>`;
    slots.appendChild(div);
  });

  const msg = document.getElementById("msg");
  const btnIndizi = document.getElementById("indizi");
  const btnArrendo = document.getElementById("arrendo");

  form.addEventListener("submit", e => {
    e.preventDefault();
    const inputs = [...slots.querySelectorAll("input")];
    const risposte = inputs.map(x => x.value);
    if (risposte.some(r => !r.trim())) {
      msg.className = "msg ko"; msg.textContent = "Scrivi tutte e quattro le opere prima di verificare.";
      return;
    }
    const esito = valuta(risposte, m.soggetti);
    const giuste = esito.filter(x => x !== null).length;
    const s2 = leggiStato(); s2.tentativi = (s2.tentativi || 0) + 1; s2.risposte = risposte; salvaStato(s2);

    [...slots.children].forEach((div, i) => {
      div.classList.remove("ok", "ko");
      div.classList.add(esito[i] !== null ? "ok" : "ko");
      div.querySelector(".esito").textContent = esito[i] !== null ? "✓" : "✗";
    });

    if (giuste === 4) {
      s2.vinto = true; s2.esito = esito; s2.arreso = false; salvaStato(s2);
      msg.className = "msg"; msg.textContent = "Tutte giuste! Ti porto ai risultati…";
      setTimeout(() => location.href = "risultati.html", 700);
    } else {
      msg.className = "msg ko";
      msg.textContent = `${giuste} su 4. Correggi quelle in rosso e riprova.`;
      btnIndizi.hidden = false;
      if (s2.tentativi >= 2) btnArrendo.hidden = false;
    }
  });

  btnIndizi.addEventListener("click", () => {
    [...slots.children].forEach(d => { if (!d.classList.contains("ok")) d.classList.add("show-hint"); });
  });
  btnArrendo.addEventListener("click", () => {
    const s2 = leggiStato();
    s2.vinto = false; s2.arreso = true;
    s2.risposte = [...slots.querySelectorAll("input")].map(x => x.value);
    s2.esito = valuta(s2.risposte, m.soggetti);
    salvaStato(s2);
    location.href = "risultati.html";
  });
}

// ---------- pagina dei risultati ----------
function avviaRisultati() {
  const st = leggiStato();
  const m = MEMINI.find(x => x.id === st.corrente);
  if (!m || (!st.vinto && !st.arreso)) { location.href = "gioca.html"; return; }

  const giuste = (st.esito || []).filter(x => x !== null).length;
  document.getElementById("res-titolo").textContent = st.vinto ? "Grande, le hai riconosciute tutte!" : "Ecco la soluzione";
  document.getElementById("res-sotto").textContent = st.vinto
    ? `Hai risolto «${m.titolo}» in ${st.tentativi} ${st.tentativi === 1 ? "tentativo" : "tentativi"}. Ora vai a cercarle nelle sale del museo.`
    : `Hai indovinato ${giuste} opere su 4. Ecco quali erano: la prossima volta andrà meglio.`;
  document.getElementById("score").innerHTML = [0, 1, 2, 3].map(i => `<i class="${i < giuste ? "" : "no"}"></i>`).join("");
  document.getElementById("res-img").src = m.img;

  const indovinate = new Set((st.esito || []).filter(x => x !== null));
  const box = document.getElementById("cards");
  box.innerHTML = m.soggetti.map((s, j) => `
    <article class="card">
      <img src="${s.foto}" alt="${s.opera}" loading="lazy">
      <div class="body">
        <div class="ruolo">${j + 1} · ${s.ruolo} ${indovinate.has(j) ? "✓" : ""}</div>
        <h4>${s.opera}</h4>
        <span class="sala">Sala: ${SALE[s.sala]}</span>
        <p>${s.nota}</p>
      </div>
    </article>`).join("");

  const btn = document.getElementById("condividi");
  if (btn) btn.addEventListener("click", async () => {
    const url = location.href.replace(/risultati\.html.*$/, "");
    const testo = st.vinto
      ? `Ho riconosciuto tutte e 4 le opere del memino «${m.titolo}» del Museo Archeologico di Santa Scolastica. Ci provi anche tu?`
      : `Sto giocando ai memini del Museo Archeologico di Santa Scolastica. Ci provi anche tu?`;
    try {
      if (navigator.share) { await navigator.share({ title: "Memini dal Museo", text: testo, url }); return; }
      await navigator.clipboard.writeText(testo + " " + url);
      btn.textContent = "Link copiato ✓";
    } catch (e) {}
  });
}
