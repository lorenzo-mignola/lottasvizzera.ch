---
id: "10"
title: "Piano operativo a fasi, roadmap di migrazione e criteri di verifica QA/a11y"
labels:
  - wayfinder:grilling
status: closed
assignee: lorenzo
parent: map
blocked_by:
  - 09-assets-media-and-seo-migration.md
---

## Question

Consolidare tutte le decisioni chiuse sulla mappa in un **piano operativo a fasi** pronto per l'esecuzione (`docs/REFACTOR-PLAN.md`), definendo l'ordine esatto delle milestone/PR e i criteri vincolanti di verifica prima del rilascio su `lottasvizzera.ch`.

Decisioni da chiudere in questa sessione:

1. **Strategia di branching e sequenza delle fasi/PR:** lavorare su un branch dedicato (es. `refactor/atls-2026`) con fasi incrementali verificabili (`tsc` + `eslint` + `next build` verdi a ogni fase):
   - Fase 1: Normalizzazione alias `tsconfig.json`, rimozione DaisyUI/i18next/dipendenze legacy, setup shadcn Base UI (`sera`), token [DESIGN.md](../../DESIGN.md) in `globals.css`, font `Newsreader` + `Schibsted Grotesk` e 17 primitivi `src/components/ui/*` + showcase dev `/design-system`.
   - Fase 2: Routing `/[lang]/...`, `src/lib/routes.ts`, `src/proxy.ts` (rewrite localizzati IT/DE + redirect `308` da `/pages/*`), `SiteHeader`, `SiteFooter`, `SectionShell`, `ExternalEmbedConsent` e struttura `src/content/`.
   - Fase 3: Migrazione asset multimediali + costruzione pagine prioritarie sport-first (**Home**, **La lotta svizzera** copertina + 6 capitoli, **Allenamenti**).
   - Fase 4: Costruzione pagine associative e operative (**Eventi** + form, **Iscrizione** + form + `src/lib/mailer.ts` SMTP, **Associazione**, **Storia**, **Partner**, **Documenti** Google Drive, **Contatti**, **Privacy**).
   - Fase 5: SEO tecnica (`generateMetadata`, `hreflang`, `sitemap.ts`, `robots.ts`, JSON-LD), verifica QA/accessibilità/responsive/motion e cutover finale.
2. **Gate di qualità e verifica (`design-taste-frontend` + Next.js):** quali verifiche sono bloccanti prima del merge su `main` (`next build`, `eslint`, test reale invio SMTP su Vercel Preview, check responsive `1440 / 1024 / 768 / 390 / 320`, contrasto WCAG, tastiera/focus, `prefers-reduced-motion`, verifica di tutti i redirect `308` e parità link IT/DE)?
3. **Checklist operativa pre-lancio:** gestione dei punti esterni al codice (credenziali SMTP su Vercel, verifica DNS/SPF, eventuale consegna delle 3 foto Comitato mancanti, controllo finale testi DE).

## Resolution

Tutte le decisioni della mappa sono state consolidate nel piano operativo pronto all'esecuzione **[docs/REFACTOR-PLAN.md](../../REFACTOR-PLAN.md)**.

- **Git & Roadmap in 5 fasi:** branch dedicato `refactor/atls-2026` da `develop` (con Preview Vercel), 5 fasi incrementali ciascuna verificata con `tsc --noEmit`, `npm run lint` e `npm run build` (Fase 1 Fondamenta/Design System/17 primitivi shadcn + `/design-system` dev-only → Fase 2 Routing i18n/Layout/Contenuti → Fase 3 Asset `sharp` + pagine sport-first → Fase 4 Pagine associative/Form SMTP/Documenti + rimozione legacy → Fase 5 SEO/QA Gate/Cutover).
- **Fail-fast env validation all'avvio server:** `src/lib/env.ts` + `src/instrumentation.ts` (`register()`) validano con `zod` `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` all'avvio del server Next.js impedendo al server di partire senza credenziali valide (aggiornato coerentemente anche [Architettura dei formulari (Iscrizione e Richiesta Evento), invio email e anti-spam](./05-forms-backend-and-anti-spam.md); `.env.example` incluso nel repo).
- **Gate QA/a11y bloccante:** build/lint verdi, zero residui DaisyUI/`i18next`, verifica browser reale a `1440 / 1024 / 768 / 390 / 320` secondo [DESIGN.md](../../DESIGN.md) e `design-taste-frontend`, parità rotte IT/DE + 8 redirect `308`, consenso opt-in Google Maps/Drive + revoca, test reale invio SMTP su Vercel Preview.
- **Prerequisiti operativi esterni:** le 3 foto mancanti del Comitato non bloccano il lancio (coperte dai monogrammi tipografici); le variabili SMTP su Vercel sono l'unico prerequisito manuale per il boot in Preview/Produzione.
