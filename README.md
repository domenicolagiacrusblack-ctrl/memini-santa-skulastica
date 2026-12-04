# Giochi a Santa Scolastica

Due giochi non ufficiali per il Museo Archeologico di Santa Scolastica (Bari), scelti dalla home.

**Storyboard**: escono 4 opere da 4 sale diverse e un genere teatrale; il gruppo inventa una storia in 4 vignette.

**Memini**: caccia al tesoro.
Ogni meme nasconde 4 opere esposte in 4 sale diverse. Il visitatore gira il museo,
trova le opere nelle vetrine e scrive sul telefono il nome che legge sul cartellino.
Ogni opera si controlla appena trovata; per ognuna c'è un indizio (la sala).
I progressi restano salvati nel browser. Alla fine: tempo impiegato, codice da mostrare
e scheda di ogni opera.

## Struttura
- `index.html` – home: scelta tra Memini e Storyboard
- `memini.html` – presentazione e regole della caccia ai memini
- `gioca.html` – il gioco
- `risultati.html` – pagina dei risultati
- `storyboard.html` + `storyboard.js` – gioco dello storyboard: 4 opere (da 4 sale diverse) e un genere teatrale estratti a caso, didascalie salvate nel browser. Opere e generi sono quelli delle urne di carta, con la stessa numerazione.
- `data.js` – memini, opere, sale e risposte accettate (alias)
- `app.js` – logica di gioco e confronto delle risposte
- `assets/memini/` – le 4 immagini dei memini
- `assets/opere/` – le foto delle opere per la pagina dei risultati

## Pubblicazione su GitHub Pages
Carica il contenuto di questa cartella nella radice del repository, poi
Settings → Pages → Source: "Deploy from a branch" → branch `main`, cartella `/ (root)`.

Le fotografie delle opere provengono dal sito ufficiale del museo
(museoarcheologicosantascolastica.it) e restano dei rispettivi titolari.
