# Sito_ATLS_2026 as canonical content source, preserving existing Documents Archive and Cookie Consent

> **Aggiornamento:** la parte relativa al blocco opt-in preventivo per Google Maps e Archivio documenti è stata superata da [ADR-0007](./0007-direct-external-embeds-under-swiss-nlpd.md).

Tutti i testi, dati associativi, fotografie, struttura del Comitato 2026, Partner, Storia e **Guida alla lotta svizzera** (IT/DE) provengono da `Sito_ATLS_2026`, con due eccezioni deliberate che restano ereditate dal progetto attuale `lottasvizzera.ch`: l'**Archivio documenti** basato su Google Drive (anni 2016-2026 + sezione "Altri") e la gestione del **Cookie Consent**.

## Considered Options

- **Adottare integralmente anche Documenti e Privacy della bozza senza cookie consent**: scartato perché nella bozza l'archivio punta circolarmente al vecchio sito (`lottasvizzera.ch/pages/documents`) in attesa di un link OneDrive non ancora disponibile, e l'iframe di Google Maps viene caricato direttamente senza banner di consenso.
- **Usare `Sito_ATLS_2026` come fonte canonica tranne Archivio documenti e Cookie Consent (scelto)**: permette di andare online senza perdere 10 anni di archivio già strutturato su Google Drive e mantiene una gestione esplicita del consenso prima di caricare servizi terzi.

## Consequences

- La pagina Documenti integrerà esclusivamente l'archivio Google Drive esistente (`src/content/documents.ts`, ridisegnato con componenti shadcn/ui), tenendo in `public/documents/` solo i due PDF operativi legati a Iscrizione e Partner.
- Il meccanismo di Cookie Consent verrà sostituito da un consenso opt-in contestuale inline (rimuovendo `react-cookie-consent`, `cookies-next` e classi DaisyUI) che blocca preventivamente sia Google Maps sia Google Drive fino all'accettazione esplicita, con controllo di revoca nella pagina Privacy.
