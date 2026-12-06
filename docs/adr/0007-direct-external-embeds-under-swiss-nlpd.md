# Direct Loading of Functional Embeds (Maps & Documents) under Swiss nLPD

Per privilegiare un'esperienza utente immediata senza attriti inutili e ridurre l'esposizione di marchi terzi nell'interfaccia, la mappa della **Palestra ATLS** (pagina Allenamenti) e gli elenchi dell'**Archivio documenti** (pagine annuali e Documenti vari) vengono caricati direttamente tramite il componente `ExternalFrame` (`loading="lazy"`, `referrerPolicy="no-referrer"`, stato di caricamento dedicato), senza muro preventivo di consenso (`cookie-consent`).

Questa decisione aggiorna e supera la parte relativa al consenso opt-in sugli embed definita in [ADR-0005](./0005-content-source-boundary-documents-and-cookie-consent.md).

## Context & Legal Analysis (nLPD vs. GDPR)

- **Associazione svizzera no-profit senza tracking:** l'ATLS è un'associazione sportiva cantonale con sede in Ticino (`lottasvizzera.ch`), rivolta al pubblico ticinese e svizzero. Il sito non usa cookie di profilazione, analytics o pubblicità; l'unico cookie tecnico impostato è la preferenza linguistica (`lottasvizzera_lang`), e i font (`Newsreader`, `Schibsted Grotesk`) sono self-hosted.
- **Legge federale svizzera sulla protezione dei dati (nLPD):** non richiede un consenso preventivo (opt-in) per embed funzionali non pubblicitari, purché il collegamento a fornitori esterni sia dichiarato in modo trasparente nella pagina Privacy.
- **GDPR UE (art. 3 cpv. 2):** si applica a soggetti extra-UE solo quando offrono beni/servizi mirati a residenti nell'UE oppure ne monitorano il comportamento. L'ATLS promuove allenamenti in presenza a Sigirino (TI) ed eventi nel Canton Ticino e non effettua monitoraggio comportamentale.

## Considered Options

- **Mantenere il muro di consenso opt-in (`ExternalEmbedConsent` + cookie `cookie-consent`)**: scartato perché aggiunge un clic obbligatorio su pagine il cui scopo primario è mostrare subito l'elenco documenti o la mappa, ed espone ripetutamente il nome «Google Drive» nell'interfaccia utente.
- **Caricamento diretto tramite `ExternalFrame` + trasparenza nella pagina Privacy (scelto)**: UX immediata, zero menzioni di «Google Drive» nell'interfaccia dei documenti (solo link neutro *«Apri elenco in una nuova scheda»*), `referrerPolicy="no-referrer"` sull'iframe, e dichiarazione chiara dei servizi Google nella pagina Privacy (IT/DE).
- **Lista documenti nativa via API server-side**: opzione futura pulita qualora si voglia eliminare del tutto l'iframe (e la connessione diretta del browser a Google), rendendo i titoli dei file anche indicizzabili SEO; rinviata per non introdurre chiavi API e dipendenze operative adesso.

## Consequences

- Rimossi `ConsentProvider`, `ExternalEmbedConsent`, `ConsentResetControl` e il cookie `cookie-consent`.
- Il componente `src/components/embeds/external-frame.tsx` gestisce lo stato di caricamento (zero CLS) e il link diretto esterno.
- La pagina Privacy (`src/content/privacy.ts`) documenta i servizi esterni di Google (Google Maps e archivio documenti) e collega l'informativa sulla privacy di Google.
- Qualora in futuro l'ATLS aggiungesse strumenti di marketing/analytics o attività mirate al mercato UE, occorrerà riesaminare l'introduzione di un meccanismo di consenso dedicato.
