---
title: Refactor ATLS 2026 — Da DaisyUI a shadcn/ui e nuova architettura contenuti
labels:
  - wayfinder:map
status: closed
---

## Destination

Produrre una **specifica completa e pronta all'implementazione** per il refactor di `lottasvizzera.ch`: architettura multi-pagina `/[lang]/...` (IT/DE) su Next.js 16 App Router (runtime server), design system editoriale ispirato a `Sito_ATLS_2026` migrato da DaisyUI 5 a **shadcn/ui (Base UI)**, catalogo completo dei componenti riutilizzabili, strategia contenuti/i18n nel repository, formulari server-side, integrazione di Archivio documenti (Google Drive) e Cookie Consent esistenti, e piano operativo a fasi.

## Notes

- **Dominio:** Associazione Ticinese di Lotta Svizzera (ATLS / TKSV), sito istituzionale e sportivo bilingue IT/DE. Consultare sempre [GLOSSARY.md](../../GLOSSARY.md), [DESIGN.md](../../DESIGN.md) e gli ADR in [docs/adr/](../adr/).
- **Skill da consultare durante i ticket:** `grilling`, `domain-modeling` (per i ticket `grilling` e aggiornamento continuo di `GLOSSARY.md` / `docs/adr/`), `shadcn` (in `.agents/skills/shadcn/`), `research` (per i ticket `research`), **`design-taste-frontend`** (regole vincolanti su gerarchia, tipografia, fotografie, superfici e micro-interazioni).
- **Regole di design vincolanti (da audit `/design-taste-frontend`, `site-kind: other`):**
  - **One system & equal edges:** un solo `.wrap` condiviso da Header, ogni sezione e Footer (griglia 12 colonne, gap `24px` / `12px` mobile), un solo stile di bottone primario + uno secondario (`44-48px`, `16px`), una sola scala di radius (foto/card `0px`, bottoni/input `2px`), massimo due livelli di annidamento box.
  - **One section per screen & varietà visiva:** Hero da solo sul primo schermo (nessuna striscia quick-links, nessun badge/scrim/testo sopra la foto), sezioni top-aligned con composizioni fotografiche variate (`split`, `pair`, `trio`, `bleed`, `strip`), nessuna striscia di "big stat numbers", nessun carosello auto-scorrevole, `footer.closing` unificato.
  - **Tipografia pulita:** `display-weight: 400` (mai bold-and-big `600`/`700`), testo `400`/`500`, corpo e liste `≥ 16px` in `--ink` (`≥ 7:1`), nulla sotto `13px`, label in sentence case (`13px/500`, mai `UPPERCASE` spaziato), niente `<em>` rosso ripetuto in ogni titolo.
  - **Fotografie & zero segnaposto grezzi:** nessuna `<figcaption>` decorativa sotto le foto editoriali (crediti archivio in `<details>` nel footer), loghi partner a colori originali, monogrammi tipografici puliti per membri del Comitato senza foto (mai scritte "Foto in arrivo").
  - **Superfici & Motion:** interfaccia al 90-95% neutra (`paper` + `sand`), al massimo una fascia `brand` (`#92382f`, contrasto `≥ 7:1`), nessuna sezione dark extra e nessun effetto shader/WebGL; motion limitato a ingresso Hero al load (una volta sola), hover/press micro-layer (`lift 2px`, `zoom 1.02-1.03`, `step 1px`, underline draw) e 1 momento editoriale — **mai** `scroll-reveal` / fade-in generici allo scroll su card o sezioni.
  - **Eccezione dati reali (vs regola 9 della skill):** trattandosi del sito reale di ATLS, si usano l'indirizzo, le email e i contatti ufficiali verificati dell'associazione (non `.example`).
