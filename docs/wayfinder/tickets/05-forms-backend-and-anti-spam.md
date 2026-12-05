---
id: "05"
title: "Architettura dei formulari (Iscrizione e Richiesta Evento), invio email e anti-spam"
labels:
  - wayfinder:grilling
status: closed
assignee: lorenzo
parent: map
blocked_by: []
---

## Question

Come progettare e gestire in modo affidabile i due formulari della bozza — **Iscrizione** (Membro passivo da 20 CHF / Sostenitore da 50 CHF) e **Richiesta Evento** (Eventi dimostrativi con Tappetone gonfiabile) — su Next.js 16 runtime server?

Decisioni da chiudere in questa sessione:

1. **Provider email & mittente:** invio tramite servizio transazionale API (es. **Resend** con dominio `lottasvizzera.ch` verificato) oppure tramite **SMTP** esistente del provider email di `lottasvizzera.ch` (es. Hostpoint SMTP via `nodemailer`)? Quali variabili d'ambiente servono e a quali indirizzi arrivano le richieste (`info@lottasvizzera.ch` / segreteria)?
2. **Contratto dei campi e validazione:** confermare i campi esatti di entrambi i form dalla bozza (`iscrizione.html` e `evento.html`, inclusa la regola quota minima 20 CHF vs 50 CHF e consenso privacy obbligatorio), schema condiviso client/server (es. Zod) e messaggi di errore localizzati IT/DE.
3. **Protezione anti-spam senza frizione:** honeypot + rate limiting server-side (in-memory/Upstash o headers Vercel) + validazione origine/tempo minimo di compilazione — oppure serve anche un widget anti-bot (es. Cloudflare Turnstile)?
4. **UX di invio, conferma e fallback:** formato dell'email ricevuta dall'ATLS (ed eventuale email di conferma automatica all'utente?), e comportamento esatto del fallback `mailto:` + pulsante "Copia testo" quando il servizio email non è raggiungibile o in ambiente locale senza chiavi API.

## Resolution

Architettura dei due formulari (**Iscrizione** e **Richiesta Evento**) definita per Next.js 16 App Router con conformità a `shadcn` (`FieldGroup`/`Field`) e `design-taste-frontend` (`system.md` Forms).

### 1. Trasporto email: SMTP diretto del dominio (`nodemailer`)
- Invio tramite **SMTP diretto** della casella `lottasvizzera.ch` usando `nodemailer` in un Route Handler / Server Action Node (`runtime = "nodejs"`), isolato dietro un modulo `src/lib/mailer.ts` facilmente sostituibile.
- Variabili d'ambiente richieste e **validate in modo fail-fast all'avvio del server** (`src/lib/env.ts` + `src/instrumentation.ts`, con `.env.example` nel repo): `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` (il server non si avvia se mancano o sono invalide); opzionali con default `info@lottasvizzera.ch`: `FORMS_FROM_EMAIL`, `FORMS_RECIPIENT_EMAIL`.
- Se l'invio SMTP fallisce a runtime (es. server SMTP irraggiungibile o timeout), l'endpoint risponde con errore strutturato (`503`) senza mai simulare un invio riuscito, attivando il fallback `mailto:` + "Copia testo".

### 2. Campi e validazione (`zod` condiviso client/server)
- **Iscrizione (`membership`, snellita per migliore UX mobile):**
  - `tipo_membro*` (`Membro passivo` ≥ 20 CHF | `Sostenitore` ≥ 50 CHF), `quota*` (intero `min 20/50`, `max 100'000`, aggiornata automaticamente al cambio tipo), `nome*`, `cognome*`, `via*`, `cap*`, `luogo*`, `email*`, `nascita` (opzionale), `telefono` unico (opzionale), `consenso*` (checkbox obbligatoria con link a Privacy).
  - Data/timestamp generati automaticamente lato server; rimossi i campi cartacei ridondanti (`data`, `firma` ridigitata, doppio telefono `natel` + `fisso`). Mantenuto il link al modulo PDF cartaceo originale per chi preferisce la firma manuale.
- **Richiesta Evento (`event`, integrato nella pagina Eventi `#richiesta`):**
  - `evento*`, `data_evento*`, `orario*`, `luogo_evento*`, `durata*`, `pubblico` (opzionale), `informazioni*` (max `4000` caratteri), `nome*`, `cognome*`, `telefono*`, `email*`, `consenso*`.
- **Regole UX/a11y:** campi `48px`, testo `16px`, label visibili (`14px`) sopra ogni controllo (`FieldGroup` + `Field` + `FieldSet`/`FieldLegend`), validazione su submit (non invasiva durante la digitazione), `data-invalid` + `aria-invalid` + errore sotto il singolo campo con `aria-describedby` e focus automatico sul primo campo non valido.

### 3. Recapito, formato email e sicurezza anti-spam
- **Recapito:** invio solo a `info@lottasvizzera.ch` con `Reply-To` impostato sull'email dell'utente (sanitizzata contro header injection `\r\n`), oggetto chiaro (`[ATLS] Richiesta di adesione — Nome Cognome` / `[ATLS] Richiesta evento — Nome Evento`) e indicazione della lingua (`IT` / `DE`). **Nessuna email di copia automatica** all'utente (evita abusi spam-relay).
- **Anti-spam trasparente (zero CAPTCHA):** campo honeypot nascosto (`website`) + verifica `Origin`/`Host` + controllo tempo minimo di compilazione (≥ 3s tramite timestamp firmato) + limite payload (`20 KB`).
- **Conferma e fallback:** una sola riga/box di stato `role="status"` sotto il bottone — conferma solo dopo risposta `200 OK` reale; su errore o mancanza SMTP tutti i campi restano compilati e viene mostrato un `Alert` shadcn con link `mailto:info@lottasvizzera.ch?...` precompilato e pulsante **"Copia testo"**.
