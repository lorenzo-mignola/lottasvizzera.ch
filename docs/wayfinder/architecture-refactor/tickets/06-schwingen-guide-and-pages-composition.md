---
id: "06"
title: Composizione modulare della Guida alla lotta svizzera e delle pagine
labels:
  - wayfinder:grilling
status: closed
assignee: lorenzo
parent: map
blocked_by:
  - 01-project-folder-architecture.md
  - 03-multilingual-content-architecture.md
  - 04-reusable-component-catalog-and-decomposition.md
---

## Question

Come trasformare le 12 pagine `src/app/[lang]/**/page.tsx` oltre le 100 righe (es. `page.tsx` 290, `training/page.tsx` 278, `contacts/page.tsx` 202, `association/page.tsx` 180, `documents/*` 138-172, `schwingen/*` 132-159, `events` 141, `membership` 130, `partners` 121) e i capitoli della **Guida alla lotta svizzera** (`festivals-chapter` 189, `region-grid` 151, `rules-chapter` 145, `techniques-chapter` 140, `values-chapter` 135) in composizioni sottili e dichiarative sotto le 100 righe?

In particolare:
- Qual è la responsabilità massima di un file `page.tsx` (risoluzione locale, `generateMetadata`, lettura contenuti e composizione delle sezioni)?
- Come applicare i componenti riutilizzabili definiti in [Catalogo componenti riutilizzabili e scomposizione dei file > 100 righe](./04-reusable-component-catalog-and-decomposition.md) e la nuova struttura IT/DE di [Architettura dei contenuti multilingua IT/DE in TypeScript](./03-multilingual-content-architecture.md) per ogni gruppo di pagine?

## Resolution

Fissato il contratto di composizione sottile delle pagine (`page.tsx` ≤ 80 righe effettive) e la scomposizione completa della **Guida alla lotta svizzera** e delle 12 pagine > 100 righe:

### 1. Contratto di ogni `src/app/[lang]/**/page.tsx`

- Responsabilità limitata a: `generateStaticParams` (se dinamica), `generateMetadata`, risoluzione locale/contenuti, `JsonLd` e composizione dichiarativa delle sezioni di feature e componenti condivisi (target **≤ 80 righe effettive**).

### 2. Guida alla lotta svizzera (`src/features/schwingen/`, tutti ≤ 75 righe effettive)

- `chapters/festivals-chapter.tsx` (179 → ~65): estratti `chapters/festivals-day-flow.tsx` (~45) e `chapters/festivals-federal-section.tsx` (~75, usa `ExternalLink`).
- `region-grid.tsx` (141 → ~73): estratto `region-map-panel.tsx` (~68).
- `chapters/rules-chapter.tsx` (139 → ~65): estratti `chapters/rules-bout-scoring-section.tsx` (~62) e `chapters/rules-back-contact-section.tsx` (~38).
- `chapters/techniques-chapter.tsx` (132 → ~56): estratti `chapters/techniques-grip-bridge-section.tsx` (~58) e `chapters/techniques-video-archive.tsx` (~38).
- `chapters/values-chapter.tsx` (126 → ~62): estratto `chapters/values-closing-sections.tsx` (~72).
- `chapter-pager.tsx` (96 → ~58): deduplicati i 4 blocchi `<Link>` in un helper locale `PagerCard` (nessun nuovo file).
- Pagine `schwingen/page.tsx` (124 → ~77) e `schwingen/[chapter]/page.tsx` (145 → ~78): estratti `chapter-card-grid.tsx` (~44), `chapter-page-view.tsx` (~48, usa `BrandCtaBand`) e helper `seo.ts` (~15 per `collectionLd`).

### 3. Pagine di dominio (`src/app/[lang]/` ≤ 80 righe effettive)

- **`home/`** (`page.tsx` 272 → ~65): `home-sport-section`, `home-training-section`, `home-club-section`, `home-events-section`; fascia partner composta direttamente in `app/[lang]/page.tsx` con `SectionShell` + `SectionHeader` + `<PartnerStrip />` (zero import cross-feature).
- **`training/`** (`training/page.tsx` 260 → ~75): `training-schedule-section`, `training-venue-section`, `training-access-section`, `training-faq-section` (incapsula `renderFaqAnswer`).
- **`contacts/`** (`contacts/page.tsx` 190 → ~76): `contacts-referents-column`, `contacts-info-column`.
- **`association/`** (`association/page.tsx` 167 → ~80): `association-overview-section`, `association-members-sections`.
- **`events/`** (`events/page.tsx` 132 → ~76): `events-offer-section` (usa `FactList`).
- **`documents/`** (`page.tsx` 139 → ~58, `[year]` 162 → ~78, `others` 130 → ~68): `documents-featured-cards`, `documents-archive-grid`, e `document-folder-view` condiviso tra `[year]` e `others` (compone `PageBreadcrumb`, `ExternalFrame` e `DocumentArchiveNav`).
- **`membership/page.tsx`** (121 → ~72): colonna informativa sinistra estratta in `src/features/forms/membership-info-column.tsx` (~55), evitando una cartella monocomponente `features/membership/`.
- **`partners/page.tsx`** (114 → ~75): composizione diretta di `<BrandCtaBand side={<CommitteeMemberCard ... />} />` in `app/[lang]/partners/page.tsx`, preservando zero import tra `features/partners/` e `features/association/`.
