---
id: "07"
title: "Design system editoriale ATLS: token semantici, tipografia, superfici e motion"
labels:
  - wayfinder:grilling
status: closed
assignee: lorenzo
parent: map
blocked_by:
  - 01-typography-and-font-pairing-research.md
  - 02-shadcn-base-ui-setup-research.md
---

## Question

Tradurre la palette di `Sito_ATLS_2026` in un **design system coerente basato su Tailwind CSS v4 + token semantici shadcn/ui (Base UI)**, rispettando rigorosamente le regole di `design-taste-frontend` (`site-kind: other`) e partendo dai risultati di [Ricerca tipografica: font pairing non banale per identità editoriale svizzera ATLS](./01-typography-and-font-pairing-research.md) e [Verifica tecnica setup shadcn/ui con Base UI su Next.js 16 + Tailwind CSS v4](./02-shadcn-base-ui-setup-research.md).

Decisioni da chiudere in questa sessione:

1. **Scelta finale del font pairing e scala tipografica:** selezionare la coppia definitiva dalla ricerca #01 (`Newsreader` + `Schibsted Grotesk` / `Hanken Grotesk`, o `Fraunces` + `Instrument Sans`), applicando `--display-weight: 400` (mai bold-and-big), pesi testo `400`/`500`, corpo/liste `≥ 16px` (`max 62ch`), label in sentence case `13px/500`, nulla sotto `13px`, token `@utility type-*` (mai `--text-*`) e `tabular-nums` per cifre/punteggi.
2. **Mappatura token semantici shadcn/ui (`globals.css`):** mappare i colori della bozza (`--paper #f6f1e6`, `--ink #302b25`, `--red #92382f`, `--red-dark #72291f`, `--sand #e9dfcd`, `--line #d7cbbb`, `--muted #655e53`, `#fffaf2`) su `--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--secondary`, `--muted`, `--accent`, `--border`, `--ring`, verificando contrasto `≥ 7:1` per testo in `--ink` e su fascia `brand` (`#92382f`) e `≥ 4.5:1` per `--muted`.
3. **Sistema di superfici, griglia e geometria ("One system"):** fissare il `.wrap` condiviso (griglia 12 colonne, gap `24px`/`12px`), le sole 3 superfici (`paper`, `sand`, `brand` — nessuna superficie dark extra), la scala di radius unica (`0px` foto e card, `2px` bottoni/input), i filetti `1px` puliti (niente doppi bordi o cornici bianche finte sulle foto), e focus ring immediato `2px` senza transizione.
4. **Motion layer conforme a `design-taste-frontend`:** definire esattamente i soli 3 strati di movimento consentiti: (1) ingresso Hero una volta al caricamento (`~1.1s`), (2) micro-layer hover & press (`card lift 2px`, `photo zoom 1.02-1.03`, `button step 1px / press .985`, `arrow 3px`, `underline draw 150ms`), (3) 1 momento editoriale sobrio (es. momento tipografico indirizzo CMFG o foto-capitoli), **escludendo** qualsiasi `scroll-reveal` su card/sezioni e qualsiasi carosello automatico, con pieno rispetto di `prefers-reduced-motion`.

## Resolution

Design system editoriale ATLS congelato e documentato integralmente in **[DESIGN.md](../../DESIGN.md)** (valido sia per lo sviluppo web shadcn/ui Base UI sia come riferimento/prompt base per volantini, locandine e materiale di comunicazione IT/DE).

### Sintesi delle decisioni chiuse
1. **Tipografia definitiva:** **`Newsreader`** (`opsz 6-72`, `wght 400`, normal + italic) per display/titoli + **`Schibsted Grotesk`** (`wght 400`/`500`) per body/UI, self-hosted via `next/font/google` (`latin` + `latin-ext`, `tabular-nums`). Scala tipografica tramite `@utility type-*` (mai `--text-*`): `h1` `72/38px`, `h2` `48/30px`, `h3` `28/24px`, `lead` `20/18px`, `body` `16px` (`≤ 62ch`), `small` `14px`, `label` `13px/500` in sentence case; nulla sotto `13px`, mai display bold.
2. **Token colore semantici (`src/app/globals.css`) verificati WCAG 2.1:**
   - `--background: #f6f1e6` (`paper`), `--card` / `--popover: #fffaf2`, `--secondary` / `--muted` / `--accent: #e9dfcd` (`sand`)
   - `--foreground: #302b25` (`12.45:1` su paper, `10.62:1` su sand — AAA), `--muted-foreground: #655e53` (`5.69:1` / `4.85:1` — AA)
   - `--primary: #92382f` (`--primary-foreground: #ffffff`, `7.42:1` AAA; `--primary-hover: #7a2c24`, `9.49:1`), `--ring: #92382f` (`6.59:1`), `--border: #d7cbbb`, `--input: #c9bdac`, `--destructive: #9b1c1c`
   - Solo 3 superfici (`paper`, `sand`, `brand` `#92382f` + `#ffffff`), zero superfici dark extra.
3. **Geometria & preset shadcn/ui:** `npx shadcn@latest init --base base --preset sera --no-monorepo`; `.wrap` condiviso (`max-w-[1280px]`, griglia 12 colonne `gap-6`/`gap-3`), radius rigoroso (`0px` foto/card, `2px` bottoni/input), zero ombre a riposo, header fisso opaco `72px/56px` con filetto `1px`, una sola coppia di bottoni `48px` (`16px/500`).
4. **Motion (3 strati `design-taste-frontend`):** ingresso Hero al load (`~1.1s`), micro-layer hover & press (`lift 2px`, `zoom 1.025`, `step 1px`/`.985`, `arrow 3px`, `underline draw 150ms`, focus ring istantaneo) e momento tipografico per *Via Ciossa, Sigirino* su Allenamenti; nessun `scroll-reveal`, nessun carosello, pieno supporto `prefers-reduced-motion`.
