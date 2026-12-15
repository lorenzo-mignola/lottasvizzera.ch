---
id: "02"
title: Regole ESLint, limite 100 righe e guardrail di Clean Code
labels:
  - wayfinder:grilling
status: closed
assignee: lorenzo
parent: map
blocked_by: []
---

## Question

Quale configurazione esatta va introdotta in `eslint.config.mjs` (basato su `@antfu/eslint-config`) per imporre file piccoli e clean code senza creare rumore inutile?

In particolare:
- Configurazione precisa di `max-lines` a 100 righe (`skipBlankLines: true`, `skipComments: true`) per tutti i `.tsx` in `src/`, con eccezioni esplicite solo per `src/components/ui/**` e `src/app/(root)/design-system/**`.
- Quali guardrail complementari di clean code aggiungere (es. `complexity`, `max-depth`, `max-params`, limite righe dedicato per file `.ts` di logica in `src/lib/` escludendo i file di contenuti/dati)?
- Come gestire l'attivazione delle regole durante le fasi del refactor (es. `error` subito per impedire regressioni con eventuale elenco temporaneo di file legacy, oppure attivazione per cartella a mano a mano che viene rifattorizzata)?

## Resolution

Fissata la configurazione ESLint e i guardrail di Clean Code in `eslint.config.mjs` (usando esclusivamente regole core ESLint, zero nuove dipendenze):

### 1. Limiti di dimensione file (`max-lines`)

- **Componenti e pagine (`src/**/*.tsx`)**: `"max-lines": ["error", { max: 100, skipBlankLines: true, skipComments: true }]`.
- **Moduli di logica (`src/lib/**/*.ts`, `src/features/**/*.ts`, `src/app/**/*.ts`, `src/proxy.ts`)**: `"max-lines": ["error", { max: 200, skipBlankLines: true, skipComments: true }]`.
  - Questo porta in perimetro di scomposizione anche `src/lib/seo.ts` (364 righe) e `src/lib/routes.ts` (303 righe).
- **Eccezioni permanenti esplicite**:
  - `src/components/ui/**/*.{ts,tsx}` (primitivi generati da `shadcn/ui`) — esclusi da `max-lines` e dai guardrail di complessità.
  - `src/app/(root)/design-system/**/*.{ts,tsx}` (catalogo solo dev) — esclusi da `max-lines` e dai guardrail di complessità.
  - `src/content/**/*.ts` (dizionari e dati editoriali) — esclusi da `max-lines`.

### 2. Guardrail complementari di Clean Code

Applicati a `src/**/*.{ts,tsx}` (esclusi `src/components/ui/**` e `src/app/(root)/design-system/**`):
- `"complexity": ["error", 10]`
- `"max-depth": ["error", 3]`
- `"max-params": ["error", 4]`

### 3. Verifica automatica dei confini di import (`no-restricted-imports`)

In coerenza con [Architettura cartelle e confini di dominio in src/](./01-project-folder-architecture.md):
- `src/components/**/*.{ts,tsx}`: vietati `@/features/*` e `@/app/*`.
- `src/content/**/*.{ts,tsx}` e `src/lib/**/*.{ts,tsx}`: vietati `@/components/*`, `@/features/*` e `@/app/*`.
- `src/features/**/*.{ts,tsx}`: vietati `@/app/*` e `@/features/*` (gli import interni alla stessa feature usano percorsi relativi `./`, bloccando automaticamente qualsiasi import cross-feature).

### 4. Strategia di attivazione (*ratchet*)

- Le regole vengono attivate subito come `"error"` nella Fase 1 del refactor.
- Una allowlist temporanea esplicita (`LEGACY_OVERSIZED_FILES` in `eslint.config.mjs`) disattiva temporaneamente `max-lines` solo sui file legacy attualmente oltre soglia.
- Ogni fase del refactor rimuove i file sistemati dall'allowlist fino alla sua rimozione completa nella fase finale, garantendo zero regressioni e `npm run lint` sempre verde a ogni commit (compatibile con Husky / `lint-staged`).
