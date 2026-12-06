# Piano Dettagliato di Refactor — `lottasvizzera.ch` (ATLS / TKSV 2026)

> **Specifica completa e pronta all'implementazione** — consolidamento finale della mappa Wayfinder ([docs/wayfinder/map.md](./wayfinder/map.md)).  
> Documenti collegati: [DESIGN.md](../DESIGN.md) · [GLOSSARY.md](../GLOSSARY.md) · [ADR 0001-0007](./adr/) · [Ricerca Tipografica](./research/typography-font-pairing.md) · [Verifica Setup shadcn Base UI](./research/shadcn-base-ui-setup.md)

---

## 1. Obiettivo e Principi Guida

Rifare `lottasvizzera.ch` (Next.js 16.5 App Router, React 19.3, TypeScript 6, Tailwind CSS 4.3) migrando da **DaisyUI 5 + `react-i18next`** a **shadcn/ui su Base UI (`@base-ui/react`) + dizionari TypeScript tipizzati**, adottando l'identità editoriale e i contenuti 2026 di `Sito_ATLS_2026` ma riorganizzati in un'architettura **multi-pagina sport-first**, integrando le risorse preziose del sito attuale (Archivio Documenti Google Drive, Cookie Consent, 4 fotografie reali e dati concreti di palestra/tappetone) e rispettando rigorosamente [DESIGN.md](../DESIGN.md) e la skill `design-taste-frontend` (`site-kind: other`).

