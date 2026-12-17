# lottasvizzera.ch — ATLS / TKSV

Sito web ufficiale dell’**Associazione Ticinese di Lotta Svizzera (ATLS · Tessiner Kantonal-Schwingerverband, TKSV)**, bilingue italiano e tedesco (`it-CH` / `de-CH`).

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **UI & Stile:** Tailwind CSS v4 + shadcn/ui (Base UI), font self-hosted via `next/font/google` (`Newsreader` 400 + `Schibsted Grotesk` 400/500)
- **Formulari & Email:** TanStack Form + Zod (`/api/forms`) + Nodemailer SMTP con fallback client-side (`FormFallbackAlert`)
- **Test & Qualità:** Vitest, ESLint (`@antfu/eslint-config`), `tsc --noEmit`

## Comandi principali

```bash
npm run dev        # Avvia il server di sviluppo (http://localhost:3000)
npm run build      # Build di produzione e generazione pagine statiche
npm run start      # Avvia il server di produzione
npm run lint       # ESLint con autofix
npm run typecheck  # Controllo tipi TypeScript
npm run test       # Suite Vitest (routes, seo, forms-schema, content-integrity)
```

## Struttura del progetto

- `src/app/[lang]/` — Pagine bilingui con slug localizzati (`src/lib/routes/definitions.ts`): Home, Guida alla lotta svizzera (6 capitoli + `#glossario`), Allenamenti (`#prova`), Eventi, Associazione, Storia, Partner, Documenti (per anno + Documenti vari), Iscrizione, Contatti, Privacy.
- `src/app/api/forms/route.ts` — Endpoint server unico per i tre formulari:
  - `trial` — prenotazione prima prova gratuita (`/training#prova`)
  - `membership` — adesione membro passivo / sostenitore (`/membership`)
  - `event` — richiesta evento dimostrativo con tappetone (`/events`)
- `src/content/` — Contenuti tipizzati IT/DE (`pages/`, `shared/`, `data/`), allineati al **Regolamento Tecnico ufficiale ESV 2020** (`esv.ch`).
- `src/features/` — Moduli UI per dominio (`home`, `schwingen`, `training`, `events`, `association`, `partners`, `documents`, `contacts`, `forms`).
- `src/components/` — Layout (`SiteHeader`, `SiteFooter`, `SectionShell`), componenti condivisi (`InnerHero`, `PageBreadcrumb`, `PhotoFrame`, `LightboxImage`) e primitive shadcn/ui (`ui/`).

## Documentazione di riferimento

- [DESIGN.md](./DESIGN.md) — Sistema visivo canonico ATLS (palette, tipografia, griglia, motion, direzione fotografica e guida stampa/volantini).
- [GLOSSARY.md](./GLOSSARY.md) — Terminologia ufficiale ATLS/TKSV/ESV/EFSV e convenzioni linguistiche IT ↔ DE.
- `docs/adr/` — Architecture Decision Records (runtime Next.js, routing localizzato, tema editoriale, nLPD svizzera).
