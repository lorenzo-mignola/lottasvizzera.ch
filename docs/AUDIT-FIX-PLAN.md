# Audit Fix Plan — `lottasvizzera.ch` (ATLS / TKSV)

> Piano operativo consolidato a seguito dell'audit completo (browser live, design system, contenuti bilingui IT/DE e SEO) e delle decisioni fissate nella sessione Wayfinder del 2026-12-06.

---

## Destination

Portare `lottasvizzera.ch` a **zero difetti P0/P1** e completare tutti i raffinamenti P2 risolvibili in codice (layout responsive, tipografia svizzera IT/DE, formulari, accessibilità, SEO internazionale SSR, asset e coerenza con [DESIGN.md](../DESIGN.md) e [GLOSSARY.md](../GLOSSARY.md)), lasciando tracciati solo i 4 asset esterni da richiedere a terzi.

## Locked Decisions

- **Scope & `DESIGN.md` reconciliation (Q1):** Tutti i fix P0 + P1 + P2 risolvibili in codice. [DESIGN.md](../DESIGN.md) viene riallineato alle dimensioni intenzionali del codice (`.wrap` `1360px` / margini `20–48px`, header `64/80px`), rimuovendo `space-y-*` nei file toccati senza churn speculativo altrove.
- **Header `1024px` (Q2):** Mantenere la voce `Home` nella barra desktop e spostare il breakpoint della navigazione desktop da `lg:` (`1024px`) a `xl:` (`1280px`) (verificando anche il margine a `1280px` in IT e DE).
- **SSR `<html lang>` (Q3):** Root layout per locale in `src/app/[lang]/layout.tsx` + route group `src/app/(root)/layout.tsx` per `/` e `/design-system` + `experimental: { globalNotFound: true }` in `next.config.js` con `src/app/global-not-found.tsx` (e `not-found.tsx` / `error.tsx` localizzati sotto `[lang]/`). Rimozione di `LocaleHtmlLang`.
- **Redirect legacy `/pages/*` (Q4):** `308 Permanent Redirect` deterministico verso le rotte canoniche italiane `/it/*` (senza negoziazione `Accept-Language` / `Cookie`, allineato a `x-default: /it`).
- **Palestra & Contatti (Q5):**
  - Equipaggiamento unificato in IT/DE (tabella + FAQ): *pantaloni lunghi sportivi, maglietta robusta, scarpe da ginnastica pulite, borraccia e cambio* (*lange Sporthosen, robustes T-Shirt, saubere Turnschuhe, Trinkflasche und Wechselkleidung*).
  - Su `/contatti` / `/kontakt`: separare il ruolo dai link espliciti `mailto:` e `tel:`, e usare un `<h1>` dedicato (*"Scrivici o vieni a trovarci."* / *"Schreib uns oder komm vorbei."*) distinto dall'`<h2>` del footer.
- **Mappe Federazione (Q6):** Estrarre un unico SVG pulito `public/images/schwingen/mappa-svizzera.svg` (le geometrie di `mappa-it.svg` e `mappa-de.svg` sono identiche al byte), con `viewBox` esatto, senza cornice PowerPoint, senza watermark *"Unterstützt von Bing"* e senza legenda inline rotta; renderizzare la legenda a colori in HTML/CSS (`Schibsted Grotesk`) a piena larghezza `.wrap` (rimuovendo `max-w-4xl`).
- **Asset esterni mancanti — fallback temporanei in codice (Q7):**
  - Podolí: rimuovere il token blu elettrico `#3443cb` (`logoSurface: "blue"`) e usare il riquadro `bg-white` uniforme per tutti i partner preservando i colori originali del logo.
  - Edi Ritter: usare un monogramma tipografico pulito (`ER`, coerente con `DESIGN.md` §5) fino alla consegna di un ritratto dedicato, eliminando la foto duplicata con `bandiera-atls.webp`.
  - PDF in tedesco: aggiungere etichetta `(PDF, IT)` ai link su `/de/partner` e `/de/mitglied-werden`.
