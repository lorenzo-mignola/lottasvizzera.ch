# Wayfinder Local Markdown Tracker

Questo repository traccia la mappa Wayfinder e i ticket decisionali come file Markdown versionati in `docs/wayfinder/`.

## Convenzioni operative

- **Mappa canonica:** [map.md](./map.md) (label `wayfinder:map`). È un indice, non un archivio: riassume ogni ticket chiuso in una riga dentro `## Decisions so far` con link al ticket che contiene i dettagli.
- **Ticket figli:** vivono in `docs/wayfinder/tickets/<nn>-<slug>.md`. Ogni ticket ha frontmatter YAML con:
  - `id`: identificativo numerico (`01`, `02`, ...)
  - `title`: nome leggibile (usare sempre il **nome** nella narrazione e nei riferimenti, mai un id nudo)
  - `labels`: `[wayfinder:research]` | `[wayfinder:grilling]` | `[wayfinder:prototype]` | `[wayfinder:task]`
  - `status`: `open` | `closed`
  - `assignee`: `null` (libero) oppure nome/handle di chi lo ha preso in carico (claim prima di iniziare)
  - `parent`: `map`
  - `blocked_by`: lista di file ticket che devono essere `status: closed` prima che questo ticket entri in frontiera
- **Frontiera:** tutti i ticket in `tickets/` con `status: open`, `assignee: null` e tutti i `blocked_by` in `status: closed` (o `blocked_by: []`).
- **Risoluzione di un ticket:**
  1. Claim: imposta `assignee` nel frontmatter.
  2. Risolvi secondo il tipo (`wayfinder:<type>`).
  3. Aggiungi una sezione `## Resolution` in fondo al file del ticket con la decisione presa e link a eventuali asset/ricerche/ADR creati.
  4. Imposta `status: closed` nel frontmatter.
  5. Aggiungi una riga in [map.md](./map.md) sotto `## Decisions so far` nel formato `- [<Titolo del ticket>](./tickets/<file>.md): <sintesi in una riga>`.
  6. Aggiorna [GLOSSARY.md](../../GLOSSARY.md) o `docs/adr/` se emergono nuovi termini di dominio o decisioni architetturali rilevanti.
  7. Gradua eventuali elementi da `## Not yet specified` in nuovi ticket se la risoluzione li ha resi specificabili.
