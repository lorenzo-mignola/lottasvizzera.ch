---
id: "08"
title: "Catalogo dei componenti riutilizzabili shadcn/ui e pattern di sezione ATLS"
labels:
  - wayfinder:grilling
status: closed
assignee: lorenzo
parent: map
blocked_by:
  - 03-information-architecture-and-page-structure.md
  - 07-design-system-tokens-and-visual-direction.md
---

## Question

Definire l'architettura completa dei **componenti riutilizzabili shadcn/ui** (livello primitivi + livello compositi editoriali ATLS) necessari per costruire tutte le pagine definite in [Architettura dell'informazione, sitemap multi-pagina e struttura delle pagine](./03-information-architecture-and-page-structure.md) applicando i token e le regole `design-taste-frontend` di [Design system editoriale ATLS: token semantici, tipografia, superfici e motion](./07-design-system-tokens-and-visual-direction.md).

Decisioni da chiudere in questa sessione:

1. **Livello 1 — Primitivi shadcn/ui (`src/components/ui/*` su Base UI):** elenco esatto dei primitivi da installare e personalizzare con un unico sistema coerente (es. `Button` con una sola coppia primario/secondario `44-48px` + `link`, `Card`, `Avatar` con `AvatarFallback` monogramma, `Sheet` per menu mobile full-screen, `DropdownMenu` per selettore lingua e menu Associazione, `Dialog` per lightbox della guida d'accesso CMFG, `Field`/`FieldGroup`/`FieldSet`/`Input`/`Textarea`/`RadioGroup`/`Checkbox` per i formulari, `Separator`, `Breadcrumb` per Documenti, `Alert` per stati form e cookie consent — **esclusi** `Carousel` auto-scorrevole e `Accordion` per contenuti che devono restare aperti).
2. **Livello 2 — Componenti di layout e sezione riutilizzabili (`src/components/editorial/*` e `src/components/layout/*`):** progettare blocchi componibili allineati al `.wrap` a 12 colonne e con profondità max 2 box:
   - `SectionShell` (wrapper `.wrap` condiviso + ritmo verticale 1/2 schermate + `surface="paper" | "sand" | "brand"`)
   - `SectionHeader` (`h2` top-aligned in `400`, eventuale label `13px/500` sentence case, introduzione `≥ 16px`)
   - `EditorialHero` (home hero pulito `100svh` con `data-enter` e senza scrim/badge sulla foto + variante compatta di pagina interna)
   - `PhotoComposition` (varietà compositiva: `split`, `pair`, `trio`, `bleed`, `strip` — foto a filo colonna senza didascalie decorative e con `m-zoom` sulle foto linkate)
   - `CommitteeMemberCard` & `HonourMemberCard` (card compatta con avatar/miniatura piccola e monogramma pulito per membri senza foto — mai "Foto in arrivo")
   - `TimelineList` (riutilizzabile per Storia ATLS in 8 tappe e per Origini nella Guida alla lotta svizzera)
   - `ChapterNav` & `ChapterPager` (navigazione tra i 6 capitoli di *La lotta svizzera* non-sticky + Precedente/Prossimo)
   - `TechniqueSequence` & `ScoreTable` (sequenze fotografiche 3-4 step e tabella punteggi `tabular-nums` della Guida alla lotta svizzera)
   - `PartnerGrid` (Sponsor principali + griglia statica Aziende sostenitrici con loghi a colori originali)
   - `MapWithConsent` & `LightboxFigure` (Google Maps protetto da Cookie Consent + guida accesso ingrandibile)
   - `SiteHeader`, `SiteFooter` (`footer.closing` unificato con `<details>` crediti), `LanguageSwitcher`
3. **Convenzioni codice & modularità:** struttura cartelle in `src/components/` (`ui/` riservata ai soli primitivi shadcn Base UI), separazione Server Component vs `"use client"`, rispetto rigoroso delle regole Base UI (`render` + `nativeButton={false}`, `FieldGroup`, `DropdownMenuGroup`, `SheetTitle`/`DialogTitle`) e pulizia di tutti i vecchi componenti DaisyUI.

## Resolution

Catalogo completo dei componenti riutilizzabili definito su due livelli, allineato a [DESIGN.md](../../DESIGN.md), [shadcn-base-ui-setup.md](../../research/shadcn-base-ui-setup.md) e `design-taste-frontend`.

### 1. Livello 1 — 17 primitivi shadcn/ui (Base UI) in `src/components/ui/`
Installati selettivamente via `npx shadcn@latest add` dopo `init --base base --preset sera --no-monorepo` e personalizzati nei `cva` secondo [DESIGN.md](../../DESIGN.md) (`0px`/`2px` radius, `48px` controlli, zero ombre a riposo, API Base UI):
- **Azioni:** `button` (`default`, `outline`, `link`), `badge`
- **Layout:** `card` (`rounded-none`, variante interattiva `lift 2px`), `separator`, `aspect-ratio`
- **Navigazione & overlay:** `sheet` (`SheetTitle`), `dropdown-menu` (`DropdownMenuGroup`), `dialog` (`DialogTitle`), `breadcrumb`
- **Persone:** `avatar` (`AvatarFallback` monogramma)
- **Formulari & feedback:** `field` (`FieldGroup`, `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldSet`, `FieldLegend`), `input`, `textarea`, `radio-group`, `checkbox`, `alert`, `spinner`
- **Esclusi deliberatamente:** `carousel`, `accordion`, `tabs`, `sonner`/`toast`.

### 2. Livello 2 — Componenti editoriali e applicativi riutilizzabili (`src/components/`)
Server Components di default, `"use client"` confinato ai soli fogli interattivi, profondità massima 2 box:
- **`src/components/layout/`:** `SiteHeader` (`LanguageSwitcher`, `AssociationMenu`, `MobileNavSheet` client), `SiteFooter` (`footer.closing` unificato + `<details>` crediti), `SectionShell` (`.wrap` 12 colonne + `surface="paper" | "sand" | "brand"`), `SectionHeader`.
- **`src/components/editorial/`:** `PageHero` (`home` `100svh` con `data-enter` + `inner`), `PhotoComposition` (`split`, `pair`, `trio`, `bleed`, `strip` con `m-zoom`), `TimelineList` (riutilizzato su **Storia** e **Origini**), `CommitteeMemberCard`, `HonourMemberCard`, `PartnerGrid` (loghi a colori originali), `LightboxImage` *(client)*.
- **`src/components/schwingen/`:** `ChapterNav`, `ChapterPager`, `TechniqueSequence`, `ScoreTable` (`tabular-nums`), `RegionGrid`.
- **`src/components/forms/` & `src/components/embeds/`:** `MembershipForm` *(client)*, `EventRequestForm` *(client)*, `FormFallbackAlert`, `ExternalEmbedConsent` *(client, Google Maps + Google Drive)*, `ConsentResetControl` *(client, Privacy)*.

### 3. Normalizzazione alias, pulizia legacy e `/design-system` dev-only
- Migrazione `types/` → `src/types/` e `util/` → `src/lib/`; alias unico in `tsconfig.json`: **`"@/*": ["./src/*"]`** (rimozione `@components/*`, `DrawerContext`, `useLangauge.ts` e tutti i vecchi componenti DaisyUI; icone sostituite da `lucide-react`).
- Override ESLint in `eslint.config.mjs` per `react-refresh/only-export-components` su `src/components/ui/**`.
- Inclusa una rotta di verifica interna **`/design-system`** attiva **solo in `development`** (`process.env.NODE_ENV !== "development"` → `notFound()`), per validare visivamente token, contrasti, stati dei 17 primitivi e blocchi editoriali prima dell'assemblaggio pagine.
