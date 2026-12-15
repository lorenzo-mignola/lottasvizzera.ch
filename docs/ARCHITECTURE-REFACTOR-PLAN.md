# Piano di Refactor Architetturale ATLS (`lottasvizzera.ch`)

Specifica operativa consolidata dalla mappa Wayfinder [docs/wayfinder/architecture-refactor/map.md](./wayfinder/architecture-refactor/map.md) (7/7 ticket decisionali chiusi).

## Obiettivo e vincoli inviolabili

- **Refactor 100% behavior-preserving:** zero variazioni visive, tipografiche, di layout, copy, URL localizzati, comportamento dei form, API `/api/forms` o SEO.
- **Design system e dominio:** invariati ([DESIGN.md](../DESIGN.md), [GLOSSARY.md](../GLOSSARY.md)).
- **Limite ESLint `max-lines: 100`:** attivo su tutti i file `.tsx` in `src/` (`skipBlankLines: true`, `skipComments: true`), con eccezioni permanenti **solo** per `src/components/ui/**` (primitivi generati da `shadcn/ui`) e `src/app/(root)/design-system/**` (catalogo solo dev).
- **Gate obbligatorio a ogni fase:** `npm run typecheck && npm run lint && npm test && npm run build`.

---

## 1. Nuova architettura di `src/` e confini di dipendenza

Riferimento: [Architettura cartelle e confini di dominio in src/](./wayfinder/architecture-refactor/tickets/01-project-folder-architecture.md).

```text
src/
├── app/                   # Composition root Next.js App Router (routing, metadata, layout, API, page.tsx <= 80 righe)
├── features/              # Moduli verticali per dominio/area funzionale
│   ├── association/       # Chi siamo, Comitato, Membri d'onore, Storia ATLS
│   ├── contacts/          # Contatti e sede
│   ├── documents/         # Archivio documenti (indice, [year], others)
│   ├── events/            # Eventi dimostrativi e Tappetone gonfiabile
│   ├── forms/             # Formulari (@tanstack/react-form) + schema.ts + formatters.ts
│   ├── home/              # Hero e sezioni della Home
│   ├── partners/          # Sponsor principale e Aziende sostenitrici
│   ├── schwingen/         # Guida alla lotta svizzera (6 capitoli + indice + nav)
│   └── training/          # Palestra ATLS e Allenamenti
├── components/            # Solo componenti realmente trasversali
│   ├── ui/                # Primitivi shadcn/Base UI (generati, esenti da max-lines)
│   ├── layout/            # Header, footer, nav, section-shell, section-header
│   └── shared/            # inner-hero, photo-composition, lightbox-image, external-frame, json-ld, fact-list, page-breadcrumb, external-link, brand-cta-band
├── content/               # Contenuti multilingua IT/DE centralizzati
├── lib/                   # Solo infrastruttura cross-feature (routes/, seo/, mailer, env, page-helpers, consent, root-config, utils)
└── types/                 # Tipi condivisi (locale.ts)
```

### Regole di dipendenza e convenzioni

- `app/` → può importare da `features/`, `components/`, `content/`, `lib/`, `types/`.
- `features/<X>/` → può importare solo da `./` (stessa feature), `components/`, `content/`, `lib/`, `types/`. **Mai** da `app/` né da un'altra `features/<Y>/` (la composizione cross-feature avviene in `app/`, oppure il modulo viene promosso in `components/shared/`).
- `components/` → mai import da `features/` o `app/`.
- `content/` e `lib/` → mai import da `components/`, `features/` o `app/`.
- **Naming:** `kebab-case` su tutti i file di `src/`.
- **Stop ai barrel `index.ts`:** import diretti `@/features/.../nome-file` per preservare tree-shaking e confini Server/Client Components (unica eccezione: registry espliciti come il resolver dei capitoli Schwingen).

---

## 2. Configurazione ESLint e guardrail di Clean Code

Riferimento: [Regole ESLint, limite 100 righe e guardrail di Clean Code](./wayfinder/architecture-refactor/tickets/02-eslint-and-clean-code-guardrails.md).

Tutte regole core di ESLint in `eslint.config.mjs` (zero plugin extra):