### Decisioni architetturali vincolanti (ADR)
- **[ADR 0001](./adr/0001-nextjs-server-runtime-over-static-php.md):** Runtime server Next.js 16 (es. Vercel / Node), niente export statico né `forms.php`.
- **[ADR 0002](./adr/0002-multi-page-architecture-over-draft-one-pager.md):** Architettura multi-pagina **sport-first** (prima far scoprire la lotta svizzera in Ticino, poi l'associazione ATLS).
- **[ADR 0003](./adr/0003-shadcn-base-ui-and-editorial-light-theme.md):** `shadcn/ui` su Base UI (`@base-ui/react@1.9+`) con tema editoriale chiaro unico (`paper`, `sand`, al massimo una fascia `brand` `#92382f`), zero sezioni dark e zero dark mode.
- **[ADR 0004](./adr/0004-explicit-locale-path-routing.md):** Routing locale esplicito `/[lang]/...` (`it`, `de`) con redirect `308` dai vecchi `/pages/*`.
- **[ADR 0005](./adr/0005-content-source-boundary-documents-and-cookie-consent.md):** `Sito_ATLS_2026` fonte canonica IT/DE, preservando Archivio Documenti Google Drive, Cookie Consent opt-in e 4 foto/dettagli concreti del sito attuale.
- **[ADR 0006](./adr/0006-typed-typescript-i18n-and-localized-slugs.md):** Moduli TypeScript tipizzati in `src/content/` senza librerie i18n runtime + URL localizzati IT/DE mappati in `src/lib/routes.ts` e riscritti da `src/proxy.ts`.
- **[ADR 0007](./adr/0007-direct-external-embeds-under-swiss-nlpd.md):** Caricamento diretto di mappa e archivio documenti tramite `ExternalFrame` (`referrerPolicy="no-referrer"`), rimozione del muro opt-in `cookie-consent` e trasparenza in Privacy ai sensi della nLPD svizzera.

---

## 2. Architettura dell'Informazione & Mappa Rotte IT/DE

### Sitemap e URL pubblici localizzati (`src/lib/routes.ts`)

Le cartelle fisiche sotto `src/app/[lang]/` usano nomi canonici interni; `src/proxy.ts` esegue `NextResponse.rewrite` dagli slug pubblici IT/DE e gestisce lo switch lingua 1:1.

| Rotta interna (`src/app/[lang]/...`) | URL pubblico IT | URL pubblico DE | Scopo |
|---|---|---|---|
| `page.tsx` | `/it` | `/de` | Home vetrina **sport-first** (6 schermate) |
| `schwingen/page.tsx` | `/it/lotta-svizzera` | `/de/schwingen` | Copertina **Guida alla lotta svizzera** (6 capitoli) |
| `schwingen/[chapter]/page.tsx` | `/it/lotta-svizzera/{origini,regole,prese,federazione,feste,valori}` | `/de/schwingen/{ursprung,regeln,griffe,verband,feste,werte}` | 6 capitoli illustrati leggeri con navigazione condivisa |
| `training/page.tsx` | `/it/allenamenti` | `/de/training` | Allenamenti, palestra CMFG (`60 m²`), mappa + consenso, guida parcheggio, momento tipografico *Via Ciossa, Sigirino* |
| `events/page.tsx` | `/it/eventi` | `/de/anlaesse` | Eventi dimostrativi, foto reale tappetone + misure (`7 m`/`5 m`/`2,8 m`) + scuole + **form Richiesta Evento** (`#richiesta`) |
| `association/page.tsx` | `/it/associazione` | `/de/verein` | Chi siamo, ISV/ESV, foto Squadra, **Comitato** (7 card compatte con avatar/monogramma), **Membri d'onore** (Edi Ritter, Ruth Crotta) |
| `history/page.tsx` | `/it/storia` | `/de/geschichte` | Timeline illustrata ATLS in 8 tappe (`1895-2026`) |
| `partners/page.tsx` | `/it/partner` | `/de/partner` | Sponsor principali (Cetra), griglia statica Aziende sostenitrici (loghi a colori), invito partner + PDF + Boris Baroni |
| `documents/page.tsx` | `/it/documenti` | `/de/dokumente` | Indice Archivio Google Drive (`2026-2016` + `Altri`/`Weitere`) |
| `documents/[year]/page.tsx` | `/it/documenti/[year]` | `/de/dokumente/[year]` | Embed Drive protetto da consenso + link diretto + `Breadcrumb` |
| `documents/others/page.tsx` | `/it/documenti/altri` | `/de/dokumente/weitere` | Sezione Altri documenti Drive |
| `membership/page.tsx` | `/it/iscrizione` | `/de/mitglied-werden` | Diventa membro (`20`/`50` CHF) + **form Iscrizione snellito** + link PDF cartaceo |
| `contacts/page.tsx` | `/it/contatti` | `/de/kontakt` | `info@lottasvizzera.ch`, 4 referenti operativi (con link al Comitato completo), sede CMFG, Instagram |
| `privacy/page.tsx` | `/it/privacy` | `/de/datenschutz` | Informativa formulari + Google Maps/Drive (previo consenso) + controllo revoca consenso |
| `app/design-system/page.tsx` | `/design-system` *(solo `dev`)* | — | Anteprima token + 17 primitivi + blocchi editoriali (`notFound()` in produzione) |

### Redirect permanenti `308` (in `src/proxy.ts`)
- `/` → `/it` o `/de` (ordine: cookie `lottasvizzera_lang` → `Accept-Language` → fallback `it`)
- `/pages/history` → `/[lang]/storia` | `/de/geschichte`
- `/pages/training` → `/[lang]/allenamenti` | `/de/training`
- `/pages/mat` → `/[lang]/eventi` | `/de/anlaesse`
- `/pages/documents` (`?lang=`) → `/[lang]/documenti` | `/de/dokumente`
- `/pages/documents/[year]` (`?lang=`) → `/[lang]/documenti/[year]` | `/de/dokumente/[year]`
- `/pages/documents/others` (`?lang=`) → `/[lang]/documenti/altri` | `/de/dokumente/weitere`
- `/pages/contacts` → `/[lang]/contatti` | `/de/kontakt`

### Header, Footer e Anatomia Home
- **Header fisso opaco** (`72px` desktop / `56px` mobile, filetto singolo `1px`, nessuna trasparenza/blur, nessun secondo elemento `sticky`):
  - **6 voci ordinate per missione:** `La lotta svizzera` · `Allenamenti` · `Eventi` · `Associazione` *(dropdown piatto: Chi siamo & Comitato, La nostra storia, Partner)* · `Documenti` · `Contatti` + selettore `IT / DE` + unica CTA primaria `Diventa membro`. (Rimosso `FCTLS 2025`).
  - Mobile: `Sheet` full-screen (`SheetTitle` accessibile, target `≥ 44px`).
- **Home Page (6 schermate pulite secondo `design-taste-frontend`, zero quick-links strip, zero stat-strip gigante, zero badge/scrim sopra foto):**
  1. **Schermata 1 — Hero (`paper`, `100svh`):** split testo a sinistra (`h1` `Newsreader 400`, fatto concreto *"Allenamenti gratuiti ogni giovedì, 18:30-20:00 alla CMFG Arena di Sigirino"*, CTA primaria *Scopri la lotta svizzera* + secondaria *Vieni a provare*) e foto Ämmeten pulita a destra (`0px` radius).
  2. **Schermata 2 — "Cos'è la lotta svizzera?" (`brand` `#92382f`, testo `#ffffff` `7.42:1`, unica fascia di brand):** introduzione immediata in 30s + scatti d'azione e rispetto (`azione-arena.webp`, `stretta-di-mano.webp` Digitalflow `1052386`) + 6 card collegate dei capitoli (`lift 2px`).
  3. **Schermata 3 — "Provala a Sigirino: Allenamenti" (`paper`):** composizione fotografica variata (`pair`/`trio` con `palestra-proiezione.webp` Digitalflow `1052548`, `palestra.webp` Digitalflow `1041649`, `schwinghosen-rastrelliera.webp` Digitalflow `1041656`) + dettagli pratici `≥ 16px` + link pagina Allenamenti.
  4. **Schermata 4 — "Sul territorio: Eventi e Tappetone" (`sand`):** foto reale `tappetone.webp` + scuole/feste/fiere + link pagina Eventi.
  5. **Schermata 5 — "Chi porta avanti questo sport: l'ATLS" (`paper`):** presentazione sobria con `squadra.webp` (Digitalflow `1052178`), fatti integrati nel testo, loghi Partner a colori originali e link ad Associazione/Storia/Partner.
  6. **Schermata 6 — Chiusura + Footer (`footer.closing` su `sand`):** invito *Diventa membro da 20 CHF* + `info@lottasvizzera.ch` fusi sopra le 4 colonne link, link istituzionali (ESV, ISV, Gioventù+Sport Schwingen, Instagram) e riga legale + `<details>` crediti fotografici (incluso **Digitalflow**).

---

## 3. Design System & Catalogo Componenti Riutilizzabili (`shadcn/ui` Base UI)

Tutte le regole cromatiche, tipografiche (`Newsreader 400` + `Schibsted Grotesk 400/500`), geometriche (`0px` foto/card, `2px` controlli, `48px` bottoni, `.wrap` 12 colonne) e di motion (3 strati senza `scroll-reveal`) sono codificate in **[DESIGN.md](../DESIGN.md)**.

### Livello 1 — 17 primitivi shadcn/ui Base UI (`src/components/ui/`)
Inizializzati con `npx shadcn@latest init --base base --preset sera --no-monorepo` e personalizzati via `cva` + `@theme inline` + `@utility type-*` (mai `--text-*`):
- `button`, `badge`, `card`, `separator`, `aspect-ratio`, `sheet`, `dropdown-menu`, `dialog`, `breadcrumb`, `avatar`, `field`, `input`, `textarea`, `radio-group`, `checkbox`, `alert`, `spinner`.
- Regole Base UI vincolanti: `render` + `nativeButton={false}` sui trigger/link non-`<button>`, `FieldGroup`/`Field`/`FieldSet` nei form, `DropdownMenuGroup`, `SheetTitle`/`DialogTitle` obbligatori, icone `lucide-react` con `data-icon`.

### Livello 2 — Componenti editoriali e applicativi (`src/components/`)
- **`layout/`:** `SiteHeader` (`LanguageSwitcher`, `AssociationMenu`, `MobileNavSheet`), `SiteFooter`, `SectionShell` (`surface="paper" | "sand" | "brand"`), `SectionHeader`.
- **`editorial/`:** `PageHero` (`home` / `inner`), `PhotoComposition` (`split`, `pair`, `trio`, `bleed`, `strip`), `TimelineList` (Storia + Origini), `CommitteeMemberCard` (avatar piccolo + monogramma tipografico pulito, mai *"Foto in arrivo"*), `HonourMemberCard`, `PartnerGrid` (griglia statica, loghi originali), `LightboxImage`.
- **`schwingen/`:** `ChapterNav`, `ChapterPager`, `TechniqueSequence`, `ScoreTable` (`tabular-nums`), `RegionGrid`.
- **`forms/` & `embeds/`:** `MembershipForm`, `EventRequestForm`, `FormFallbackAlert`, `ExternalEmbedConsent` (Google Maps + Google Drive), `ConsentResetControl` (Privacy).

---

## 4. Contenuti, Formulari SMTP (Fail-Fast), Documenti & Asset

### Contenuti in `src/content/`
- **Dati condivisi `{ it, de }`:** `club.ts`, `committee.ts`, `partners.ts`, `history.ts`, `documents.ts` (folder ID Google Drive `2016-2026` + `others`).
- **Testi tipizzati separati per lingua:** `ui/it.ts` & `ui/de.ts`, `privacy/it.ts` & `privacy/de.ts`, `schwingen/shared.ts` + `schwingen/it/*.ts` & `schwingen/de/*.ts`.

### Formulari, SMTP e Validazione Env all'avvio (`fail-fast`)
- **Env obbligatorie verificate al boot (`src/lib/env.ts` + `src/instrumentation.ts`):** il server **non parte** se manca o è invalida una delle variabili `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` (più opzionali `FORMS_FROM_EMAIL` e `FORMS_RECIPIENT_EMAIL` con default `info@lottasvizzera.ch`). Documentarle in `.env.example`.
- **Trasporto:** `nodemailer` su runtime Node isolato in `src/lib/mailer.ts`; notifica solo a `info@lottasvizzera.ch` con `Reply-To` utente e indicazione `IT`/`DE`.
- **Validazione & sicurezza:** `zod` condiviso client/server, errori su submit sotto ogni campo (`48px` / `16px`), honeypot + verifica `Origin`/`Host` + tempo minimo ≥ 3s + max payload `20 KB` (zero CAPTCHA); su errore SMTP runtime, i dati restano nel form e appare `FormFallbackAlert` con `mailto:` precompilato + **"Copia testo"**.

### Consenso Embed Google & Asset Multimediali
- **Cookie Consent (`src/lib/consent.ts`):** cookie nativo `cookie-consent` (`max-age` `100` giorni = `8640000`s); opt-in inline (`ExternalEmbedConsent`) per **Google Maps** e **Google Drive** (zero banner popup flottanti), revoca su Privacy.
- **Asset in `public/`:** cartelle `images/{brand,site,committee,partners,history,schwingen}/` + `documents/` (`iscrizione-membri.pdf`, `partner-atls.pdf`). Pre-ottimizzazione 1-shot con `sharp` (~58 MB → ~8-12 MB, max `1920px` hero/feature, max `1400px` gallerie, WebP q=82).
  - **Risorse conservate dal sito attuale:** 4 foto reali (`mat.jpeg` → `tappetone.webp`, `section-lotta.jpg` → `azione-arena.webp`, `section-atls.jpg` → `giovani-azione.webp`, `home.jpg` → `bandiera-atls.webp`); rimosso il render 3D con manichino.
  - **Selezione curata dallo shooting Digitalflow (`/Users/lorenzo/Downloads/Ass_Lotta_Svizzera_120926/Web Resolution` — 14 scatti scelti, credito *Digitalflow* nel footer):**
    - `1052548` → `site/palestra-proiezione.webp` (proiezione in volo — Home Allenamenti)
    - `1052386` → `site/stretta-di-mano.webp` (stretta di mano nella segatura — Home / Contatti)
    - `1041656` → `site/schwinghosen-rastrelliera.webp` (*Schwinghosen* su rastrelliera — Allenamenti materiale / Home)
    - `1052093` → `site/mani-segatura.webp` (mani con segatura — copertina *La lotta svizzera*)
    - `1041649` → `site/palestra.webp` (palestra `60 m²` luminosa — sostituisce foto smartphone bozza su Allenamenti e Storia tappa 8)
    - `1041390` → `site/allenamento-giovani.webp` (giovani in proiezione — apertura pagina Allenamenti)
    - `1041405` → `site/prima-prova.webp` (monitore Robin con giovani — sostituisce `prima-prova.webp` della bozza)
    - `1041553` → `site/rispetto-giovani.webp` (giovane che pulisce la segatura — Guida *Valori*)
    - `1052178` → `site/squadra.webp` (foto squadra ufficiale — sostituisce `squadra.webp` della bozza su Home e Associazione)
    - `1052661` → `site/amicizia.webp` (abbraccio post-incontro — pagina Iscrizione)
    - `1052123`, `1052078`, `1052082`, `1052087` → `committee/{loris,paolo,robin,ruth}.webp` (ritratti uniformi davanti alla bandiera ATLS — sostituiscono i ritagli misti della bozza; `boris.webp` e `edi-ritter.jpg` restano dalla bozza).
- **SEO:** `metadataBase: https://www.lottasvizzera.ch`, `generateMetadata` con `hreflang` IT/DE da `src/lib/routes.ts`, `og:image` `1200×630` da `hero.webp`, `sitemap.ts`, `robots.ts`, JSON-LD `SportsOrganization`, rimozione `<link href="/icon?<generated>">` rotti.

---

## 5. Roadmap Operativa a 5 Fasi (branch `refactor/atls-2026` da `develop`)

Ogni fase si chiude con `npx tsc --noEmit`, `npm run lint` e `npm run build` verdi.

| Fase | Obiettivo | Consegna verificabile |
|---|---|---|
| **Fase 1** | **Fondamenta, Design System & 17 primitivi shadcn** | Alias `@/* → ./src/*` (`types/`→`src/types/`, `util/`→`src/lib/`), rimozione `daisyui`/`i18next*`/`react-cookie-consent`/`cookies-next`/`autoprefixer`/script `export`, `shadcn init --base base --preset sera`, `globals.css` da [DESIGN.md](../DESIGN.md), `Newsreader` + `Schibsted Grotesk`, 17 primitivi `src/components/ui/*`, override ESLint, `src/lib/env.ts` + `src/instrumentation.ts` + `.env.example`, pagina dev `/design-system`. |
| **Fase 2** | **Routing i18n, Layout globale & Struttura contenuti** | `src/lib/routes.ts`, `src/proxy.ts` (rewrite IT/DE + redirect `308`), `SiteHeader`, `SiteFooter`, `SectionShell`, `SectionHeader`, `ExternalEmbedConsent`, moduli `src/content/*` completi IT/DE. |
| **Fase 3** | **Asset (`sharp`) & Pagine "Sport-first"** | Migrazione + pre-ottimizzazione immagini (incluse le 4 foto reali conservate), `PageHero`, `PhotoComposition`, `TimelineList`, `LightboxImage`, `src/components/schwingen/*`, **Home** (6 schermate), **La lotta svizzera** (copertina + 6 capitoli) e **Allenamenti** (`60 m²`, mappa+consenso, momento tipografico, guida parcheggio). |
| **Fase 4** | **Pagine associative, Formulari SMTP & Documenti** | `src/lib/mailer.ts` (`nodemailer`) + `zod` + anti-spam + fallback `mailto:`, **Eventi** (misure tappetone + form), **Iscrizione**, **Associazione** (Comitato compatto + Membri d'onore), **Storia**, **Partner**, **Documenti** (Drive `2016-2026` + Altri), **Contatti**, **Privacy** (con revoca consenso), restyling `error.tsx`/`not-found.tsx` e rimozione completa file legacy. |
| **Fase 5** | **SEO tecnica, Gate QA/a11y & Cutover** | `generateMetadata` + `hreflang` + `og:image` `1200×630` + `sitemap.ts` + `robots.ts` + JSON-LD, verifica completa su browser e Vercel Preview, merge `refactor/atls-2026` → `develop` → `main`. |

---

## 6. Gate di Verifica Bloccanti (Definition of Done)

1. **Codice & Build:** `npx tsc --noEmit`, `npm run lint`, `npm run build` verdi; zero occorrenze residue di `daisyui`, `i18next`, `react-cookie-consent`, `cookies-next`; boot fallisce esplicitamente se mancano le env SMTP.
2. **Qualità visiva & `design-taste-frontend`:** verifica in browser a **`1440px`, `1024px`, `768px`, `390px` e `320px`** — zero overflow orizzontale, Hero da solo sul primo schermo, contrasti WCAG verificati (`ink` ≥ 7:1, `brand` ≥ 7:1, `muted` ≥ 4.5:1), nessuna `<figcaption>` decorativa, nessun `scroll-reveal`, micro-hover/press/focus funzionanti, `prefers-reduced-motion: reduce` pulito, tap target mobile `≥ 44px`.
3. **Funzionale & Privacy IT/DE:** tutte le rotte IT e DE rispondono `200`, switch lingua 1:1 (inclusi capitoli e anni), tutti gli 8 redirect `308` da `/pages/*` verificati, zero richieste verso Google Maps/Drive prima del clic di consenso + revoca funzionante su Privacy.
4. **Formulari & Email reali:** test errori validazione + fallback `mailto:` in caso di errore SMTP, più **1 invio reale di prova** per Iscrizione e 1 per Richiesta Evento su Vercel Preview verso `info@lottasvizzera.ch` con variabili SMTP configurate.

### Prerequisiti operativi esterni (non bloccanti per lo sviluppo)
- Configurare su Vercel (Preview + Production) `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` prima del deploy di Preview/Produzione (il server richiede queste variabili all'avvio).
- Le 3 foto mancanti del Comitato (Caterina Lamoni Grogg, Diego Baratti, Georges Bertschmann) non bloccano il lancio: restano coperte dai monogrammi tipografici (`CL`, `DB`, `GB`) fino a consegna.
