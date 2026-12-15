---
id: "05"
title: Architettura modulare dei formulari (Iscrizione e Richiesta Evento)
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

Come riprogettare i due file più grandi del progetto — `membership-form.tsx` (447 righe) ed `event-request-form.tsx` (434 righe) — eliminando la duplicazione e portando ogni file comodamente sotto le 100 righe, senza alterare validazione Zod, anti-spam o payload verso `/api/forms`?

In particolare:
- Quali astrazioni condivise estrarre (es. hook di gestione stato/submit/anti-spam/fallback `mailto:`, campi `TextField`/`TextareaField`/`ConsentCheckbox`/`HoneypotField`, componente di stato invio)?
- Come strutturare le sotto-sezioni specifiche di ciascun form rispettando i confini decisi in [Architettura cartelle e confini di dominio in src/](./01-project-folder-architecture.md) e [Regole ESLint, limite 100 righe e guardrail di Clean Code](./02-eslint-and-clean-code-guardrails.md)?

## Resolution

Fissata l'architettura modulare dei formulari in `src/features/forms/` basata su **`@tanstack/react-form` (v1)** con pattern ufficiale `createFormHook` e validazione Zod v4 via Standard Schema:

### 1. Libreria e pattern di validazione

- Adozione di **`@tanstack/react-form`** (`https://tanstack.com/form/latest`) con pattern ufficiale `createFormHookContexts` + `createFormHook` (`useAppForm`) per collegare direttamente i campi riutilizzabili senza prop-drilling.
- Validazione Zod v4 (Standard Schema) configurata su **`onSubmit`** per preservare al 100% il comportamento attuale (niente errori prematuri durante la digitazione).

### 2. Struttura modulare in `src/features/forms/` (tutti `.tsx` ≤ 70 righe, tutti `.ts` ≤ 95 righe)

- **Logica e contratti (`.ts`)**:
  - `schema.ts` (~90): schemi Zod (`membershipPayloadSchema`, `eventPayloadSchema`, `formSubmissionSchema`) e tipi payload/errori (ex `src/lib/forms-schema.ts`).
  - `formatters.ts` (~65): `formatMembershipText` e `formatEventText`.
  - `form-context.ts` (~35): `createFormHookContexts` + `createFormHook` che registra `FormTextField`, `FormTextareaField`, `ConsentField` e `SubmitButton`.
  - `use-form-transport.ts` (~55): hook dedicato a `startedAt`, traduzione codici errore Zod, focus primo campo invalido, `POST /api/forms` e stato `fallbackMail`.
- **Primitivi condivisi (`.tsx`)**:
  - `form-fields.tsx` (~65): `FormTextField` e `FormTextareaField` collegati a `useFieldContext`, con cablaggio `Field`/`FieldLabel`/`aria-invalid`/`FieldError` unificato.
  - `consent-field.tsx` (~45): checkbox consenso privacy + link `/privacy` + `FieldError`.
  - `form-fallback-alert.tsx` (~60): spostato da `src/components/forms/form-fallback-alert.tsx`.
  - `form-shell.tsx` (~65): alert successo, `<form>`, nota obbligatori, honeypot `website`, consenso, summary errori, `FormFallbackAlert` e pulsante submit con `Spinner`.
- **Iscrizione (`.tsx`)**:
  - `membership-tier-section.tsx` (~60), `membership-identity-section.tsx` (~70), `membership-form.tsx` (~55).
- **Richiesta evento (`.tsx`)**:
  - `event-details-section.tsx` (~70), `event-contact-section.tsx` (~50), `event-request-form.tsx` (~50).
- Rimozione di `src/components/forms/` e `src/lib/forms-schema.ts` a migrazione conclusa.

### 3. Disaccoppiamento di `src/lib/mailer.ts`

- `src/lib/mailer.ts` diventa un modulo infrastrutturale puro (`sendNotificationEmail({ replyTo, subject, text })`) senza alcuna dipendenza da `src/features/forms/`.
- `src/app/api/forms/route.ts` (composition root) orchestra validazione via `@/features/forms/schema`, formattazione via `@/features/forms/formatters` e invio via `@/lib/mailer`.