- **Preferenze consolidate (già fissate negli ADR 0001-0005):**
  - Runtime server Next.js 16 App Router (es. Vercel), niente PHP o export statico ([ADR 0001](../adr/0001-nextjs-server-runtime-over-static-php.md)).
  - Architettura multi-pagina attraente e logica, non one-page ([ADR 0002](../adr/0002-multi-page-architecture-over-draft-one-pager.md)).
  - `shadcn/ui` su **Base UI** (`@base-ui/react`) con tema editoriale chiaro unico fedele alla palette calda di `Sito_ATLS_2026` ([ADR 0003](../adr/0003-shadcn-base-ui-and-editorial-light-theme.md)).
  - Routing locale esplicito `/[lang]/...` con redirect dai vecchi URL `/pages/*` ([ADR 0004](../adr/0004-explicit-locale-path-routing.md)).
  - `Sito_ATLS_2026` come fonte canonica IT/DE, **tranne** Archivio documenti (Google Drive) e Cookie Consent che restano dal sito attuale ([ADR 0005](../adr/0005-content-source-boundary-documents-and-cookie-consent.md)).
  - Contenuti mantenuti dentro questo repository nel modo più comodo e semplice possibile (niente CMS esterni per ora).
  - Tipografia: evitare font banali, scegliere un pairing di carattere adatto all'identità svizzera/editoriale ATLS.
- **Fonte visiva e contenutistica di riferimento:** `/Users/lorenzo/code/Sito_ATLS_2026/dist/`.
- **Regola Wayfinder:** questo piano è di sola progettazione/decisione; non scrivere codice applicativo finché la mappa non è completa (eventuali prototipi usa-e-getta solo se emerge un ticket `wayfinder:prototype`).

## Decisions so far

<!-- Indice dei ticket chiusi: una riga per ticket risolto con sintesi e link -->