- **Ritmo superfici, griglie e tipografia svizzera (Q8):**
  - Evitare la collisione `sand` → footer `sand` su `/allenamenti` (`/training`) e `/eventi` (`/anlaesse`).
  - Integrare `Documenti vari` come 12ª tessera in griglia su `/documenti` (zero buco orfano).
  - Normalizzare apostrofi tipografici `’` in italiano, decimali con punto in `de-CH` (`7.0 m`, `83.5 kg`, `0.25 Punkte`) e rimuovere i trattini ASCII ` - ` e l'abuso di em-dash `—` in tedesco (usando virgole, due punti o en-dash spaziato ` – `).

---

## Execution Phases

### Phase 1 — Routing, SSR `<html lang>` & Technical SEO
**Goal:** HTML SSR semanticamente corretto per IT e DE, redirect coerenti, metadata e structured data completi.

1. **Multiple Root Layouts (Next.js 16.5):**
   - Estrarre font (`Newsreader`, `Schibsted_Grotesk`), `baseMetadata` e `baseViewport` in `src/lib/root-config.ts`.
   - Rimuovere `src/app/layout.tsx` e creare:
     - `src/app/(root)/layout.tsx` (wrappa `src/app/(root)/page.tsx` e `src/app/(root)/design-system/page.tsx`).
     - Aggiornare `src/app/[lang]/layout.tsx` per emettere direttamente `<html lang={lang === "de" ? "de-CH" : "it-CH"} className={...}><body>...</body></html>`, rimuovendo `LocaleHtmlLang`, il wrapper `<div lang={...}>` e il non-standard `<meta name="content-language">` (già coperto dall'header HTTP `Content-Language` di `proxy.ts`).
   - Eliminare `src/components/layout/locale-html-lang.tsx`.
   - Abilitare `experimental: { globalNotFound: true }` in [next.config.js](file:///Users/lorenzo/code/lottasvizzera.ch/next.config.js) e sostituire `src/app/not-found.tsx` con `src/app/global-not-found.tsx` (bilingue IT/DE, allineato a `.wrap`, zero `space-y-*`).
   - Aggiornare `src/app/error.tsx` (testo bilingue completo + link IT/DE, zero `space-y-*`) e aggiungere `src/app/[lang]/not-found.tsx` (che usa `dict.notFound`) così le chiavi dizionario non restino morte.
2. **Legacy Redirects & `noindex` Hreflang:**
   - In [src/proxy.ts](file:///Users/lorenzo/code/lottasvizzera.ch/src/proxy.ts#L71-L125): in `redirectLegacyPages()`, usare sempre `defaultLocale` (`"it"`) per i redirect `308`, rimuovendo `Vary: Accept-Language, Cookie` dalla risposta `308`.
   - In [src/lib/seo.ts](file:///Users/lorenzo/code/lottasvizzera.ch/src/lib/seo.ts#L23-L100):
     - Quando `noIndex: true`, omettere `alternates.languages` (mantenendo `canonical` + `robots: { index: false, follow: true }`).
     - Aggiungere `geo` (`GeoCoordinates` per CMFG Arena, Via Ciossa 5, 6806 Sigirino: `46.0774`, `8.9143`) a `SportsActivityLocation`.
     - Fornire `width` e `height` espliciti alle `ogImage` personalizzate delle pagine interne (o usare `og-share.jpg` 1200×630 dove serve massima compatibilità WhatsApp/LinkedIn).
3. **Mobile Language Switcher & Privacy Meta:**
   - In [src/components/layout/mobile-nav-sheet.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/layout/mobile-nav-sheet.tsx#L203): aggiungere `hrefLang={target === "it" ? "it-CH" : "de-CH"}` ai link lingua.
   - Allungare leggermente `privacyTitle` / `privacyDescription` in `it.ts` e `de.ts` (es. `Informativa sulla privacy e cookie · ATLS` / `Datenschutzerklärung und Cookies · TKSV`).

**Verify Phase 1:** `curl -s http://localhost:3000/de | head -c 300` mostra `<html lang="de-CH">`; `curl -sI -H "Accept-Language: de-CH" http://localhost:3000/pages/history` restituisce `308` -> `/it/storia` senza `Vary: Accept-Language`; `npm run build` completa con prerender statico di tutte le rotte `/it/*` e `/de/*`.

---

### Phase 2 — Header Responsive, Focus A11y, Surface Rhythm & Forms
**Goal:** Eliminare tutti i bug visivi, di tastiera e funzionali emersi nel browser.

1. **Header `1024px` (`xl:` breakpoint mantenendo `Home`):**
   - In [src/components/layout/site-header.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/layout/site-header.tsx), [src/components/layout/desktop-nav-links.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/layout/desktop-nav-links.tsx) e [src/components/layout/mobile-nav-sheet.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/layout/mobile-nav-sheet.tsx): spostare il passaggio mobile↔desktop da `lg:` (`1024px`) a `xl:` (`1280px`) mantenendo tutte e 7 le voci inclusa `Home`. Verificare `headerOverflow === false` a `1280px` e `1440px` in IT e DE.
   - Nel `MobileNavSheet`, usare uno stile non-primario (es. `border-primary text-primary bg-secondary` o `variant="secondary"` con bordo `border-primary`) per la lingua attiva così resta una sola CTA piena rossa (`Vieni a provare`) per schermata.
2. **Focus Ring su Card dentro `[data-surface="brand"]`:**
   - In [src/app/globals.css](file:///Users/lorenzo/code/lottasvizzera.ch/src/app/globals.css#L216-L218): aggiungere il reset `[data-surface="brand"] [data-slot="card"] :is(a[href], button, [role="button"]):focus-visible { outline-color: var(--ring); }`.
3. **Typography `tabular-nums` & `.m-link`:**
   - Rimuovere `tabular-nums` dai paragrafi/liste di testo in [page-hero.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/editorial/page-hero.tsx#L69), [page.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/app/[lang]/page.tsx#L161), [training/page.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/app/[lang]/training/page.tsx#L120) ed [events/page.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/app/[lang]/events/page.tsx#L123) (applicarlo solo ai valori puramente numerici: `ScoreTable`, anni, statistiche, telefoni, input numerici).
   - In [page-hero.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/editorial/page-hero.tsx#L73-L78): sostituire `.m-link` (che su 2 righe disegna un filetto a tutta larghezza box) con `underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary` inline.
4. **Forms (`MembershipForm`, `EventRequestForm`, `forms-schema.ts`):**
   - In [src/lib/forms-schema.ts](file:///Users/lorenzo/code/lottasvizzera.ch/src/lib/forms-schema.ts#L31-L60): rimuovere `.min(20)` prima di `superRefine` (o spostare tutta la validazione minimo/intero/massimo in `superRefine` con codici espliciti `invalidQuotaPassive`, `invalidQuotaSupporter`, `invalidQuotaFormat` mappati in `copy.errors`).
   - In [membership-form.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/forms/membership-form.tsx#L397-L405) ed [event-request-form.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/forms/event-request-form.tsx#L384-L392):
     - Rimuovere `{" "}` tra `copy.consentPrefix` e `<Link>` (risolve `l' informativa` in IT e doppio spazio in DE).
     - Aggiungere `target="_blank" rel="noopener noreferrer"` al link privacy per non perdere i dati compilati.
     - Renderizzare `copy.validationSummary` in un `<Alert role="alert">` quando `Object.keys(errors).length > 0`.
5. **Surface Alternation & Layout Symmetry:**
   - [training/page.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/app/[lang]/training/page.tsx): riordinare le superfici così l'ultima sezione (FAQ) sia `surface="paper"` prima del footer `sand` (es. Hero `paper` → Info pratiche `sand` → Via Ciossa / Mappa `paper` → Accesso `sand` → FAQ `paper`; oppure Hero `sand` → Info `paper` → Via Ciossa `sand` → Accesso `paper` → FAQ `paper` — opzione più pulita: Hero `sand` → Info `paper` → Via Ciossa `sand` → Accesso `paper`, con FAQ in `paper` separata da filetto oppure integrando Accesso+Mappa così la sequenza è strettamente alternata `paper → sand → paper → sand → paper`!). Specificamente: Hero (`surface="sand"`) → Info pratiche (`paper`) → Via Ciossa & Mappa (`sand`) → Accesso (`paper`) → FAQ (`paper` con bordo superiore) **oppure** Hero (`paper`) → Info pratiche (`sand`) → Via Ciossa & Mappa (`paper`) → Accesso (`sand`) → FAQ (`paper`) — **scegliamo `paper → sand → paper → sand → paper`** (alternanza perfetta su tutte e 5 le fasce e `paper` pulito sopra il footer `sand`!).
   - [events/page.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/app/[lang]/events/page.tsx): Hero (`surface="sand"`) → Offerta & Tappetone (`paper`) → Form richiesta (`paper`? No: Hero `paper` → Offerta `sand` → Form richiesta `paper` -> alternanza perfetta `paper → sand → paper` sopra footer `sand`!).
   - [documents/page.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/app/[lang]/documents/page.tsx): integrare `Documenti vari` come 12ª tessera nella stessa griglia (`sm:grid-cols-2 lg:grid-cols-3` = 4 righe complete da 3 tessere, zero buco orfano; sfondo `bg-secondary` per distinguerla semanticamente).
   - [site-footer.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/layout/site-footer.tsx):
     - Fissare l'icona `ArrowUpRight` inline alla fine del testo (`inline` + `ArrowUpRight` con `inline size-3.5 ml-1 align-text-bottom`) così non fluttua a destra quando il nome federazione va a capo.
     - Spostare il `<details>` dei crediti in modo che la riga inferiore resti `items-start` e il testo espanso si apra pulito a piena larghezza senza spostare `Privacy`.
     - Sostituire i toni semi-trasparenti `bg-secondary/70`, `/60`, `/50` con `bg-secondary` pieno in `chapter-nav.tsx`, `score-table.tsx` e `schwingen/[chapter]/page.tsx`.
   - [training/page.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/app/[lang]/training/page.tsx#L188-L193): promuovere `"Via Ciossa, Sigirino"` a `<h2>` (`type-display-moment`) e `"CMFG Arena"` a `<h3>` (`type-h3`) per coerenza gerarchica visiva/semantica, e rendere cliccabili email e telefono nella FAQ 4.
   - [committee-member-card.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/editorial/committee-member-card.tsx): usare `next/image` al posto di `<AvatarImage>`, aggiungere `title={member.email}` sul link troncato, e in `HonourMemberCard` supportare `photo?: string` con fallback monogramma `ER` per Edi Ritter.
   - [partners.ts](file:///Users/lorenzo/code/lottasvizzera.ch/src/content/partners.ts) & [partner-grid.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/editorial/partner-grid.tsx): rimuovere `blue: "bg-[#3443cb]"` e usare `logoSurface: "white"` su Podolí.
   - [contacts/page.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/app/[lang]/contacts/page.tsx): separare il ruolo dal link e mostrare `mailto:` + `tel:` espliciti e cliccabili per ogni referente.
   - [page.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/app/[lang]/page.tsx#L152): rimuovere `mb-3` spurio sulla `<dl>` dentro `gap-7`.

**Verify Phase 2:** Screenshot a `1440px`, `1280px`, `1024px`, `768px`, `390px`, `320px`; submit di `quota = 10` su `/it/iscrizione` mostra `"Il contributo minimo per membro passivo è 20 CHF."` + `validationSummary`; nessun `sand`-su-`sand` prima del footer; focus ring visibile su Boris Baroni a `/it/partner`.

---

### Phase 3 — Federation SVG Map & Image/Asset Optimization
**Goal:** Mappa Svizzera impeccabile in IT e DE, zero warning LCP in console, asset snelliti.

1. **Mappa Svizzera unificata (`mappa-svizzera.svg`):**
   - Generare `public/images/schwingen/mappa-svizzera.svg` estraendo i soli `<path>` geografici delle 5 regioni da `mappa-it.svg`, calcolando il bounding box esatto e impostando `viewBox` stretto (zero cornice grigia PowerPoint, zero testo/legenda inline, zero *"Unterstützt von Bing"*).
   - Eliminare i vecchi `public/images/schwingen/mappa-it.svg` e `mappa-de.svg`.
   - Aggiornare [src/components/schwingen/region-grid.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/schwingen/region-grid.tsx) per:
     - Mostrare la mappa + legenda HTML/CSS a colori (`BKSV`, `ISV`, `NOSV`, `NWSV`, `SWSV` con i 5 swatch esatti `#D39A32`, `#A94B58`, `#3F8C82`, `#4D79B3`, `#8666A8` letti dai path SVG) in un layout bilanciato a **piena larghezza `.wrap`** (`lg:grid-cols-12`: 8 col mappa lightbox + 4 col legenda pulita in `Schibsted Grotesk`).
     - Eliminare `max-w-4xl` e passare `priority` all'immagine mappa.
2. **LCP `priority` & Ottimizzazione Asset:**
   - Aggiungere `priority` alle immagini above-the-fold che generavano warning Next.js LCP: prima card di [schwingen/page.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/app/[lang]/schwingen/page.tsx) (primi 3 `idx < 3`), prima coppia in `RulesChapter` ([schwingen/[chapter]/page.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/app/[lang]/schwingen/[chapter]/page.tsx)), logo `Cetra` in [partner-grid.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/editorial/partner-grid.tsx).
   - Rimuovere `unoptimized` su `logo.png` in [site-header.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/layout/site-header.tsx) e [mobile-nav-sheet.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/layout/mobile-nav-sheet.tsx) (o ricomprimere `logo.png` a ~15 KB); ridimensionare/ottimizzare `p04-logo-swsv.png` (`412 KB` -> `< 25 KB`) e `p06-gara.webp` (`853 KB` -> `< 220 KB`) con `sharp` (già installato in `package.json`).
   - Eliminare il file inutilizzato `public/images/site/rispetto.webp`.

**Verify Phase 3:** Zero console warning LCP sulle 30 rotte; mappa IT e DE leggibile e allineata a `.wrap` su 1440px e 390px; peso di `p04-logo-swsv.png` e `p06-gara.webp` ridotto di >70%.

---

### Phase 4 — Content, Bilingual Parity, Typography & Documentation Sync
**Goal:** Zero errori editoriali, terminologia 100% aderente a [GLOSSARY.md](../GLOSSARY.md), tipografia svizzera impeccabile in IT e DE.

1. **Bug e coerenza contenuti:**
   - [schwingen/[chapter]/page.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/app/[lang]/schwingen/[chapter]/page.tsx#L602): sostituire `"Instagram ATLS"` con `Instagram ${clubInfo.acronym[locale]}`.
   - [it.ts](file:///Users/lorenzo/code/lottasvizzera.ch/src/content/ui/it.ts) & [de.ts](file:///Users/lorenzo/code/lottasvizzera.ch/src/content/ui/de.ts):
     - Unificare equipaggiamento palestra tra `training.detailsRows` e `training.faqs[1]` (pantaloni lunghi sportivi, maglietta robusta, scarpe da ginnastica pulite, borraccia e cambio).
     - Aggiornare `contacts.title` a `"Scrivici o vieni a trovarci."` / `"Schreib uns oder komm vorbei."` e ristrutturare `contacts.referents` con `role`, `email`, `phone` distinti.
     - Accorciare `schwingen.ticinoLink` in un CTA verb+object (`"Leggi la storia in Ticino"` / `"Geschichte im Tessin lesen"`).
     - Rinominare `partners.supportersHeading` in `"Aziende sostenitrici"` (IT) / `"Unterstützende Unternehmen"` (DE) per coerenza con `GLOSSARY.md`.
     - Aggiungere `(PDF, IT)` ai testi `partners.dossierCta` e `membership.pdfLinkLabel` in `de.ts`.
     - Rimuovere le chiavi dizionario non usate (`openArchive`, `mapsCta`, `siteTitle`) da `types.ts`, `it.ts`, `de.ts`.
   - [committee.ts](file:///Users/lorenzo/code/lottasvizzera.ch/src/content/committee.ts): `"capo tecnico"` → `"responsabile tecnico"`; rimuovere `photo` su `edi` (mostra monogramma `ER` finché non c'è un ritratto reale).
   - [membership/page.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/app/[lang]/membership/page.tsx#L82): `"TKSV-Schwingkeller"` → `"TKSV-Schwinghalle"`.
   - [chapter-pager.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/schwingen/chapter-pager.tsx#L59): `"Einführung ins Schwingen"` → `"Leitfaden Schwingen"`.
   - [history.ts](file:///Users/lorenzo/code/lottasvizzera.ch/src/content/history.ts#L89): `"ATLS organizza"` → `"l’ATLS organizza"`.
   - [techniques.ts](file:///Users/lorenzo/code/lottasvizzera.ch/src/content/schwingen/techniques.ts#L5-L15): eliminare la tripla ripetizione di `"48 mosse, 124 esecuzioni"` riscrivendo il primo paragrafo di `overviewParagraphs`.
   - [lightbox-image.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/components/editorial/lightbox-image.tsx#L32): default `closeLabel = "Chiudi"` (o renderlo prop obbligatoria).
2. **Normalizzazione tipografica svizzera IT/DE:**
   - Unificare gli apostrofi italiani su `’` tipografico in `src/content/**` (eliminando il mix `'`/`’`).
   - Sostituire tutti i trattini ASCII ` - ` in tedesco (`de.ts` inclusa la Home H1 `"Schwingen – auch im Tessin."`, `history.ts`) e ridurre l'uso eccessivo di em-dash `—` nei testi `schwingen/*.ts` preferendo virgole, due punti o en-dash spaziato ` – `.
   - Unificare i decimali svizzeri in `de-CH` con il punto (`7.0 m`, `5.0 m`, `2.8 m`, `83.5 kg`, `0.25 Punkte`) e mantenere `0,25 punti` / `7,0 m` coerente in IT (lasciando `10.00`–`8.50` / `59.25` come notazione ufficiale punteggi ESV).
3. **Sync Documentazione:**
   - Aggiornare [DESIGN.md](../DESIGN.md): correggere `Tessiner Kantonaler Schwingerverband` → `Tessiner Kantonal-Schwingerverband`, riallineare `.wrap` (`1360px` / `20–48px`) e altezza header (`64px` mobile / `80px` desktop) alla realtà intenzionale del codice.
   - Rimuovere il commento obsoleto `"Google Maps opt-in"` in [training/page.tsx](file:///Users/lorenzo/code/lottasvizzera.ch/src/app/[lang]/training/page.tsx#L180).

**Verify Phase 4:** Grep statico zero ` - ` in DE, zero `l' ` con spazio, zero termini `_Avoid_` di `GLOSSARY.md`, zero `"Instagram ATLS"` su `/de/*`.

---

### Phase 5 — Full QA & Production Build Gate
1. `npm run typecheck` (`tsc --noEmit`) → 0 errori.
2. `npm run lint` (`eslint`) → 0 errori.
3. `npm run build` (`next build`) → build di produzione pulito con tutte le rotte `/it/*` e `/de/*` prerenderizzate.
4. Verifica live su `next start` con Chrome headless CDP su 30 rotte + viewports `1440`, `1280`, `1024`, `768`, `390`, `320`:
   - `ssrHtmlLang === clientLang` su 100% delle rotte IT e DE.
   - `headerOverflow === false` e `overflowX === 0` a tutte le larghezze.
   - Zero console error/warning LCP e zero richieste fallite.
   - Ispezione visiva degli screenshot chiave (Home `1440`/`1280`/`1024`, Federazione IT/DE, Allenamenti, Partner, Documenti, Iscrizione, Contatti).

---

## Out of Scope (Follow-up Asset Esterni)

Questi 4 elementi richiedono file originali esterni non presenti nel repository e restano fuori da questo intervento (coperti nel frattempo dai fallback puliti della Phase 2/4):

1. **Logo Podolí ad alta risoluzione (o SVG / versione su fondo chiaro)** per sostituire il PNG `144×88 px` con sfondo blu integrato.
2. **Ritratto fotografico dedicato di Edi Ritter** (Membro d'onore) per sostituire il monogramma `ER` su `/associazione`.
3. **Versione tedesca di `come-arrivare.webp`** (piantina accesso CMFG Arena con etichette in DE per `/de/training`).
4. **Versioni tedesche dei 2 PDF operativi** (`partner-atls.pdf` e `iscrizione-membri.pdf`), attualmente solo in italiano e marcati `(PDF, IT)` sulle pagine DE.
