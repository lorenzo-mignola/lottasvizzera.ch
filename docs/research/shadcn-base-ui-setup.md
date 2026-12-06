# Verifica tecnica: Setup shadcn/ui con Base UI su Next.js 16 + Tailwind CSS v4

**Ticket:** [Verifica tecnica setup shadcn/ui con Base UI su Next.js 16 + Tailwind CSS v4](../wayfinder/tickets/02-shadcn-base-ui-setup-research.md)  
**Data:** 2026-12-05  
**Fonti primarie verificate:**
- Output CLI reale `npx shadcn@latest info --json` (`shadcn@4.24.0`) eseguito su questo repository
- Registry ufficiale `npx shadcn@latest search @shadcn -t ui --json` e sorgente Base UI (`https://ui.shadcn.com/code/apps/v4/registry/bases/base/ui/button.tsx`)
- Metadati npm `@base-ui/react` (`npm view @base-ui/react version peerDependencies --json`)
- Documentazione skill ufficiale installata nel repo (`.agents/skills/shadcn/SKILL.md`, `cli.md`, `design-system.md`, `customization.md`, `rules/base-vs-radix.md`, `rules/forms.md`, `rules/composition.md`)
- File di configurazione del repo (`package.json`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`, `src/app/globals.css`, audit `src/`)

---

## 1. Stato attuale rilevato da `shadcn@4.24.0`

Eseguendo `npx shadcn@latest info --json` sul repository attuale:

- **Framework:** Next.js `16.5.0` (`next-app`, App Router, `rsc: true`, `srcDirectory: true`)
- **TypeScript:** `6.0.3` (`typescript: true`)
- **Tailwind CSS:** `v4` (`tailwindcss@4.3.5`, `@tailwindcss/postcss@4.3.5`, `tailwindConfig: null`, `tailwindCss: "src/app/globals.css"`)
- **Import alias rilevato:** `"@"`
- **Stato shadcn:** non ancora inizializzato (`config: null`, `components: []`)
- **Compatibilità `@base-ui/react`:** versione attuale **`1.9.0`**, peer dependencies `react: "^17 || ^18 || ^19"`, `react-dom: "^17 || ^18 || ^19"`, `@types/react: "^17 || ^18 || ^19"` — **pienamente compatibile** con `react@19.3.1` e `@types/react@19.3.3` presenti in `package.json`.

---

## 2. Scelta del preset iniziale e comando `init`

Dalla tabella ufficiale degli stili in `.agents/skills/shadcn/design-system.md`, esistono 8 preset nominati (`vega`, `nova`, `maia`, `lyra`, `mira`, `luma`, `rhea`, `sera`). Per il nostro design editoriale ATLS spiccano due candidati:

- **`sera` (Raccomandato):** *"Editorial and typographic — Serif display type, editorial pacing, magazine-like hierarchy."* È il preset ufficiale di shadcn pensato esattamente per siti con titoli serif e ritmo editoriale.
- **`lyra` (Alternativa geometrica):** *"Boxy and sharp — 0-4px radius, hard edges."* Utile se si preferisce partire da controlli squadrati a 0-4px (la bozza usa `border-radius: 3px` su bottoni/badge e `0` sui campi form) e sovrascrivere la tipografia in `globals.css`.

Poiché i token colore, font e radius verranno comunque personalizzati in `src/app/globals.css`, il comando di inizializzazione consigliato è:

```bash
npx shadcn@latest init --base base --preset sera --no-monorepo
```

*(oppure `--preset lyra` se nel ticket Design System si decide per geometrie più squadrate sin dal default).*

**Nota importante sulle dipendenze introdotte:**
- `@base-ui/react` (primitivi accessibili con import modulari `@base-ui/react/button`, `@base-ui/react/dialog`, ecc.)
- `class-variance-authority`, `clsx`, `tailwind-merge` (helper `cn()`)
- `lucide-react` (libreria icone default)
- `tw-animate-css` (animazioni CSS compatibili Tailwind v4)

---

## 3. Insidie specifiche di questo repository (verificate nel codice)

### 3.1 CRITICO — Collisione di path alias in `tsconfig.json`
In `tsconfig.json` oggi gli alias sono:
```json
"paths": {
  "@/*": ["./*"],
  "@components/*": ["./src/components/*"]
}
```
`@/` punta alla **root del repository** (`./*`, usato da `@/types/languages` e `@/util/constants`), **non** a `./src/*`!
- Se `components.json` usa i default `"components": "@/components"`, `"ui": "@/components/ui"`, `"utils": "@/lib/utils"`, i file finirebbero in `./components/` alla root invece che in `./src/components/`!
- **Soluzioni pulite (da confermare in implementazione):**
  1. **Opzione preferita (migrazione pulita):** spostare `types/` e `util/` dentro `src/` (o aggiungere `@/types/*` e `@/util/*` espliciti) e aggiornare `"@/*": ["./src/*"]`, mantenendo `@components/*` compatibile se serve. In questo modo `@/components/ui/*` e `@/lib/utils` funzionano secondo lo standard Next.js/shadcn senza attriti.
  2. **Opzione conservativa:** lasciare `"@/*": ["./*"]` e impostare in `components.json` alias espliciti `"components": "@/src/components"`, `"ui": "@components/ui"`, `"utils": "@/src/lib/utils"`, `"lib": "@/src/lib"`, `"hooks": "@/src/hooks"`.

### 3.2 Collisione cartella esistente `src/components/ui/`
Oggi `src/components/ui/` contiene già 3 file legacy basati su DaisyUI:
- `src/components/ui/text-header.tsx`
- `src/components/ui/language-switcher.tsx`
- `src/components/ui/button-dropdown.tsx`

Nessuno dei 3 nomi collide con i 61 primitivi ufficiali del registry `@shadcn`, ma durante il refactor conviene riservare `src/components/ui/` **esclusivamente ai primitivi shadcn/ui** e spostare i componenti applicativi/editoriali in cartelle dedicate (es. `src/components/layout/`, `src/components/editorial/`, `src/components/forms/`).

### 3.3 Rimozione completa di DaisyUI 5 (`src/app/globals.css` + 19 file)
L'audit su `src/` ha rilevato riferimenti DaisyUI in:
- `package.json`: dipendenza `"daisyui": "^5.8.3"` (e `"autoprefixer": "^10.7.1"`, superfluo con `@tailwindcss/postcss` v4).
- `src/app/globals.css`: `@plugin "daisyui" { ... }` + **due blocchi `@layer base` identici duplicati** di compatibilità Tailwind v3 (`border-color: var(--color-gray-200, currentcolor)`), da eliminare entrambi sostituendoli con i token shadcn `@theme inline` e `@layer base { * { @apply border-border outline-ring/50; } }`.
- `src/app/layout.tsx`: attributo `data-theme="autumn"` su `<html>`.
- **16 file JSX/TSX** con classi `btn`, `card`, `drawer`, `navbar`, `dropdown`, `breadcrumbs`, `divider`, `bg-base-*`, `text-base-*` (inclusi `error.tsx`, `not-found.tsx`, `cookie-consent.tsx`, `no-cookie.tsx`, `documents/*`, `contacts/*`, `NavBar/*`, `Hero/*`, `Sections/*`, `Card/*`).

### 3.4 Compatibilità ESLint (`@antfu/eslint-config@10.0.0`)
In `eslint.config.mjs` il repo usa `@antfu/eslint-config` con:
- `quotes: "double"`, `semi: true`, `brace-style: "1tbs"`
- `react: true`, `nextjs: true`, `formatters: true`

I file generati dalla CLI `shadcn` usano spesso virgolette doppie senza punto e virgola e possono attivare la regola `react-refresh/only-export-components` (perché `button.tsx`, `badge.tsx`, ecc. esportano sia il componente sia `*Variants` `cva`).
- **Azione prevista in fase di setup:** dopo `shadcn add`, eseguire `npm run lint` (`eslint --fix`) e aggiungere in `eslint.config.mjs` un override mirato per `src/components/ui/**/*.{ts,tsx}` che disabiliti solo `react-refresh/only-export-components` (mantenendo formattazione e regole di sicurezza attive).

### 3.5 Regola critica Tailwind v4 + `tailwind-merge` (`cn()`)
Dalla documentazione ufficiale `.agents/skills/shadcn/design-system.md`:
- **Non definire token di scala tipografica come `--text-*` in `@theme`**, perché `tailwind-merge` (`cn()`) interpreta classi `text-*` sconosciute come colori e può eliminare `text-muted-foreground` quando accostate.
- **Usare `@utility type-*`** (es. `@utility type-display`, `@utility type-eyebrow`) per ogni token tipografico custom.
- **Usare `@theme` (non `@theme inline`)** per sovrascrivere le scale di ombre (`--shadow-xs`, `--shadow-sm`).
- **Mantenere i valori esadecimali** della palette ATLS (non è obbligatorio convertire in OKLCH; `design-system.md` raccomanda di conservare i valori hex esatti quando provengono da una brand spec).

---

## 4. Differenze API Base UI rispetto a Radix UI (vincolanti per il catalogo componenti)

Verificate in `.agents/skills/shadcn/rules/base-vs-radix.md`, `forms.md` e `composition.md`:

| Pattern | Base UI (`--base base`) | Errore comune da evitare (abitudine Radix) |
|---|---|---|
| Composizione trigger / link | `render={<Link href="..." />}` + **`nativeButton={false}`** su elementi non-`<button>` | Usare `asChild` o dimenticare `nativeButton={false}` su `<Button render={<Link ... />}>` |
| `Select` | Richiede prop `items={[{ label, value }]}` sulla root; placeholder è un item `{ value: null }`; posizionamento via `alignItemWithTrigger` | Usare `<SelectValue placeholder="..." />` senza `items` |
| `Accordion` | Nessuna prop `type`; `multiple` booleano; `defaultValue` è sempre un array (`["item-1"]`) | Usare `type="single" collapsible defaultValue="item-1"` |
| `ToggleGroup` | `multiple` booleano; `defaultValue` è sempre un array | Usare `type="single"` con stringa |
| `Toast` | Componente `toast` di Base UI (`toast.add(...)`) | Importare `sonner` per default |
| Form layout | `FieldGroup` + `Field` + `FieldLabel` + `FieldDescription` + `FieldSet`/`FieldLegend`; validazione con `data-invalid` su `Field` e `aria-invalid` sul controllo | Usare `div` con `space-y-*` |
| Icone in `Button` | `<Icon data-icon="inline-start" />` / `inline-end`, senza classi `size-4` manuali | Mettere `w-4 h-4 mr-2` sull'icona |
| Group wrappers | `SelectItem` in `SelectGroup`, `DropdownMenuItem` in `DropdownMenuGroup`, `TabsTrigger` in `TabsList` | Renderizzare item direttamente in `*Content` |
| Accessibilità overlay | `DialogTitle`, `SheetTitle`, `DrawerTitle` obbligatori (anche `sr-only`) | Omettere il titolo nei drawer mobile o lightbox |

---

## 5. Primitivi disponibili nel registry `@shadcn` (61 componenti verificati)

Tutti i primitivi rilevanti per ATLS sono presenti ufficialmente nel registry `@shadcn` (verificati via `npx shadcn@latest search @shadcn -t ui`):
- **Azioni e controlli:** `button`, `button-group`, `badge`, `toggle`, `toggle-group`
- **Layout e contenitori:** `card`, `separator`, `aspect-ratio`, `scroll-area`, `accordion`, `collapsible`, `item`, `empty`, `table`
- **Navigazione:** `navigation-menu`, `dropdown-menu`, `breadcrumb`, `tabs`, `sheet`, `pagination`
- **Overlay:** `dialog`, `alert-dialog`, `popover`, `tooltip`, `hover-card`
- **Media / caroselli:** `carousel`, `avatar`, `skeleton`, `spinner`
- **Formulari:** `field`, `input`, `input-group`, `textarea`, `label`, `radio-group`, `checkbox`, `select`, `native-select`, `switch`
- **Feedback:** `alert`, `sonner` (o `toast` Base UI), `progress`

---

## 6. Sintesi operativa per i ticket successivi

- Nessun blocco di compatibilità tra **Next.js 16.5 + React 19.3 + Tailwind v4.3 + TypeScript 6.0 + shadcn Base UI (`@base-ui/react@1.9.0`)**.
- I due punti da tenere fissi nei ticket Design System (#07) e Catalogo Componenti (#08) sono:
  1. **Normalizzazione alias `@/*` in `tsconfig.json`** e separazione netta `src/components/ui/` (solo primitivi shadcn) vs componenti editoriali ATLS.
  2. **Uso rigoroso delle API Base UI** (`render` + `nativeButton={false}`, `FieldGroup`/`Field`, `@utility type-*`, `DropdownMenuGroup`, `SheetTitle`/`DialogTitle`).
