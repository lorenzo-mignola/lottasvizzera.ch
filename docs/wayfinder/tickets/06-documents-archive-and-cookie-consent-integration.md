---
id: "06"
title: "Integrazione Archivio Documenti (Google Drive) e Cookie Consent nel nuovo stile"
labels:
  - wayfinder:grilling
status: closed
assignee: lorenzo
parent: map
blocked_by: []
---

## Question

Come integrare le due parti ereditate dal sito attuale ([ADR 0005](../adr/0005-content-source-boundary-documents-and-cookie-consent.md)) — l'**Archivio documenti** su Google Drive e il **Cookie Consent** — all'interno del nuovo design system shadcn/ui senza rotture funzionali o visive?

Decisioni da chiudere in questa sessione:

1. **Pagina Documenti (`/[lang]/...`):**
   - Mantenere esattamente la struttura esistente (griglia anni `2016-2026` + sezione `Altri` con embed Google Drive `embeddedfolderview` per `it`/`de` e link diretto per mobile) oppure mostrare **anche** in cima una sezione "Documenti principali" con accesso rapido (o mantenendo Google Drive come unica fonte senza PDF statici duplicati nel repo)?
   - Come sostituire gli attuali `btn`, `breadcrumbs` e `iframe` DaisyUI con componenti shadcn/ui puliti e responsive (es. lista/tab o schede per anno + breadcrumbs shadcn + stato di caricamento e fallback apertura esterna).
   - Mantenere `drive-pages.ts` facilmente estendibile per i prossimi anni (2027+) o per un eventuale futuro link OneDrive.
2. **Cookie Consent (sostituzione di `react-cookie-consent`):**
   - Confermare se sostituire la libreria `react-cookie-consent` (oggi stilizzata con classi `!btn` DaisyUI) con un componente leggero nativo del progetto basato su shadcn/ui + cookie `cookie-consent` compatibile con l'esistente (`COOKIE_CONSENT`, `MAX_AGE`).
   - Definire esattamente **cosa blocca** il consenso: oggi limita l'iframe di Google Maps nella pagina Allenamenti (mostrando `NoCookie` con CTA per accettare); verificare se altri embed (es. Google Drive `embeddedfolderview` su Documenti) debbano o meno richiedere consenso, e come allineare il testo della pagina **Privacy** con il comportamento effettivo.

## Resolution

Integrazione dell'**Archivio documenti** (Google Drive) e del **Cookie Consent** definita nel nuovo design system shadcn/ui e allineata a `design-taste-frontend` (zero banner flottanti invasivi).

### 1. Archivio documenti (`/[lang]/documenti` e `/[lang]/dokumente`)
- **Fonte unica:** i folder ID Google Drive esistenti (`2016-2026` + `others` IT/DE) vengono migrati in `src/content/documents.ts`, facili da estendere per gli anni futuri (`2027+`) o per un eventuale futuro switch a OneDrive.
- **Pagina indice:** griglia ordinata per anno (`2026` → `2016` + **`Altri` / `Weitere`**) con righe/card pulite shadcn; ogni voce apre la pagina dedicata dell'anno e offre un'azione diretta per aprire la cartella su Google Drive (usabilità mobile).
- **Pagina anno (`/[year]` e `/altri` | `/weitere`):** `Breadcrumb` shadcn + titolo + iframe Google Drive `embeddedfolderview` protetto da consenso + pulsante secondario *"Apri su Google Drive ↗"* sempre disponibile.
- **PDF statici:** non duplicare `rapporto-annuale-2026.pdf` e `programma-2026.pdf` nella pagina Documenti; mantenere in `public/documents/` solo i 2 PDF operativi (`iscrizione-membri.pdf` linkato dal form Iscrizione e `partner-atls.pdf` scaricabile dalla pagina Partner).

### 2. Cookie Consent (opt-in contestuale inline, rimozione dipendenze legacy)
- **Rimozione librerie legacy:** eliminare `react-cookie-consent` e `cookies-next`, sostituiti da un piccolo context + helper cookie nativo (`src/lib/consent.ts`) con cookie `cookie-consent` e `max-age` corretto a **`100` giorni** (`8640000` secondi, correggendo il bug legacy in millisecondi).
- **Modello opt-in reale (zero banner popup):** nessun banner fisso flottante sulla pagina. Sia **Google Maps** (pagina Allenamenti) sia **Google Drive** (Archivio documenti) usano un componente riutilizzabile (`ExternalEmbedConsent`) che **non carica l'iframe prima del consenso** e mostra un riquadro pulito shadcn (`Card`/`Alert`) con due azioni: **"Accetta e carica"** (salva `cookie-consent=true` e sblocca subito tutti gli embed Google sul sito) e **"Apri su Google Maps / Google Drive ↗"**.
- **Privacy aggiornata (IT/DE):** il paragrafo *"Servizi esterni"* viene allineato citando esplicitamente sia Google Maps sia Google Drive (caricati solo previo consenso) e include un controllo compatto per **revocare/riattivare il consenso** in qualsiasi momento.
