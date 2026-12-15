---
title: Refactor Architetturale ATLS — Clean Code, Componenti <= 100 righe e Contenuti IT/DE
labels:
  - wayfinder:map
status: closed
---

## Destination

Produrre una **specifica completa e pronta all'esecuzione** per un refactor puramente strutturale (100% behavior-preserving, zero modifiche visive, funzionali, URL o SEO) di `lottasvizzera.ch`: nuova architettura pulita di `src/`, regola ESLint `max-lines: 100` su tutti i file `.tsx` (esclusi solo `src/components/ui/**` e `src/app/(root)/design-system/**`) più guardrail essenziali di clean code, catalogo completo dei componenti riutilizzabili e scomposizione dei file oltre le 100 righe, nuova struttura TypeScript tipizzata per i contenuti multilingua IT/DE, rete di sicurezza test e piano operativo a fasi.

## Notes

- **Dominio:** Associazione Ticinese di Lotta Svizzera (ATLS / TKSV), sito istituzionale e sportivo bilingue IT/DE. Consultare sempre [GLOSSARY.md](../../../GLOSSARY.md), [DESIGN.md](../../../DESIGN.md) e gli ADR in [docs/adr/](../../adr/).
- **Skill da consultare durante i ticket:** `grilling`, `domain-modeling` (per ogni ticket `grilling` e aggiornamento di `GLOSSARY.md` / `docs/adr/`), `codebase-design` (per confini di modulo e astrazioni profonde), `safe-refactor` (per invarianti behavior-preserving e verifica).
- **Vincoli fissati in fase di charting:**
  - **Solo refactor strutturale:** nessuna modifica a UI, design system, testi, URL localizzati, API form o SEO. Ogni fase deve lasciare verdi `npm run typecheck`, `npm run lint`, `npm test` e `npm run build`.
  - **Regola ESLint `max-lines: 100`:** applicata a tutti i `.tsx` (componenti custom e pagine/layout) con `skipBlankLines: true` e `skipComments: true`. Uniche eccezioni ammesse: `src/components/ui/**` (primitivi generati da `shadcn/ui`) e `src/app/(root)/design-system/**` (catalogo solo dev).
  - **Contenuti multilingua:** approccio TypeScript tipizzato nel repository (niente CMS esterni o librerie i18n pesanti), puntando a separare dati strutturali condivisi e dizionari per lingua (`it` / `de`) sullo stesso schema tipizzato.
  - **Regola Wayfinder:** questa mappa è di sola progettazione/decisione; non scrivere codice applicativo finché la mappa non è completa e consolidata nel piano operativo finale.

## Decisions so far

<!-- Indice dei ticket chiusi: una riga per ticket risolto con sintesi e link -->

- [Architettura cartelle e confini di dominio in src/](./tickets/01-project-folder-architecture.md): definita topologia ibrida a 6 cartelle (`app/`, `features/`, `components/{ui,layout,shared}`, `content/`, `lib/`, `types/`), 9 feature verticali con `forms/schema.ts` co-locato, dipendenze unidirezionali senza import cross-feature, naming `kebab-case` e stop ai barrel `index.ts`.
- [Regole ESLint, limite 100 righe e guardrail di Clean Code](./tickets/02-eslint-and-clean-code-guardrails.md): regole core ESLint (zero plugin extra) con `max-lines: 100` su `src/**/*.tsx`, `max-lines: 200` su `.ts` di logica (eccezioni solo `ui/`, `design-system/` e `content/` per `max-lines`), `complexity: 10`, `max-depth: 3`, `max-params: 4`, `no-restricted-imports` per layer e attivazione *ratchet* con allowlist temporanea.
- [Architettura dei contenuti multilingua IT/DE in TypeScript](./tickets/03-multilingual-content-architecture.md): `content/data/` resta sorgente unica entità con `LocalizedText`, mentre `content/pages/` e `content/shared/` passano a file `it.ts`/`de.ts` affiancati su `schema.ts` + asset condivisi con lookup statico `dict[locale]` (stop a `localize()` ricorsivo e import cross-page), con breve nota in ADR 0006.
- [Catalogo componenti riutilizzabili e scomposizione dei file > 100 righe](./tickets/04-reusable-component-catalog-and-decomposition.md): definita scomposizione ≤ 85 righe dei 6 componenti trasversali (`mobile-nav-sheet`, `site-footer`, `desktop-nav-links`, `page-hero`, `partner-grid`, `committee-member-card`), 4 nuovi componenti in `components/shared/` (`FactList`, `PageBreadcrumb`, `ExternalLink`, `BrandCtaBand`), prop `action` su `SectionHeader` e `DocumentArchiveNav` in `features/documents/`.
- [Architettura modulare dei formulari (Iscrizione e Richiesta Evento)](./tickets/05-forms-architecture-and-shared-primitives.md): adozione di `@tanstack/react-form` (`createFormHook` + validazione Zod v4 `onSubmit`), scomposizione in `src/features/forms/` (`schema`, `formatters`, `form-context`, `use-form-transport`, campi/guscio condivisi e sezioni ≤ 70 righe) e disaccoppiamento di `src/lib/mailer.ts` in infrastruttura pura.
- [Composizione modulare della Guida alla lotta svizzera e delle pagine](./tickets/06-schwingen-guide-and-pages-composition.md): `page.tsx` sottili ≤ 80 righe, scomposizione dei 6 componenti Schwingen (≤ 75 righe) e delle 12 pagine in sezioni di feature (`home`, `training`, `contacts`, `association`, `events`, `documents`, `forms/membership-info-column`) e composizione cross-feature esclusivamente in `app/`.
- [Rete di sicurezza (test) e roadmap operativa a fasi del refactor](./tickets/07-verification-and-phased-refactor-roadmap.md): migrazione test a Vitest (`forms-schema`, `seo`, `content-integrity` esteso), split di `lib/seo/*` e `lib/routes/*` sotto 200 righe, roadmap in 6 fasi atomiche e specifica finale consolidata in [ARCHITECTURE-REFACTOR-PLAN.md](../../ARCHITECTURE-REFACTOR-PLAN.md).

## Not yet specified

<!-- Tutta la nebbia è stata chiarita e distribuita nei ticket aperti. -->

## Out of scope

- **Modifiche visive, tipografiche, di layout, copy o UX/UI:** il refactor è strettamente behavior-preserving.
- **Modifica o spezzettamento dei primitivi generati da `shadcn/ui` (`src/components/ui/**`):** esclusi dalla regola `max-lines: 100` per restare aggiornabili via CLI `shadcn`.
- **Refactor della pagina `/design-system` (`src/app/(root)/design-system/**`):** esclusa dalla regola `max-lines: 100` in quanto catalogo interno solo dev.
- **Migrazione a CMS esterni o librerie i18n di terze parti (`next-intl`, `react-i18next`, MDX):** i contenuti restano in moduli TypeScript tipizzati nel repository.
