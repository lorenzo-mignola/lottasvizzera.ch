---
id: "09"
title: "Strategia migrazione asset multimediali, ottimizzazione immagini e SEO/Metadata"
labels:
  - wayfinder:grilling
status: closed
assignee: lorenzo
parent: map
blocked_by:
  - 03-information-architecture-and-page-structure.md
  - 04-content-architecture-and-i18n-ergonomics.md
---

## Question

Come migrare in modo ordinato gli asset multimediali di `Sito_ATLS_2026` (~85+ file tra foto generali, ritratti, 8 foto storia, ~60 immagini `cultura-finali/`, loghi, mappe SVG IT/DE) e impostare la SEO tecnica bilingue per le nuove rotte definite in [Architettura dell'informazione, sitemap multi-pagina e struttura delle pagine](./03-information-architecture-and-page-structure.md) e [Organizzazione dei contenuti IT/DE nel repository e strategia i18n](./04-content-architecture-and-i18n-ergonomics.md)?

Decisioni da chiudere in questa sessione:

1. **Struttura `public/` e pulizia legacy:** organizzazione cartelle (es. `public/images/brand/`, `public/images/team/`, `public/images/history/`, `public/images/partners/`, `public/images/culture/`), rimozione delle vecchie immagini inutilizzate in `public/images/` (`home.jpg`, `mat.jpeg`, `section-atls.jpg`, `section-lotta.jpg`, `CMFG_MAP.jpeg` sostituito da `come-arrivare.webp`, ecc.) e verifica favicon/apple-icon.
2. **Strategia `next/image`:** configurazione `images` in `next.config.js` (formati `avif`/`webp`, `sizes` responsivi, `priority` sul solo Hero LCP), gestione degli SVG localizzati (`mappa-italiano.svg`, `mappa-tedesco.svg`), conservazione dei **colori originali** dei loghi partner (senza `mix-blend-mode` o filtri che li alterino), rimozione delle `<figcaption>` decorative con crediti archivio accentrati nel footer, e monogramma tipografico pulito per i 3 membri del Comitato senza ritratto (senza scritte "Foto in arrivo").
3. **SEO e Metadata bilingue IT/DE:** `generateMetadata` per ogni pagina (`title` template, `description`, `openGraph` locale `it_CH` / `de_CH`, immagine OG su dominio `lottasvizzera.ch`, `alternates.canonical` e `alternates.languages`), `src/app/sitemap.ts`, `src/app/robots.ts` e dati strutturati JSON-LD (`SportsOrganization` + sede CMFG Arena Sigirino).

## Resolution

Strategia completa di migrazione asset multimediali, preservazione delle risorse di valore del sito attuale e SEO bilingue definita.

### 1. Struttura `public/`, pre-ottimizzazione `sharp` e integrazione risorse esistenti
- **Cartelle in `public/`:**
  - `public/images/brand/` (`logo.png` trasparente aggiornato dalla bozza)
  - `public/images/site/` (`hero.webp`, `come-arrivare.webp`, `rispetto.webp` dalla bozza + **4 foto reali conservate dal sito attuale**: `tappetone.webp` da `mat.jpeg`, `azione-arena.webp` da `section-lotta.jpg`, `giovani-azione.webp` da `section-atls.jpg`, `bandiera-atls.webp` da `home.jpg` + **10 scatti editoriali selezionati da Digitalflow `Ass_Lotta_Svizzera_120926/Web Resolution`**: `1052548` → `palestra-proiezione.webp`, `1052386` → `stretta-di-mano.webp`, `1041656` → `schwinghosen-rastrelliera.webp`, `1052093` → `mani-segatura.webp`, `1041649` → `palestra.webp`, `1041390` → `allenamento-giovani.webp`, `1041405` → `prima-prova.webp`, `1041553` → `rispetto-giovani.webp`, `1052178` → `squadra.webp`, `1052661` → `amicizia.webp`, che sostituiscono le foto smartphone della bozza)
  - `public/images/committee/` (ritratti uniformi Digitalflow `1052123` → `loris.webp`, `1052078` → `paolo.webp`, `1052082` → `robin.webp`, `1052087` → `ruth.webp` + `boris.webp` e `edi-ritter.jpg` dalla bozza; escluso `oscar.webp`)
  - `public/images/partners/` (`cetra.png`, `bulloni-costruzioni.png`, `podoli-angelo-lini.png`, colori originali)
  - `public/images/history/` (le 7 fotografie storiche usate; esclusa `storia-tappa-4.webp`)
  - `public/images/schwingen/` (le ~60 immagini dei 6 capitoli + `mappa-it.svg` / `mappa-de.svg` + loghi regionali `BKSV/ISV/NOSV/NWSV/SWSV`)
  - `public/documents/` (solo i 2 PDF operativi: `iscrizione-membri.pdf` e `partner-atls.pdf`; non copiare `fonts/`, `rapporto-annuale-2026.pdf`, `programma-2026.pdf`)
- **Pre-ottimizzazione 1-shot con `sharp`:** ridimensionamento prima del commit (max `1920px` per Hero/feature, max `1400px` per gallerie/prese/storia, WebP q=82), portando il peso nel repo da ~58 MB a ~8-12 MB senza perdita visiva.
- **Rimozione duplicati superati:** sostituire solo `CMFG_MAP.jpeg` (identico a `come-arrivare.webp`), il vecchio `cetra.png`, il vecchio logo con contorno e scartare il render 3D con manichino (`mat_schema.jpg` / `eventi.webp`).
- **Contenuti utili del sito attuale integrati nei nuovi dati (`src/content/`):**
  - **Eventi:** misure tecniche reali del tappetone gonfiabile estratte dallo schema (*Diametro esterno 7 m · Area di lotta 5 m · Accesso 2,8 m*) in lista tabulare pulita + menzione di **scuole**, feste e fiere (IT/DE).
  - **Allenamenti:** dettaglio concreto della struttura (*campo in segatura di circa 60 m², spogliatoi e servizi igienici*, IT/DE già presenti).
  - **Footer:** link diretto Gioventù+Sport specifico sullo Schwingen (`/it/sportarten/schwingen-uebersicht.html` e `/de/sportarten/schwingen-uebersicht.html`).
  - **Infrastruttura:** conservare `husky`, `lint-staged`, `commitlint`, `@antfu/eslint-config`, `sharp`, `error.tsx` & `not-found.tsx` (restylati in shadcn/ui) e le icone app native.

### 2. Configurazione `next/image`, icone app e crediti
- `next.config.js`: `images: { formats: ["image/avif", "image/webp"] }`.
- `priority` solo sull'immagine Hero (LCP), `sizes` responsivi su ogni composizione, `loading="lazy"` di default sul resto; mappe `mappa-it.svg`/`mappa-de.svg` come SVG nitido (apribili in `LightboxImage`).
- Rimozione dei tag rotti `<link href="/icon?<generated>">` in `src/app/layout.tsx` affidandosi alla convenzione nativa App Router (`favicon.ico`, `icon.png`, `apple-icon.png`).
- Crediti fotografici (es. RSI Archivi, SRF) nei metadati di `src/content/` e mostrati nella riga `<details>` del footer (nessuna `<figcaption>` decorativa sulle foto editoriali).

### 3. SEO bilingue IT/DE, OpenGraph e JSON-LD
- `metadataBase: new URL("https://www.lottasvizzera.ch")`.
- `generateMetadata` per ogni pagina, capitolo e anno con `title` (`<Pagina> · ATLS` / `<Seite> · TKSV`), `description` dedicata, `alternates.canonical` e `alternates.languages` (`it-CH`, `de-CH`, `x-default` → `it`) generati da `src/lib/routes.ts`.
- OpenGraph (`og:locale` `it_CH`/`de_CH`, `og:image` `1200×630` da `hero.webp` sul dominio reale) e `twitter:card: "summary_large_image"`.
- `src/app/sitemap.ts` (tutte le rotte IT/DE + `alternates.languages`, esclusa `/design-system`) e `src/app/robots.ts`.
- JSON-LD `SportsOrganization` nel layout root (ATLS/TKSV, logo, CMFG Arena Via Ciossa 5, 6806 Sigirino, `info@lottasvizzera.ch`, Instagram).