- **Componenti e pagine (`src/**/*.tsx`):** `"max-lines": ["error", { max: 100, skipBlankLines: true, skipComments: true }]`.
- **Logica TypeScript (`src/lib/**/*.ts`, `src/features/**/*.ts`, `src/app/**/*.ts`, `src/proxy.ts`):** `"max-lines": ["error", { max: 200, skipBlankLines: true, skipComments: true }]`.
- **Guardrail Clean Code su `src/**/*.{ts,tsx}`:**
  - `"complexity": ["error", 10]`
  - `"max-depth": ["error", 3]`
  - `"max-params": ["error", 4]`
- **Confini di import (`no-restricted-imports`):**
  - `src/components/**` → vietati `@/features/*`, `@/app/*`
  - `src/content/**` e `src/lib/**` → vietati `@/components/*`, `@/features/*`, `@/app/*`
  - `src/features/**` → vietati `@/app/*`, `@/features/*` (import intra-feature relativi `./`)
- **Eccezioni permanenti:**
  - `src/components/ui/**/*.{ts,tsx}` e `src/app/(root)/design-system/**/*.{ts,tsx}` (esenti da `max-lines` e complessità)
  - `src/content/**/*.ts` (esente da `max-lines`)
- **Strategia *ratchet*:** attivazione immediata come `"error"` nella Fase 1 con allowlist temporanea `LEGACY_OVERSIZED_FILES`, svuotata progressivamente e rimossa nella Fase 6.

---

## 3. Architettura contenuti multilingua IT/DE

Riferimento: [Architettura dei contenuti multilingua IT/DE in TypeScript](./wayfinder/architecture-refactor/tickets/03-multilingual-content-architecture.md).

- **`src/content/data/`:** invariato come sorgente unica di entità strutturali (`club`, `committee`, `documents`, `history`, `partners`) con brevi etichette `LocalizedText` risolte via `pickText`.
- **`src/content/pages/<page>/` e `src/content/shared/<area>/`:**
  - `schema.ts`: interfaccia TypeScript del contenuto + eventuali path immagini / costanti strutturali condivise (oppure `media.ts`).
  - `it.ts`: dizionario italiano puro (`satisfies <Page>Content`).
  - `de.ts`: dizionario tedesco puro (`satisfies <Page>Content` — `tsc` garantisce parità 100%).
  - `get.ts`: lookup statico `dict[locale]` senza ricorsione runtime `localize()`.
  - Per `src/content/pages/schwingen/`: `types.ts`, `media.ts`, `it/`, `de/`, `get.ts`.
- **Isolamento contenuti:** vietati gli import cross-page (es. `home` non legge più da `training` o `partners`; testi condivisi promossi in `src/content/shared/`).
- **Documentazione:** breve nota di aggiornamento in [ADR 0006](./adr/0006-typed-typescript-i18n-and-localized-slugs.md).

---

## 4. Componenti condivisi e scomposizione file > 100 righe

Riferimento: [Catalogo componenti riutilizzabili e scomposizione dei file > 100 righe](./wayfinder/architecture-refactor/tickets/04-reusable-component-catalog-and-decomposition.md).

### Nuovi componenti riutilizzabili

- `src/components/shared/fact-list.tsx` (`FactList`) — Home, Allenamenti, Eventi
- `src/components/shared/page-breadcrumb.tsx` (`PageBreadcrumb`) — Documenti `[year]`/`others`
- `src/components/shared/external-link.tsx` (`ExternalLink`) — Contatti, Privacy, Iscrizione, Footer, Schwingen
- `src/components/shared/brand-cta-band.tsx` (`BrandCtaBand`) — Home, Partner, Capitoli Schwingen
- `src/components/layout/section-header.tsx` — aggiunta prop opzionale `action?: ReactNode`
- `src/features/documents/document-archive-nav.tsx` (`DocumentArchiveNav`) — Documenti `[year]`/`others`

### Scomposizione dei 6 componenti trasversali > 100 righe

