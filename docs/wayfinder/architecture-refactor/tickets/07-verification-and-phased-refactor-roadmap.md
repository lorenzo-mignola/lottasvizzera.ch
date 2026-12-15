---
id: "07"
title: Rete di sicurezza (test) e roadmap operativa a fasi del refactor
labels:
  - wayfinder:grilling
status: closed
assignee: lorenzo
parent: map
blocked_by:
  - 02-eslint-and-clean-code-guardrails.md
  - 03-multilingual-content-architecture.md
  - 04-reusable-component-catalog-and-decomposition.md
  - 05-forms-architecture-and-shared-primitives.md
  - 06-schwingen-guide-and-pages-composition.md
---

## Question

Come consolidare tutte le decisioni in un piano operativo eseguibile a fasi atomiche e zero regressioni, e quale rete di sicurezza in `tests/` va aggiunta prima/durante il refactor?

In particolare:
- Quali nuovi test aggiungere (es. integrità e parità dei nuovi dizionari IT/DE, schemi e logica dei form, helper di routing/SEO)?
- In quale ordine eseguire le fasi del refactor (es. 1. Test & ESLint ratchet -> 2. Struttura contenuti IT/DE -> 3. Nuova topologia, scomposizione `src/lib/seo.ts` e `src/lib/routes.ts` sotto 200 righe & componenti condivisi -> 4. Formulari -> 5. Pagine e Guida alla lotta svizzera -> 6. Rimozione allowlist ESLint e gate finale `lint`/`typecheck`/`test`/`build`)?
- Qual è il documento finale di specifica consolidata da consegnare all'esecuzione?

## Resolution

Fissata la rete di sicurezza su **Vitest**, lo split dei moduli `src/lib/` oltre 200 righe, la roadmap esecutiva in 6 fasi e consolidata l'intera specifica pronta all'implementazione in [docs/ARCHITECTURE-REFACTOR-PLAN.md](../../../ARCHITECTURE-REFACTOR-PLAN.md):

### 1. Migrazione test a Vitest + nuovi test

- Installazione di **`vitest`** con `vitest.config.ts` (alias `@/* → ./src/*`), aggiornamento script `package.json` (`"test": "vitest run"`, `"test:watch": "vitest"`), rimozione di `tests/alias-loader.mjs` e dell'override ESLint `test/no-import-node-test`.
- Migrazione di `tests/content-integrity.test.ts` e `tests/routes.test.ts` a Vitest.
- Nuovi test:
  - `tests/forms-schema.test.ts`: validazione Zod `membership`/`event` (quote minime 20/50 CHF, consenso, campi obbligatori) e formattatori email IT/DE.
  - `tests/seo.test.ts`: `buildPageMetadata` e builder JSON-LD.
- Estensione di `tests/content-integrity.test.ts` per i nuovi dizionari `it.ts`/`de.ts` (incluse `shared/*` e tutti i 6 capitoli Schwingen).

### 2. Scomposizione di `src/lib/` oltre 200 righe

- `src/lib/seo.ts` (364) → `src/lib/seo/metadata.ts` (~85) + `src/lib/seo/json-ld.ts` (~160).
- `src/lib/routes.ts` (303) → `src/lib/routes/definitions.ts` (~120) + `src/lib/routes/helpers.ts` (~150).

### 3. Roadmap operativa in 6 fasi

1. **Fase 1:** Rete di sicurezza (Vitest + nuovi test) & attivazione ESLint *ratchet* (`LEGACY_OVERSIZED_FILES`).
2. **Fase 2:** Contenuti multilingua IT/DE (`schema.ts`/`it.ts`/`de.ts`/`get.ts`, stop import cross-page, nota ADR 0006).
3. **Fase 3:** Split `lib/seo/*` e `lib/routes/*`, `lib/mailer.ts` puro, `components/shared/` e scomposizione dei 6 componenti trasversali > 100 righe.
4. **Fase 4:** Formulari con `@tanstack/react-form` (`createFormHook`, `use-form-transport`, sezioni ≤ 70 righe).
5. **Fase 5:** Guida alla lotta svizzera (`features/schwingen/`) e 12 pagine `src/app/[lang]/` ≤ 80 righe.
6. **Fase 6:** Rimozione completa di `LEGACY_OVERSIZED_FILES` e gate finale (`typecheck`, `lint`, `test`, `build` + smoke check IT/DE).

### 4. Specifica consolidata

- Tutte le decisioni dei 7 ticket sono raccolte in [docs/ARCHITECTURE-REFACTOR-PLAN.md](../../../ARCHITECTURE-REFACTOR-PLAN.md).
