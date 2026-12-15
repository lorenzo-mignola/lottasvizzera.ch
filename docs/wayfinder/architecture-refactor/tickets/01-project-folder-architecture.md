---
id: "01"
title: Architettura cartelle e confini di dominio in src/
labels:
  - wayfinder:grilling
status: closed
assignee: lorenzo
parent: map
blocked_by: []
---

## Question

Quale struttura di cartelle in `src/` rende il progetto più chiaro, navigabile e coerente con le best practice di Next.js 16 App Router?

In particolare:
- Come organizzare il modello ibrido tra `src/features/` (sezioni e componenti specifici di dominio/pagina) e `src/components/` (solo primitivi `ui/`, `layout/` e componenti davvero riutilizzabili tra più aree)?
- Come mappare le cartelle attuali (`components/editorial`, `components/embeds`, `components/forms`, `components/layout`, `components/schwingen`, `components/seo`, `lib/`, `types/`) nella nuova topologia?
- Quali confini di dipendenza (import direction) vanno rispettati tra `app/`, `features/`, `components/`, `content/` e `lib/` per evitare accoppiamenti incrociati?

## Resolution

Fissata la nuova topologia ibrida feature-first di `src/` e i confini di dipendenza tra moduli:

### 1. Struttura top-level di `src/`

- **`src/app/`**: *composition root* Next.js App Router (routing, `generateMetadata`, `layout`, `error`, `not-found`, `route.ts`, `sitemap.ts`, `robots.ts` e composizione sottile delle pagine).
- **`src/features/`**: sezioni, componenti e logica di dominio specifici di ciascuna area funzionale:
  - `home/`
  - `schwingen/` (Guida alla lotta svizzera)
  - `forms/` (formulari + `schema.ts` spostato da `src/lib/forms-schema.ts`)
  - `association/` (Chi siamo, Comitato, Membri d'onore, Storia ATLS)
  - `training/` (Palestra ATLS e Allenamenti)
  - `events/` (Eventi dimostrativi e Tappetone gonfiabile)
  - `documents/` (Archivio documenti)
  - `partners/` (Sponsor principale e Aziende sostenitrici)
  - `contacts/` (Contatti e sede)
  - *(Nessuna cartella vuota/ridondante per pagine minime come `privacy` o `membership`, che compongono direttamente `components/shared/` e `features/forms/` da `src/app/`.)*
- **`src/components/`**: riservata ai soli componenti trasversali riusati in più aree:
  - `ui/` — primitivi generati da `shadcn/ui` (esenti da `max-lines`)
  - `layout/` — chrome del sito (`site-header`, `site-footer`, navigazione, `section-shell`, `section-header`)
  - `shared/` — componenti editoriali/tecnici davvero trasversali (`page-hero`, `photo-composition`, `lightbox-image`, `external-frame`, `json-ld` e i nuovi pattern condivisi che emergeranno nel ticket dedicato). Eliminati i folder monocomponente `embeds/` e `seo/` e la cartella mista `editorial/`.
- **`src/content/`**: centralizzato per tutti i contenuti IT/DE (struttura interna definita in [Architettura dei contenuti multilingua IT/DE in TypeScript](./03-multilingual-content-architecture.md)).
- **`src/lib/`**: solo infrastruttura cross-feature (`routes.ts`, `seo.ts`, `page-helpers.ts`, `env.ts`, `mailer.ts`, `consent.ts`, `root-config.ts`, `utils.ts`).
- **`src/types/`**: tipi trasversali (`locale.ts`).

### 2. Mappa di migrazione dai folder attuali

| Origine attuale | Destinazione |
| --- | --- |
| `src/components/ui/*` | `src/components/ui/*` (invariato) |
| `src/components/layout/*` | `src/components/layout/*` (invariato) |
| `src/components/editorial/{page-hero,photo-composition,lightbox-image}.tsx` | `src/components/shared/` |
| `src/components/embeds/external-frame.tsx` | `src/components/shared/external-frame.tsx` |
| `src/components/seo/json-ld.tsx` | `src/components/shared/json-ld.tsx` |
| `src/components/editorial/{committee-member-card,timeline-list}.tsx` | `src/features/association/` |
| `src/components/editorial/partner-grid.tsx` | `src/features/partners/` |
| `src/components/forms/*` + `src/lib/forms-schema.ts` | `src/features/forms/` (`schema.ts` per lo schema) |
| `src/components/schwingen/*` | `src/features/schwingen/` |

### 3. Regole di dipendenza (seams & import direction)

- `app/` → può importare da `features/`, `components/`, `content/`, `lib/`, `types/`.
- `features/<X>/` → può importare solo da `./` (stessa feature), `components/`, `content/`, `lib/`, `types/`. **Mai** da `app/` né da un'altra `features/<Y>/` (la composizione cross-feature avviene in `app/`, oppure il modulo viene promosso in `components/shared/`).
- `components/` → può importare da `components/` (senza cicli), `lib/`, `types/` (mai da `features/` o `app/`).
- `content/` e `lib/` → mai import da `components/`, `features/` o `app/`.

### 4. Naming e barrel file

- Naming uniforme **`kebab-case`** su tutti i file in `src/`.
- **Niente barrel file `index.ts`** (import diretti `@/features/.../nome-file` per preservare tree-shaking e confini Server/Client Components in Next.js 16), con unica eccezione per registry espliciti come il resolver dei capitoli Schwingen.
