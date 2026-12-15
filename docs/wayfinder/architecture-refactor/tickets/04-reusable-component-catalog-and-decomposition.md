---
id: "04"
title: Catalogo componenti riutilizzabili e scomposizione dei file > 100 righe
labels:
  - wayfinder:grilling
status: closed
assignee: lorenzo
parent: map
blocked_by:
  - 01-project-folder-architecture.md
  - 02-eslint-and-clean-code-guardrails.md
---

## Question

Dopo aver fissato la struttura di `src/` ([Architettura cartelle e confini di dominio in src/](./01-project-folder-architecture.md)) e le regole ESLint ([Regole ESLint, limite 100 righe e guardrail di Clean Code](./02-eslint-and-clean-code-guardrails.md)), quali nuovi componenti riutilizzabili vanno estratti e come vanno scomposti i componenti trasversali che oggi superano le 100 righe?

In particolare:
- Audit e piano di scomposizione dei componenti trasversali > 100 righe: `mobile-nav-sheet.tsx` (257), `partner-grid.tsx` (239), `site-footer.tsx` (236), `page-hero.tsx` (162), `committee-member-card.tsx` (116), `desktop-nav-links.tsx` (109).
- Identificazione dei pattern ripetuti tra le pagine (es. griglie di card editoriali, bande CTA, elenchi con icona/fatto, wrapper archivio documenti, intestazioni di sezione con azione) da trasformare in componenti riusabili ben tipizzati e sotto le 100 righe.

## Resolution

Fissato il piano di scomposizione dei 6 componenti trasversali > 100 righe e il catalogo dei nuovi componenti riutilizzabili (tutti i file risultanti sotto le 85 righe effettive):

### 1. Scomposizione dei 6 componenti > 100 righe

| File attuale | Nuova struttura (target ≤ 85 righe effettive) |
| --- | --- |
| `components/layout/mobile-nav-sheet.tsx` (257) | `components/layout/mobile-nav-sheet.tsx` (~55), `mobile-nav-links.tsx` (~70), `mobile-nav-footer.tsx` (~60) + helper `nav-utils.ts` (~20) condiviso con `desktop-nav-links` e `language-switcher` |
| `components/layout/site-footer.tsx` (236) | `components/layout/site-footer.tsx` (~65) + `footer-columns.tsx` (~80, data-driven) |
| `components/layout/desktop-nav-links.tsx` (109) | Rifattorizzato data-driven con `nav-utils.ts` in un solo file (~65 righe) |
| `components/editorial/page-hero.tsx` (162) | `features/home/home-hero.tsx` (~85) + `components/shared/inner-hero.tsx` (~60); rimosso `page-hero.tsx` (niente barrel) |
| `components/editorial/partner-grid.tsx` (239) | `features/partners/partner-card.tsx` (~80, variante `full` \| `compact`), `partner-grid.tsx` (~45), `partner-strip.tsx` (~40) |
| `components/editorial/committee-member-card.tsx` (116) | `features/association/member-portrait.tsx` (~30), `committee-member-card.tsx` (~65), `honour-member-card.tsx` (~35); `CommitteeMemberCard` composta anche in `app/[lang]/partners/page.tsx` dalla composition root |

### 2. Nuovi componenti riutilizzabili ad alto valore

- **`src/components/shared/fact-list.tsx` (`FactList`)**: lista `<dl>` divisa `label`/`value` (Home, Allenamenti, Eventi).
- **`src/components/shared/page-breadcrumb.tsx` (`PageBreadcrumb`)**: wrapper data-driven su shadcn `Breadcrumb` (Documenti anno/Altri e future sottopagine).
- **`src/components/shared/external-link.tsx` (`ExternalLink`)**: link esterno `target="_blank" rel="noopener noreferrer"` con `ArrowUpRight` e token hover (Contatti, Privacy, Iscrizione, Footer).
- **`src/components/shared/brand-cta-band.tsx` (`BrandCtaBand`)**: fascia `SectionShell surface="brand"` 12 colonne con header invertito, CTA invertita e slot destro (Home, Partner, Capitoli Schwingen).
- **Potenziamento di `src/components/layout/section-header.tsx`**: aggiunta prop opzionale `action?: ReactNode` per assorbire il pattern 12-colonne header + CTA (Home e Footer) senza creare wrapper superflui.
- **`src/features/documents/document-archive-nav.tsx` (`DocumentArchiveNav`)**: navigazione anni + "Altri" condivisa tra le sottopagine dell'Archivio documenti.

### 3. Regola anti-over-abstraction

- Nessun micro-wrapper pass-through per pattern di 1-2 righe CSS (nota `border-l-2`, liste puntate brevi, stat-grid con trattamenti visivi diversi).