| Origine | Destinazione (≤ 85 righe effettive) |
| --- | --- |
| `layout/mobile-nav-sheet.tsx` (257) | `layout/{mobile-nav-sheet,mobile-nav-links,mobile-nav-footer,nav-utils}.tsx/.ts` |
| `layout/site-footer.tsx` (236) | `layout/{site-footer,footer-columns}.tsx` (data-driven) |
| `layout/desktop-nav-links.tsx` (109) | `layout/desktop-nav-links.tsx` (~65, data-driven + `nav-utils.ts`) |
| `editorial/page-hero.tsx` (162) | `features/home/home-hero.tsx` (~85) + `components/shared/inner-hero.tsx` (~60) |
| `editorial/partner-grid.tsx` (239) | `features/partners/{partner-card,partner-grid,partner-strip}.tsx` |
| `editorial/committee-member-card.tsx` (116) | `features/association/{member-portrait,committee-member-card,honour-member-card}.tsx` |

---

## 5. Architettura modulare dei formulari (`@tanstack/react-form`)

Riferimento: [Architettura modulare dei formulari (Iscrizione e Richiesta Evento)](./wayfinder/architecture-refactor/tickets/05-forms-architecture-and-shared-primitives.md).

- Dipendenza: **`@tanstack/react-form`** (v1) con pattern ufficiale `createFormHook` + validazione Zod v4 su `onSubmit`.
- Struttura `src/features/forms/` (tutti `.tsx` ≤ 70 righe, tutti `.ts` ≤ 95 righe):
  - `schema.ts`, `formatters.ts`, `form-context.ts`, `use-form-transport.ts`
  - `form-fields.tsx`, `consent-field.tsx`, `form-fallback-alert.tsx`, `form-shell.tsx`
  - `membership-tier-section.tsx`, `membership-identity-section.tsx`, `membership-info-column.tsx`, `membership-form.tsx`
  - `event-details-section.tsx`, `event-contact-section.tsx`, `event-request-form.tsx`
- Disaccoppiamento di `src/lib/mailer.ts` in infrastruttura pura (`sendNotificationEmail({ replyTo, subject, text })`); `src/app/api/forms/route.ts` orchestra schema, formattazione e invio.

---

## 6. Composizione della Guida alla lotta svizzera e delle pagine

Riferimento: [Composizione modulare della Guida alla lotta svizzera e delle pagine](./wayfinder/architecture-refactor/tickets/06-schwingen-guide-and-pages-composition.md).

- Ogni `src/app/[lang]/**/page.tsx` resta **≤ 80 righe effettive** (solo `generateStaticParams`, `generateMetadata`, risoluzione locale/contenuti, `JsonLd` e composizione di sezioni).
- **`src/features/schwingen/`:**
  - `chapters/festivals-chapter.tsx` → + `festivals-day-flow.tsx`, `festivals-federal-section.tsx`
  - `region-grid.tsx` → + `region-map-panel.tsx`
  - `chapters/rules-chapter.tsx` → + `rules-bout-scoring-section.tsx`, `rules-back-contact-section.tsx`
  - `chapters/techniques-chapter.tsx` → + `techniques-grip-bridge-section.tsx`, `techniques-video-archive.tsx`
  - `chapters/values-chapter.tsx` → + `values-closing-sections.tsx`
  - `chapter-pager.tsx` → helper locale `PagerCard` (~58 righe)
  - Pagine indice e capitolo → `chapter-card-grid.tsx`, `chapter-page-view.tsx`, `seo.ts`
- **Altre pagine in `src/features/`:**
  - `home/`: `home-sport-section`, `home-training-section`, `home-club-section`, `home-events-section` (fascia partner composta in `app/[lang]/page.tsx`)
  - `training/`: `training-schedule-section`, `training-venue-section`, `training-access-section`, `training-faq-section`
  - `contacts/`: `contacts-referents-column`, `contacts-info-column`
  - `association/`: `association-overview-section`, `association-members-sections`
  - `events/`: `events-offer-section`
  - `documents/`: `documents-featured-cards`, `documents-archive-grid`, `document-folder-view` (condiviso tra `[year]` e `others`)
  - `partners/page.tsx`: composizione diretta di `<BrandCtaBand side={<CommitteeMemberCard ... />} />` in `app/`

---

## 7. Roadmap esecutiva in 6 fasi e rete di sicurezza (Vitest)

