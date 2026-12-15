---
id: "03"
title: Architettura dei contenuti multilingua IT/DE in TypeScript
labels:
  - wayfinder:grilling
status: closed
assignee: lorenzo
parent: map
blocked_by: []
---

## Question

Come ridisegnare la struttura dei contenuti multilingua IT/DE in TypeScript (attualmente in `src/content/{data,pages,shared}` con oggetti `{ it, de }` intrecciati fino a 379 righe per file) per renderla leggibile, modulare, scalabile e garantita dal compilatore?

In particolare:
- Come separare nettamente i **dati strutturali condivisi** (immagini, contatti, date, slug, documenti) dai **dizionari di testo separati per lingua (`it` / `de`)** vincolati allo stesso tipo TypeScript?
- I contenuti restano centralizzati in `src/content/` oppure co-locati per dominio/feature?
- Come eliminare gli import incrociati tra pagine (es. `home` che oggi legge da `training` e `partners`) e come aggiornare/evolvere [ADR 0006](../../../adr/0006-typed-typescript-i18n-and-localized-slugs.md)?

## Resolution

Fissata la nuova architettura dei contenuti multilingua IT/DE in TypeScript in `src/content/`:

### 1. Separazione netta tra entità condivise e dizionari per lingua

- **`src/content/data/` (entità strutturali condivise — invariato nel modello):** `club.ts`, `committee.ts`, `documents.ts`, `history.ts`, `partners.ts` restano sorgenti uniche per entità con campi non traducibili (id, foto, email, URL Drive, anno) e brevi etichette `LocalizedText` risolte tramite `pickText(field, locale)`.
- **`src/content/pages/<page>/` (contenuti di pagina separati per lingua):**
  - `schema.ts`: contratto TypeScript della pagina (`<Page>Content`) + eventuali path immagini / costanti strutturali condivise (oppure `media.ts` se esteso).
  - `it.ts`: dizionario italiano puro tipizzato con `satisfies <Page>Content`.
  - `de.ts`: dizionario tedesco puro tipizzato con `satisfies <Page>Content` (`tsc` garantisce 100% parità strutturale a compile time).
  - `get.ts`: lookup statico senza ricorsione runtime:
    ```ts
    const contentByLocale = { it, de } satisfies Record<Locale, HomePageContent>;
    export function getHomePageContent(locale: Locale): HomePageContent {
      return contentByLocale[locale];
    }
    ```
  - Per la **Guida alla lotta svizzera** (`src/content/pages/schwingen/`): `types.ts` + `media.ts` (path immagini, ordine capitoli, punteggi) + cartelle `it/` e `de/` per i 6 capitoli e la pagina indice + `get.ts`.
- **`src/content/shared/<area>/` (testi UI trasversali):** stessa convenzione `schema.ts`, `it.ts`, `de.ts`, `get.ts` per `navigation`, `footer`, `forms`, `embeds`, `system` e nuovi snippet condivisi (es. titoli fascia partner, oggetto email prova allenamento).

### 2. Zero ricorsione runtime `localize()` sui testi di pagina e UI

- Eliminata la necessità di `localize()` ricorsivo sui contenuti lunghi di `pages/` e `shared/` (riduzione overhead runtime e codice molto più leggibile in ogni file lingua).

### 3. Regola di isolamento tra contenuti di pagina

- Una pagina può leggere **solo** il proprio modulo in `src/content/pages/<page>/`, più `src/content/shared/*` e `src/content/data/*`.
- **Vietati** gli import cross-page (es. `home` che oggi legge da `training` e `partners`): qualsiasi etichetta o oggetto email usato da più pagine viene promosso in `src/content/shared/`.

### 4. Documentazione / ADR

- Nessun nuovo ADR necessario; durante l'esecuzione del refactor verrà aggiunta una breve nota di aggiornamento a [ADR 0006](../../../adr/0006-typed-typescript-i18n-and-localized-slugs.md) per documentare la separazione `it.ts` / `de.ts` su schema condiviso. `GLOSSARY.md` resta invariato (nessun termine di dominio modificato).
