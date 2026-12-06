---
id: "03"
title: "Architettura dell'informazione, sitemap multi-pagina e struttura delle pagine"
labels:
  - wayfinder:grilling
status: closed
assignee: lorenzo
parent: map
blocked_by: []
---

## Question

Come riorganizzare tutti i contenuti della bozza `Sito_ATLS_2026` (più l'Archivio documenti esistente) in una **struttura multi-pagina logica, chiara e visivamente attraente**, evitando la mega-pagina unica della bozza ma mantenendo un racconto coinvolgente?

Decisioni da chiudere in questa sessione:

1. **Sitemap esatta (`/[lang]/...`):** quali pagine top-level esistono e come si raggruppano i blocchi della bozza? (Es.: Home vetrina, Associazione/Chi siamo + Comitato + Membri d'onore, Storia ATLS, Allenamenti & Palestra, La lotta svizzera / Percorso culturale, Eventi & Tappetone, Partner, Documenti, Contatti, Iscrizione, Privacy — oppure accorpamenti mirati come Associazione + Storia o Eventi dentro Attività).
2. **Anatomia della Home page:** cosa tenere in Home per renderla magnetica, veloce da scansionare e orientata all'azione (Hero, quick-links/percorsi rapidi, numeri chiave, anteprima Allenamenti, banner Percorso culturale, anteprima Eventi/Partner, CTA Diventa membro) senza duplicare interi blocchi che vivono nelle pagine dedicate?
3. **Struttura del Percorso culturale (6 capitoli):** mantenerlo come pagina unica con navigazione a capitoli sticky/tab (stile long-form editoriale illustrato della bozza) oppure dividerlo in 6 sotto-pagine (`/cultura/origini`, `/cultura/regole`, ...) con pagina indice?
4. **Navigazione (Header, Mobile Drawer, Footer):** numero massimo di voci top-level (evitando header sovraffollati), posizionamento CTA "Diventa membro" e selettore lingua IT/DE, e mappa di navigazione secondaria nel footer.
5. **Mappa dei redirect legacy:** corrispondenza 1:1 tra tutte le vecchie rotte (`/`, `/pages/history`, `/pages/training`, `/pages/mat`, `/pages/documents`, `/pages/documents/[year]`, `/pages/documents/others`, `/pages/contacts`) e le nuove rotte `/[lang]/...`.

## Resolution

Architettura multi-pagina **sport-first** definita e rivista integralmente secondo le regole della skill globale `design-taste-frontend` (`site-kind: other`). Aggiornati inline [GLOSSARY.md](../../GLOSSARY.md), [ADR 0002](../adr/0002-multi-page-architecture-over-draft-one-pager.md) e [ADR 0003](../adr/0003-shadcn-base-ui-and-editorial-light-theme.md).

### 1. Sitemap multi-pagina (`/[lang]/...`)
1. **Home** (`/[lang]`) — vetrina **sport-first** (prima far scoprire la lotta svizzera in Ticino, poi provare agli allenamenti, poi conoscere l'ATLS).
2. **La lotta svizzera / Schwingen** (`/[lang]/lotta-svizzera` o slug deciso nel ticket i18n) — abbandonato il termine "Cultura" ([GLOSSARY.md](../../GLOSSARY.md): **Guida alla lotta svizzera**). Struttura a **copertina editoriale + 6 sotto-rotte dedicate** (`/origini`, `/regole`, `/prese`, `/federazione`, `/feste`, `/valori`) con navigazione tra capitoli in testa e "Precedente / Prossimo capitolo" in coda (nessuna barra sticky extra oltre all'header fisso).
3. **Allenamenti** (`/[lang]/allenamenti`) — azione in palestra, orari (`giovedì 18:30-20:00`), prima prova gratuita, referente tecnico Robin Crotta, sede CMFG Arena con momento tipografico sull'indirizzo (`Via Ciossa, Sigirino`), Google Maps protetto da Cookie Consent e guida d'accesso dal parcheggio ingrandibile.
4. **Eventi** (`/[lang]/eventi`) — **Eventi dimostrativi**, **Tappetone gonfiabile** e **formulario Richiesta Evento integrato direttamente in pagina** (ancora `#richiesta`).
5. **Associazione** (`/[lang]/associazione`) — Chi siamo, affiliazione ISV/ESV, foto Squadra, **Comitato** (7 persone con **card compatte ad avatar/miniatura piccola** per chi ha la foto e **monogramma tipografico pulito con iniziali** — senza scritte "Foto in arrivo" — per chi non l'ha ancora) e **Membri d'onore** (Edi Ritter, Ruth Crotta).
6. **Storia** (`/[lang]/storia`) — timeline illustrata ATLS in Ticino in 8 tappe (`1895-2026`).
7. **Partner** (`/[lang]/partner`) — **Sponsor principali** (Cetra) e **Aziende sostenitrici** (Bulloni, Podolí) in **griglia statica pulita con loghi originali a colori** (niente carosello auto-scorrevole), più invito partner, dossier PDF e referente Boris Baroni.
8. **Documenti** (`/[lang]/documenti`, `/[lang]/documenti/[year]`, `/[lang]/documenti/altri`) — **Archivio documenti** Google Drive (2016-2026 + Altri).
9. **Iscrizione** (`/[lang]/iscrizione`) — pagina dedicata "Diventa membro" (Membro passivo da 20 CHF / Sostenitore da 50 CHF) + formulario online + riferimento segreteria.
10. **Contatti** (`/[lang]/contatti`) — layout diretto orientato all'azione (`info@lottasvizzera.ch`, 4 referenti operativi per tema con link al Comitato completo su Associazione, sede CMFG Arena, Instagram).
11. **Privacy** (`/[lang]/privacy`, accessibile dal footer).

### 2. Header e Footer (allineati a `design-taste-frontend`)
- **Header fisso opaco** (`72px` desktop / `56px` mobile, filetto singolo `1px`, nessuna trasparenza/blur/resize allo scroll), allineato sui bordi del `.wrap` condiviso:
  - **6 voci ordinate per priorità di missione:** `La lotta svizzera` · `Allenamenti` · `Eventi` · `Associazione` *(panel/dropdown piatto con Chi siamo & Comitato, La nostra storia, Partner)* · `Documenti` · `Contatti` + selettore lingua `IT / DE` + unica CTA primaria `Diventa membro`.
  - Su mobile: `Sheet` a schermo intero con righe `≥ 44px` (target `56px`), link raggruppati, selettore lingua e CTA.
  - Rimosso il link esterno `FCTLS 2025` (evento concluso, incluso nella Storia).
- **Footer unificato (`footer.closing`):** ultima sezione della pagina che fonde chiusura editoriale + colonne di navigazione completa + link istituzionali (ESV, ISV, Gioventù+Sport, Instagram) + riga legale (`© 2026 ATLS`, Privacy, `<details>` crediti fotografici).

### 3. Anatomia della Home Page ("Sport-first" + regole `design-taste-frontend`)
Correzioni applicate rispetto alla bozza e alla prima bozza di Q6: **eliminati** la striscia `quick-links` sotto l'hero, la barra di 5 KPI giganti stile SaaS, il badge flottante/scrim sopra la foto dell'Hero e tutte le didascalie decorative sotto le foto.
1. **Schermata 1 — Hero pulito (`paper`, `100svh`, da solo sul primo schermo):** split ordinato con colonna testo a sinistra (titolo `h1` `400` in sentence case senza slogan vuoti, fatto concreto *"Allenamenti gratuiti ogni giovedì, 18:30-20:00 alla CMFG Arena di Sigirino"*, al massimo 2 azioni: CTA primaria *Scopri la lotta svizzera* + azione secondaria *Vieni a provare*) e fotografia nitida di Ämmeten a destra ad angoli netti, **senza scrim, gradienti, caption né badge incollati sopra**.
2. **Schermata 2 — "Cos'è la lotta svizzera?" (`brand` rosso ATLS `#92382f`, unica fascia di brand della Home, testo ad alto contrasto `≥ 7:1`):** spiegazione concreta in 30 secondi (cerchio di segatura, *Schwinghosen*, rispetto) + le **6 card collegate dei capitoli** (*Origini*, *Regole*, *Prese*, *Federazione*, *Feste*, *Valori*) con micro-hover (`lift 2px`).
3. **Schermata 3 — "Provala a Sigirino: Allenamenti" (`paper`):** composizione fotografica diversa dallo split dell'hero (es. `pair` o `trio` con palestra e azione) + dettagli pratici essenziali (`16px` leggibili) + link a *Allenamenti e come arrivare*.
4. **Schermata 4 — "Sul territorio: Eventi e Tappetone" (`sand`):** foto del tappetone gonfiabile + dimostrazioni e prove a feste/fiere ticinesi + link diretto a *Eventi e richiesta*.
5. **Schermata 5 — "Chi porta avanti questo sport: l'ATLS" (`paper`):** presentazione sobria dell'associazione (foto squadra + fatti concreti integrati nel testo, link a *Associazione*, *Storia* e *Partner* con loghi originali a colori).
6. **Schermata 6 — Chiusura + Footer (`footer.closing` su `sand`):** invito *Diventa membro da 20 CHF* (CTA verso `/iscrizione`) + contatto rapido `info@lottasvizzera.ch` fusi sopra le colonne di navigazione del footer.

### 4. Mappa dei redirect permanenti (308) dai vecchi URL
- `/` → `/[lang]` (rilevato via cookie / `Accept-Language`, fallback `it`)
- `/pages/history` → `/[lang]/storia`
- `/pages/training` → `/[lang]/allenamenti`
- `/pages/mat` → `/[lang]/eventi`
- `/pages/documents` (`?lang=it|de`) → `/[lang]/documenti`
- `/pages/documents/[year]` (`?lang=it|de`) → `/[lang]/documenti/[year]`
- `/pages/documents/others` (`?lang=it|de`) → `/[lang]/documenti/altri`
- `/pages/contacts` → `/[lang]/contatti`