Riferimento: [Rete di sicurezza (test) e roadmap operativa a fasi del refactor](./wayfinder/architecture-refactor/tickets/07-verification-and-phased-refactor-roadmap.md).

### Fase 1 — Rete di sicurezza (Vitest) & ESLint ratchet
1. Installare `vitest`, aggiungere `vitest.config.ts` con alias `@/* → ./src/*`, aggiornare `package.json` (`"test": "vitest run"`, `"test:watch": "vitest"`), rimuovere `tests/alias-loader.mjs` e l'override `test/no-import-node-test` da `eslint.config.mjs`.
2. Migrare `tests/content-integrity.test.ts` e `tests/routes.test.ts` a Vitest.
3. Aggiungere `tests/forms-schema.test.ts` (schemi Zod `membership`/`event`, quote minime 20/50 CHF, consenso, formattatori IT/DE) e `tests/seo.test.ts` (`buildPageMetadata`, JSON-LD).
4. Attivare in `eslint.config.mjs` tutte le nuove regole (`max-lines`, `complexity`, `max-depth`, `max-params`, `no-restricted-imports`) con allowlist temporanea `LEGACY_OVERSIZED_FILES`.
5. Gate: `npm run typecheck && npm run lint && npm test && npm run build`.

### Fase 2 — Contenuti multilingua IT/DE
1. Migrare `src/content/shared/*` e `src/content/pages/*` (inclusi i 6 capitoli Schwingen) a `schema.ts`/`it.ts`/`de.ts`/`get.ts` con asset condivisi.
2. Eliminare gli import cross-page tra contenuti (es. `home` → `training`/`partners`).
3. Estendere `tests/content-integrity.test.ts` sui nuovi dizionari IT/DE e aggiungere la nota di aggiornamento in [ADR 0006](./adr/0006-typed-typescript-i18n-and-localized-slugs.md).
4. Gate verde.

### Fase 3 — Infrastruttura `src/lib/` & componenti trasversali
1. Spezzare `src/lib/seo.ts` → `src/lib/seo/{metadata,json-ld}.ts` e `src/lib/routes.ts` → `src/lib/routes/{definitions,helpers}.ts`.
2. Rendere `src/lib/mailer.ts` infrastruttura pura (`sendNotificationEmail`).
3. Migrare `components/{editorial,embeds,seo}` in `components/shared/` e `features/{home,partners,association}/`, creare i 4 nuovi componenti condivisi (`FactList`, `PageBreadcrumb`, `ExternalLink`, `BrandCtaBand`), aggiungere `action` a `SectionHeader` e scomporre i 6 componenti > 100 righe.
4. Rimuovere i file sistemati da `LEGACY_OVERSIZED_FILES` e verificare il gate.

### Fase 4 — Formulari con `@tanstack/react-form`
1. Installare `@tanstack/react-form`.
2. Implementare `src/features/forms/` (`schema`, `formatters`, `form-context`, `use-form-transport`, campi, guscio e sezioni ≤ 70 righe).
3. Aggiornare `src/app/api/forms/route.ts`, `membership/page.tsx`, `events/page.tsx` e `tests/forms-schema.test.ts`.
4. Rimuovere `src/components/forms/` e `src/lib/forms-schema.ts`, aggiornare `LEGACY_OVERSIZED_FILES` e verificare il gate.

### Fase 5 — Guida alla lotta svizzera e pagine `src/app/[lang]/`
1. Migrare e scomporre `src/features/schwingen/` e tutte le 12 pagine > 100 righe nelle rispettive `src/features/*` (ogni `page.tsx` ≤ 80 righe).
2. Rimuovere le vecchie cartelle vuote da `src/components/`.
3. Aggiornare `LEGACY_OVERSIZED_FILES` e verificare il gate.

### Fase 6 — Chiusura ratchet & Gate finale
1. Eliminare completamente `LEGACY_OVERSIZED_FILES` da `eslint.config.mjs`.
2. Eseguire `npm run typecheck && npm run lint && npm test && npm run build`.
3. Smoke check visivo/funzionale delle rotte IT/DE principali (Home, Guida alla lotta svizzera + capitoli, Allenamenti, Eventi + form, Associazione, Partner, Documenti + anno/altri, Iscrizione + form, Contatti, Privacy).
