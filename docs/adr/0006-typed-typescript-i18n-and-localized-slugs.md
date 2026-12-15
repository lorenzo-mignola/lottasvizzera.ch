# Zero-dependency typed TypeScript dictionaries and localized URL slugs (replacing react-i18next)

Rimuoviamo `i18next`, `react-i18next`, `i18next-browser-languagedetector`, `i18next-resources-to-backend` e `locales/*.json` a favore di moduli **TypeScript tipizzati** in `src/content/` caricati nei Server Components tramite il parametro `lang` di `/[lang]/...`, abbinati a **slug localizzati IT/DE** mappati da un'unica tabella tipizzata (`src/lib/routes.ts`) con rewrite in `src/proxy.ts` verso rotte interne canoniche.

## Considered Options

- **Mantenere `react-i18next`**: scartato perché l'implementazione attuale chiama `cookies()` su ogni pagina (bloccando il rendering statico), muta un singleton server `i18next` tra richieste concorrenti e spedisce 4 dipendenze i18n al browser per sole due lingue.
- **Migrare a `next-intl`**: scartato perché per due lingue fisse (`it`, `de`) su pagine prevalentemente statiche introduce plugin e boilerplate non necessari rispetto a semplici moduli TS.
- **Dizionari e contenuti TypeScript tipizzati + `src/lib/routes.ts` (scelto)**: 0 KB di runtime i18n sul client, parità IT/DE garantita a compile time da `tsc`, compatibilità piena con `generateStaticParams`, dati condivisi (Comitato, Partner, Storia, Club) modificabili in un solo file e URL localizzati puliti senza duplicare cartelle in `src/app/`.

## Consequences

- `src/app/[lang]/` contiene una sola gerarchia di pagine con nomi canonici interni; `src/proxy.ts` riscrive gli URL pubblici localizzati (es. `/it/allenamenti` e `/de/training`) sulle rotte interne e reindirizza con `308` tutti i vecchi URL `/pages/*`.
- Tutti i link interni e i tag `alternates.languages` (`hreflang`) devono passare dall'helper tipizzato in `src/lib/routes.ts` (mai path hardcoded sparsi nei componenti).
- Le dipendenze `i18next*`, `react-i18next`, `i18n.json` e la cartella `locales/` verranno rimosse durante l'implementazione.

## Amendment (2026-12-15 — Architecture Refactor)

- Per migliorare leggibilità e manutenibilità, `src/content/pages/*` e `src/content/shared/*` separano i testi italiani e tedeschi in file affiancati (`it.ts` / `de.ts`, e `it/` / `de/` per `schwingen/`) vincolati allo stesso `schema.ts` / `types.ts` e con asset condivisi (`media.ts` / `schema.ts`), esposti tramite lookup statico `get.ts` (`byLocale[locale]`, zero ricorsione runtime `localize()`).
- `src/content/data/*` resta sorgente unica di entità condivise con `LocalizedText`.
- Vietati gli import cross-page tra contenuti: i testi condivisi tra più pagine vivono in `src/content/shared/common/`.
