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

// ---------- stato (salvato sul telefono) ----------
const KEY = "memini-caccia-v2";
function leggi() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
function salva(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
const SOGLIA = 0.78;

function nuovaCaccia(idForzato) {
  const st = leggi();
  let m = MEMINI.find(x => x.id === idForzato);
  if (!m) {
    const visti = st.visti || [];
    let pool = MEMINI.filter(x => !visti.includes(x.id) && x.id !== st.corrente);
    if (!pool.length) pool = MEMINI.filter(x => x.id !== st.corrente);
    m = pool[Math.floor(Math.random() * pool.length)];
  }
  const nuovo = {
    visti: (st.visti || []).filter(x => x !== m.id).concat(m.id).slice(-3),
    corrente: m.id, inizio: Date.now(), fine: null, arreso: false,
    trovate: [false, false, false, false], risposte: ["", "", "", ""],
    indizi: [false, false, false, false], errori: 0
  };
  salva(nuovo);
  return nuovo;
}

function minuti(ms) {
  const m = Math.max(1, Math.round(ms / 60000));
  return m === 1 ? "1 minuto" : m + " minuti";
}

function codice(st) {
  const n = Math.floor((st.inizio % 1e7) / 7) % 46656;
  const durata = Math.max(1, Math.round((st.fine - st.inizio) / 60000));
  return "SS" + st.corrente + "-" + n.toString(36).toUpperCase().padStart(3, "0") + "-" + durata + "M";
}

// ---------- home ----------
function avviaHome() {
  const g = document.getElementById("galleria");
  g.innerHTML = MEMINI.map(m => `
    <a class="g-item" href="gioca.html?m=${m.id}">
      <img src="${m.img}" alt="Meme: ${m.titolo}" loading="lazy">
      <span><small>${m.formato}</small>${m.titolo}</span>
    </a>`).join("");
  const st = leggi();
  if (st.corrente && !st.fine && !st.arreso && (st.trovate || []).some(Boolean)) {
    const r = document.getElementById("cta-riprendi");
    const n = st.trovate.filter(Boolean).length;
    r.hidden = false; r.textContent = `Riprendi la tua caccia (${n} su 4)`;
  }
}

// ---------- gioco ----------
function avviaGioco() {
  const params = new URLSearchParams(location.search);
  let st = leggi();
  const forzato = Number(params.get("m"));
  if (forzato && MEMINI.some(x => x.id === forzato) && st.corrente !== forzato) st = nuovaCaccia(forzato);
  else if (params.get("nuovo") || !st.corrente || st.fine || st.arreso) st = nuovaCaccia();
  if (params.toString()) history.replaceState(null, "", "gioca.html");

  const m = MEMINI.find(x => x.id === st.corrente);
  document.getElementById("meme-img").src = m.img;
  document.getElementById("meme-img").alt = "Meme: " + m.titolo;
  document.getElementById("meme-link").href = m.img;
  document.getElementById("meme-formato").textContent = m.formato;
  document.getElementById("meme-titolo").textContent = m.titolo;

  const slots = document.getElementById("slots");
  slots.innerHTML = m.soggetti.map((s, i) => `
    <div class="slot" id="slot${i}">
      <div class="num">${i + 1}</div>
      <div class="slot-body">
        <label for="r${i}">${s.ruolo}</label>
        <form class="row" data-i="${i}">
          <input id="r${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Nome dell'opera" enterkeyhint="done">
          <button class="btn small" type="submit">Controlla</button>
        </form>
        <div class="feedback" aria-live="polite"></div>
        <button class="linkbtn hintbtn" type="button" data-i="${i}">Dove la cerco?</button>
        <div class="hint"></div>
      </div>
    </div>`).join("");

  function aggiorna() {
    const n = st.trovate.filter(Boolean).length;
    document.getElementById("conta").textContent = `${n} su 4 trovate`;
    document.getElementById("bar").style.width = (n * 25) + "%";
    m.soggetti.forEach((s, i) => {
      const box = document.getElementById("slot" + i);
      const inp = box.querySelector("input");
      const fb = box.querySelector(".feedback");
      if (st.trovate[i]) {
        box.classList.add("ok"); box.classList.remove("ko");
        inp.value = st.risposte[i]; inp.disabled = true;
        box.querySelector("button[type=submit]").hidden = true;
        box.querySelector(".hintbtn").hidden = true;
        fb.innerHTML = `✓ Trovata: <b>${s.opera}</b>`;
      }
      if (st.indizi[i] && !st.trovate[i]) {
        box.querySelector(".hint").textContent = `Guarda nella sala «${SALE[s.sala]}».`;
        box.querySelector(".hintbtn").hidden = true;
      }
    });
    document.getElementById("arrendo").hidden = st.errori < 3;
  }

  slots.addEventListener("submit", e => {
    e.preventDefault();
    const i = Number(e.target.dataset.i);
    const box = document.getElementById("slot" + i);
    const val = box.querySelector("input").value;
    const fb = box.querySelector(".feedback");
    if (!val.trim()) { fb.textContent = "Scrivi prima il nome che leggi sul cartellino."; return; }
    if (punteggio(val, m.soggetti[i]) >= SOGLIA) {
      st.trovate[i] = true; st.risposte[i] = val;
    } else {
      // forse l'opera giusta ma nello slot sbagliato
      const altro = m.soggetti.findIndex((s, j) => j !== i && !st.trovate[j] && punteggio(val, s) >= SOGLIA);
      st.errori++;
      box.classList.add("ko");
      fb.textContent = altro >= 0
        ? `Quest'opera c'è nel meme, ma è il numero ${altro + 1}. Scrivila lì.`
        : "Non è questa. Guarda meglio il soggetto o chiedi l'indizio.";
      setTimeout(() => box.classList.remove("ko"), 600);
    }
    salva(st); aggiorna();
    if (st.trovate.every(Boolean)) {
      st.fine = Date.now(); salva(st);
      setTimeout(() => location.href = "risultati.html", 900);
    }
  });

  slots.addEventListener("click", e => {
    const b = e.target.closest(".hintbtn"); if (!b) return;
    st.indizi[Number(b.dataset.i)] = true; salva(st); aggiorna();
  });

  document.getElementById("arrendo").addEventListener("click", () => {
    st.arreso = true; st.fine = Date.now(); salva(st); location.href = "risultati.html";
  });
  document.getElementById("cambia").addEventListener("click", () => {
    const n = st.trovate.filter(Boolean).length;
    if (n && !confirm(`Hai già trovato ${n} opere su 4. Vuoi davvero ricominciare con un altro meme?`)) return;
    st = nuovaCaccia(); location.reload();
  });

  aggiorna();
}

// ---------- risultati ----------
function avviaRisultati() {
  const st = leggi();
  const m = MEMINI.find(x => x.id === st.corrente);
  if (!m || (!st.fine && !st.arreso)) { location.href = "gioca.html"; return; }
  const n = (st.trovate || []).filter(Boolean).length;
  const vinto = n === 4 && !st.arreso;

  document.getElementById("res-kicker").textContent = vinto ? "Caccia completata" : "Caccia interrotta";
  document.getElementById("res-titolo").textContent = vinto ? "Le hai trovate tutte e quattro." : "Ecco dove erano.";
  const indizi = (st.indizi || []).filter(Boolean).length;
  document.getElementById("res-sotto").textContent = vinto
    ? `Ci hai messo ${minuti(st.fine - st.inizio)}${indizi ? `, con ${indizi} ${indizi === 1 ? "indizio" : "indizi"}` : ", senza indizi"}.`
    : `Ne hai trovate ${n} su 4. Le altre sono nelle sale indicate qui sotto: puoi andarle a vedere lo stesso.`;
  if (vinto) {
    document.getElementById("codice").hidden = false;
    document.getElementById("codice-val").textContent = codice(st);
  }
  document.getElementById("score").innerHTML = [0, 1, 2, 3].map(i => `<i class="${st.trovate[i] ? "" : "no"}"></i>`).join("");
  document.getElementById("res-img").src = m.img;

  document.getElementById("cards").innerHTML = m.soggetti.map((s, j) => `
    <article class="card">
      <img src="${s.foto}" alt="${s.opera}" loading="lazy">
      <div class="body">
        <div class="ruolo">${j + 1} · ${s.ruolo} ${st.trovate[j] ? "✓" : ""}</div>
        <h4>${s.opera}</h4>
        <span class="sala">Sala: ${SALE[s.sala]}</span>
        <p>${s.nota}</p>
      </div>
    </article>`).join("");

  const btn = document.getElementById("condividi");
  btn.addEventListener("click", async () => {
    const url = location.href.replace(/risultati\.html.*$/, "");
    const testo = vinto
      ? `Ho trovato le 4 opere del meme «${m.titolo}» al Museo Archeologico di Santa Scolastica in ${minuti(st.fine - st.inizio)}. Tu quanto ci metti?`
      : `Sto facendo la caccia al tesoro dei meme al Museo Archeologico di Santa Scolastica. Provala anche tu.`;
    try {
      if (navigator.share) { await navigator.share({ title: "Memini · Caccia al tesoro a Santa Scolastica", text: testo, url }); return; }
      await navigator.clipboard.writeText(testo + " " + url);
      btn.textContent = "Link copiato ✓";
    } catch (e) {}
  });
}
