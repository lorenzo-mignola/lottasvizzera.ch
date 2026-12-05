# Next.js server runtime instead of static HTML + PHP export

Il nuovo sito rimane un'applicazione Next.js App Router eseguita su runtime server (es. Vercel / Node), invece di esportare HTML statico con endpoint PHP su Hostpoint come predisposto nella bozza `Sito_ATLS_2026`. Questa scelta elimina lo stack misto JS/PHP e abilita nativamente Server Actions / Route Handlers per i formulari, `next/image` per gli oltre 80 asset fotografici e middleware i18n.

## Considered Options

- **Export statico HTML + `forms.php` su Hostpoint** (approccio della bozza `Sito_ATLS_2026`): scartato perché costringerebbe a mantenere codice PHP separato per i form, disabiliterebbe l'ottimizzazione server di `next/image` e complicherebbe il routing bilingue e i redirect dai vecchi URL.
- **Next.js App Router su runtime server (scelto)**: mantiene continuità con il repository esistente (`lottasvizzera.ch`), permette validazione e invio email server-side in TypeScript e sfrutta appieno l'infrastruttura Next.js 16.

## Consequences

- I formulari (`Iscrizione` e `Richiesta Evento`) non dipenderanno da `hosting/api/forms.php`, ma da endpoint/actions Next.js con un provider email configurabile via variabili d'ambiente e fallback `mailto:`.
- Lo script legacy `export` in `package.json` andrà rimosso durante il refactor per evitare ambiguità sul target di deploy.
