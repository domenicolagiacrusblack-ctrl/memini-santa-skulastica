# Memini dal Museo

Gioco web non ufficiale sulle opere del Museo Archeologico di Santa Scolastica (Bari).
A ogni visita esce a caso uno dei 4 memini: ognuno nasconde 4 opere prese da 4 sale diverse.
Il giocatore scrive i nomi delle opere (in qualsiasi ordine, con tolleranza per errori di battitura);
se sono tutte giuste arriva alla pagina dei risultati con le schede delle opere.

## Struttura
- `index.html` – presentazione e regole
- `gioca.html` – il gioco
- `risultati.html` – pagina dei risultati
- `data.js` – memini, opere, sale e risposte accettate (alias)
- `app.js` – logica di gioco e confronto delle risposte
- `assets/memini/` – le 4 immagini dei memini
- `assets/opere/` – le foto delle opere per la pagina dei risultati

## Pubblicazione su GitHub Pages
Carica il contenuto di questa cartella nella radice del repository, poi
Settings → Pages → Source: "Deploy from a branch" → branch `main`, cartella `/ (root)`.

Le fotografie delle opere provengono dal sito ufficiale del museo
(museoarcheologicosantascolastica.it) e restano dei rispettivi titolari.
