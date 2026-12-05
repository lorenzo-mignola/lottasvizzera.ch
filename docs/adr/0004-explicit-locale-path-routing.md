# Explicit /[lang]/ locale path routing instead of cookie-only i18n

Il sito refactorizzato adotterà rotte App Router con prefisso locale esplicito (`/[lang]/...`, ossia `/it/...` e `/de/...`) al posto del meccanismo attuale basato solo su cookie/`Accept-Language` senza prefisso nell'URL (con `?lang=` solo sui documenti). In questo modo ogni pagina in italiano e tedesco ha un URL canonico condivisibile, indicizzabile con `hreflang` e compatibile con il caching statico/ISR di Next.js.

## Considered Options

- **Mantenere URL senza prefisso basati su cookie (`src/proxy.ts` attuale)**: scartato perché impedisce di condividere un link garantendo la lingua tedesca o italiana, rende ambigua l'indicizzazione sui motori di ricerca e complica il caching per lingua.
- **Prefisso esplicito `/[lang]/...` con redirect su `/` e dai vecchi `/pages/*` (scelto)**: standard consolidato in Next.js App Router per siti bilingue svizzeri; ogni pagina può dichiarare `alternates.languages` (`it-CH`, `de-CH`).

## Consequences

- `src/proxy.ts` (middleware) dovrà reindirizzare `/` verso `/it` o `/de` in base a cookie/preferenza browser e mappare le vecchie rotte `/pages/*` (incluso `?lang=`) verso le nuove rotte `/[lang]/...` con redirect permanenti per non perdere indicizzazione o segnalibri esistenti.
