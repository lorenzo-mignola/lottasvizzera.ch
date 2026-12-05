---
id: "02"
title: "Verifica tecnica setup shadcn/ui con Base UI su Next.js 16 + Tailwind CSS v4"
labels:
  - wayfinder:research
status: closed
assignee: agent
parent: map
blocked_by: []
---

## Question

Qual è la configurazione tecnica esatta e priva di attriti per inizializzare e utilizzare **shadcn/ui con Base UI (`@base-ui/react`)** in questo repository (`next@16.5.0`, `react@19.3.1`, `tailwindcss@4.3.5`, `typescript@6.0.3`, `@antfu/eslint-config@10.0.0`), rimuovendo completamente `daisyui@5.8.3`?

La ricerca deve verificare contro fonti primarie (documentazione ufficiale shadcn/ui, Base UI, Tailwind CSS v4 e lo skill locale `.agents/skills/shadcn/SKILL.md`):

1. **Inizializzazione e `components.json`:** comando esatto CLI (`npx shadcn@latest init`), opzioni `--base base`, struttura cartelle (`src/components/ui`, `src/lib/utils.ts`), alias `tsconfig.json` esistenti (`@components/*`, `@/*`), e dipendenze npm introdotte (`@base-ui/react`, `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`, `tw-animate-css`).
2. **Tailwind CSS v4 & CSS tokens:** struttura esatta di `src/app/globals.css` con `@import "tailwindcss"`, `@theme inline`, rimozione di `@plugin "daisyui"` e delle regole compatibilità v3 duplicate già presenti in `globals.css`.
3. **Differenze API Base UI vs Radix UI:** pattern chiave da conoscere prima di progettare il catalogo componenti (es. `render` prop al posto di `asChild`, Portal/Positioner, Dialog/Sheet/Drawer, NavigationMenu/DropdownMenu, Tabs, Accordion, RadioGroup, Checkbox, Carousel).
4. **Compatibilità toolchain del repo:** eventuali conflitti noti con `typescript@6.0.3`, `react@19.3.1`, `next@16.5.0` (Turbopack) e `@antfu/eslint-config@10.0.0` sui file generati dalla CLI shadcn.

Salvare il report in `docs/research/shadcn-base-ui-setup.md` per sbloccare [Design system editoriale ATLS: token semantici, tipografia, superfici e motion](./07-design-system-tokens-and-visual-direction.md).

## Resolution

Verifica tecnica completata con `npx shadcn@latest info --json` (`shadcn@4.24.0`), registry ufficiale `@shadcn` (61 primitivi), npm (`@base-ui/react@1.9.0`) e audit del repository. Report completo in [shadcn-base-ui-setup.md](../../research/shadcn-base-ui-setup.md).

- **Compatibilità confermata:** Next.js `16.5.0`, React `19.3.1`, Tailwind CSS `4.3.5`, TypeScript `6.0.3` e `@base-ui/react@1.9.0` sono pienamente compatibili; il preset ufficiale **`sera`** è progettato proprio per siti editoriali con tipografia serif (alternativa squadrata: `lyra`).
- **Insidie specifiche del repo emerse:** (1) `tsconfig.json` mappa `@/*` alla root `./*` e non a `./src/*`, da allineare prima di `shadcn init`; (2) `src/components/ui/` contiene già 3 file DaisyUI legacy da separare dai primitivi shadcn; (3) 16 file JSX + `globals.css` (con 2 blocchi compatibilità Tailwind v3 duplicati) + `layout.tsx` vanno ripuliti da DaisyUI; (4) `@antfu/eslint-config` richiede un override per `react-refresh/only-export-components` su `src/components/ui/**`; (5) usare `@utility type-*` (mai `--text-*`) per evitare collisioni con `tailwind-merge`/`cn()`.
- **Regole API Base UI documentate:** `render` + `nativeButton={false}`, `FieldGroup`/`Field`, `Select` con `items`, `Accordion`/`ToggleGroup` con `multiple` e array `defaultValue`, `DropdownMenuGroup`, `DialogTitle`/`SheetTitle` obbligatori.