- [Ricerca tipografica: font pairing non banale per identità editoriale svizzera ATLS](./tickets/01-typography-and-font-pairing-research.md): verificati 4 pairing OFL compatibili `next/font` + IT/DE (`opsz` + `italic`); raccomandato `Newsreader` + `Schibsted Grotesk` (alternativa calda `Fraunces` + `Instrument Sans`), report in [typography-font-pairing.md](../research/typography-font-pairing.md).
- [Verifica tecnica setup shadcn/ui con Base UI su Next.js 16 + Tailwind CSS v4](./tickets/02-shadcn-base-ui-setup-research.md): confermata compatibilità piena (`shadcn@4.24.0`, `@base-ui/react@1.9.0`, preset `sera`), documentate 5 insidie del repo (alias `@/*`, `src/components/ui/`, audit DaisyUI, ESLint, `@utility type-*`) e API Base UI in [shadcn-base-ui-setup.md](../research/shadcn-base-ui-setup.md).
- [Architettura dell'informazione, sitemap multi-pagina e struttura delle pagine](./tickets/03-information-architecture-and-page-structure.md): definita sitemap multi-pagina sport-first (10 rotte + 6 sotto-rotte per **La lotta svizzera** al posto di "Cultura", Navbar con `La lotta svizzera` prima voce, Home in 6 schermate pulite secondo `design-taste-frontend`, Comitato con avatar/monogrammi compatti, redirect 308 dai vecchi `/pages/*`).
- [Organizzazione dei contenuti IT/DE nel repository e strategia i18n](./tickets/04-content-architecture-and-i18n-ergonomics.md): rimozione di `react-i18next` a favore di moduli TypeScript tipizzati in `src/content/` (dati condivisi `{ it, de }` + file IT/DE per testi lunghi/UI, niente MDX) e URL localizzati IT/DE via `src/lib/routes.ts` + rewrite in `src/proxy.ts` ([ADR 0006](../adr/0006-typed-typescript-i18n-and-localized-slugs.md)).
- [Architettura dei formulari (Iscrizione e Richiesta Evento), invio email e anti-spam](./tickets/05-forms-backend-and-anti-spam.md): invio server-side via SMTP diretto del dominio (`nodemailer` in `src/lib/mailer.ts`), validazione `zod` su submit (`FieldGroup`/`Field`), Iscrizione snellita, solo notifica a `info@lottasvizzera.ch` con `Reply-To`, anti-spam senza CAPTCHA e fallback `mailto:` + copia testo.
- [Integrazione Archivio Documenti (Google Drive) e Cookie Consent nel nuovo stile](./tickets/06-documents-archive-and-cookie-consent-integration.md): Google Drive (`2016-2026` + Altri in `src/content/documents.ts`) come fonte unica dei documenti (solo 2 PDF operativi in `public/documents/`), rimozione di `react-cookie-consent`/`cookies-next` a favore di opt-in contestuale inline (`ExternalEmbedConsent`) per Google Maps e Google Drive + controllo di revoca in Privacy.
- [Design system editoriale ATLS: token semantici, tipografia, superfici e motion](./tickets/07-design-system-tokens-and-visual-direction.md): congelati `Newsreader` (`400`) + `Schibsted Grotesk` (`400`/`500`), token WCAG verificati (`paper`/`sand`/`brand`), preset `sera`, radius `0px`/`2px`, bottoni `48px` e motion a 3 strati in [DESIGN.md](../../DESIGN.md) (include guida e prompt per volantini/comunicazione).
- [Catalogo dei componenti riutilizzabili shadcn/ui e pattern di sezione ATLS](./tickets/08-shadcn-reusable-component-catalog.md): definiti i 17 primitivi shadcn Base UI in `src/components/ui/`, 4 famiglie di componenti riutilizzabili ATLS (`layout/`, `editorial/`, `schwingen/`, `forms/`+`embeds/`), normalizzazione alias `@/* → ./src/*` con pulizia DaisyUI e pagina `/design-system` solo dev.
- [Strategia migrazione asset multimediali, ottimizzazione immagini e SEO/Metadata](./tickets/09-assets-media-and-seo-migration.md): organizzazione `public/` con pre-ottimizzazione `sharp` (~58 MB → ~8-12 MB), conservazione di 4 foto reali del sito attuale (`mat.jpeg` al posto del render 3D `eventi.webp`, `section-lotta.jpg`, `section-atls.jpg`, `home.jpg`) + dati tecnici tappetone (`7 m`/`5 m`/`2,8 m`) e palestra (`60 m²`) + link G+S Schwingen, `next/image` AVIF/WebP e SEO bilingue (`www.lottasvizzera.ch`, `hreflang`, `sitemap.ts`, JSON-LD).
- [Piano operativo a fasi, roadmap di migrazione e criteri di verifica QA/a11y](./tickets/10-phased-migration-roadmap-and-qa-gate.md): consolidata l'intera specifica in [REFACTOR-PLAN.md](../REFACTOR-PLAN.md) su 5 fasi (`refactor/atls-2026` da `develop`), validazione env SMTP fail-fast all'avvio server (`src/instrumentation.ts`), gate QA/a11y `design-taste-frontend` e prerequisiti di lancio.

## Not yet specified

<!-- Mappa completata: tutta la nebbia è stata risolta e consolidata in docs/REFACTOR-PLAN.md. -->

## Out of scope

- **Export statico HTML e backend PHP (`hosting/api/forms.php`) per Hostpoint:** superati dalla scelta del runtime server Next.js ([ADR 0001](../adr/0001-nextjs-server-runtime-over-static-php.md)).
- **CMS headless esterno (Sanity, Strapi, Contentful, ecc.):** per questa fase tutti i contenuti restano nel repository git.
- **Dark mode globale / selettore tema:** escluso per preservare l'identità editoriale calda di ATLS ([ADR 0003](../adr/0003-shadcn-base-ui-and-editorial-light-theme.md)).
- **Pagamenti online per quote associative:** la quota di Membro passivo / Sostenitore continua a essere gestita offline dalla segreteria dopo la richiesta online.
- **Riscrittura editoriale da zero dei testi:** i testi IT/DE della bozza `Sito_ATLS_2026` sono la base canonica, con adattamenti strutturali solo dove richiesto dalla nuova architettura multi-pagina.
