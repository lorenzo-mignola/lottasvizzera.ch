---
id: "04"
title: "Organizzazione dei contenuti IT/DE nel repository e strategia i18n"
labels:
  - wayfinder:grilling
status: closed
assignee: lorenzo
parent: map
blocked_by: []
---

## Question

Qual è il modo più comodo, semplice e pulito per mantenere tutti i contenuti bilingue (**IT** e **DE**) direttamente in questo repository, considerando sia i testi UI brevi, sia i dati strutturati che cambiano periodicamente (statistiche, Comitato, Membri d'onore, Partner, tappe storiche), sia i testi editoriali lunghi (i 6 capitoli della **Guida alla lotta svizzera** e la pagina Privacy)?

Decisioni da chiudere in questa sessione:

1. **Libreria / approccio i18n:** restare su `react-i18next` / `i18next` (già installato) semplificandolo per Server Components con `/[lang]/...`, passare a `next-intl`, oppure usare dizionari TypeScript nativi senza librerie i18n runtime (visto che le lingue sono solo due, IT e DE, e Next.js App Router carica i dizionari server-side)?
2. **Separazione dati vs traduzioni:** dove vivono i dati strutturati condivisi fra lingue (es. email, telefoni, foto, link esterni, anno, conteggi lottatori/membri in `src/content/club.ts`, `committee.ts`, `partners.ts`, `history.ts`, `culture.ts`) rispetto alle stringhe localizzate IT/DE, così da aggiornare un membro del comitato o uno sponsor in un solo punto senza toccare 4 file?
3. **Formato dei contenuti lunghi:** oggetti TypeScript tipizzati per i 6 capitoli Cultura e Privacy vs file Markdown/MDX locali.
4. **Convenzione URL per lingua:** slug unificati (es. `/it/training`, `/de/training` o `/it/allenamenti`, `/de/training`?) e meccanismo di switch lingua che porta sempre alla stessa pagina nella lingua opposta preservando il contesto.
5. **Aggiornamento `src/proxy.ts`:** logica di rilevamento lingua (cookie → `Accept-Language` → fallback `it`), persistenza scelta utente nel selettore lingua e compatibilità con il caching Next.js.

## Resolution

Strategia i18n e architettura contenuti nel repository definite e registrate in [ADR 0006](../adr/0006-typed-typescript-i18n-and-localized-slugs.md).

### 1. Motore i18n: moduli TypeScript nativi (zero librerie runtime)
- Rimozione completa di `i18next`, `react-i18next`, `i18next-browser-languagedetector`, `i18next-resources-to-backend`, `i18n.json` e della vecchia cartella `locales/`.
- Le pagine Server Component ricevono `lang: "it" | "de"` da `params` (abilitando `generateStaticParams` per entrambe le lingue) e passano ai rari Client Components solo le stringhe già risolte nella lingua corrente.
- Parità tra italiano e tedesco garantita a compile time tramite interfacce TypeScript (`satisfies SiteDictionary`).

### 2. Organizzazione dei contenuti in `src/content/`
- **Dati strutturati condivisi (un solo file, testi `{ it, de }` affiancati):**
  - `src/content/club.ts` — orari allenamento, sede CMFG Arena, email, quote (`20`/`50` CHF), numeri squadra/soci, link ESV/ISV/Gioventù+Sport/Instagram.
  - `src/content/committee.ts` — 7 membri del Comitato + 2 Membri d'onore (foto/iniziali, email, telefono una sola volta + `role`/`bio` `{ it, de }`).
  - `src/content/partners.ts` — Sponsor principali + Aziende sostenitrici (logo/URL una sola volta + `description` `{ it, de }`).
  - `src/content/history.ts` — 8 tappe storiche ATLS (foto/anno + testi `{ it, de }`, crediti archivio).
  - `src/content/documents.ts` — mappa Google Drive `2016–2026` + `others` (migrata da `drive-pages.ts`).
- **Testi lunghi e UI separati per lingua (TS tipizzato, niente MDX):**
  - `src/content/ui/it.ts` e `src/content/ui/de.ts` (nav, footer, form, validazioni, cookie consent, metadata).
  - `src/content/schwingen/shared.ts` (asset, loghi regioni, punteggi, ordine capitoli) + `src/content/schwingen/it/*.ts` e `src/content/schwingen/de/*.ts` (6 capitoli della **Guida alla lotta svizzera**).
  - `src/content/privacy/it.ts` e `src/content/privacy/de.ts`.

### 3. Mappa canonica degli URL localizzati IT / DE (`src/lib/routes.ts`)
Le pagine App Router usano rotte interne canoniche sotto `src/app/[lang]/`, mentre `src/proxy.ts` esegue `NextResponse.rewrite` dagli slug localizzati pubblici:

| Pagina (rotta interna App Router) | URL pubblico IT | URL pubblico DE |
|---|---|---|
| Home (`/[lang]`) | `/it` | `/de` |
| Guida alla lotta svizzera (`/[lang]/schwingen`) | `/it/lotta-svizzera` | `/de/schwingen` |
| Capitoli (`/[lang]/schwingen/[chapter]`) | `/it/lotta-svizzera/{origini,regole,prese,federazione,feste,valori}` | `/de/schwingen/{ursprung,regeln,griffe,verband,feste,werte}` |
| Allenamenti (`/[lang]/training`) | `/it/allenamenti` | `/de/training` |
| Eventi (`/[lang]/events`) | `/it/eventi` | `/de/anlaesse` |
| Associazione (`/[lang]/association`) | `/it/associazione` | `/de/verein` |
| Storia (`/[lang]/history`) | `/it/storia` | `/de/geschichte` |
| Partner (`/[lang]/partners`) | `/it/partner` | `/de/partner` |
| Documenti (`/[lang]/documents`) | `/it/documenti` (`/[year]`, `/altri`) | `/de/dokumente` (`/[year]`, `/weitere`) |
| Iscrizione (`/[lang]/membership`) | `/it/iscrizione` | `/de/mitglied-werden` |
| Contatti (`/[lang]/contacts`) | `/it/contatti` | `/de/kontakt` |
| Privacy (`/[lang]/privacy`) | `/it/privacy` | `/de/datenschutz` |

### 4. Comportamento di `src/proxy.ts` e Selettore Lingua
- **Root `/`:** rileva la lingua in ordine `cookie lottasvizzera_lang` → header `Accept-Language` → fallback `it`, poi reindirizza a `/it` o `/de`.
- **Switch lingua (`IT / DE`):** usa `src/lib/routes.ts` per navigare 1:1 alla pagina equivalente nella lingua opposta (inclusi singoli capitoli e anni di Documenti) e aggiorna il cookie `lottasvizzera_lang`.
- **Redirect legacy (`308`):** tutte le vecchie rotte `/pages/*` (rispettando eventuale `?lang=it|de`) vengono reindirizzate permanentemente agli URL localizzati della tabella sopra.
