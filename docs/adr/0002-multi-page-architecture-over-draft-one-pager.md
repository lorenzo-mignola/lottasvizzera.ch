# Multi-page, sport-first information architecture instead of the draft's club-first one-pager

Nonostante la bozza `Sito_ATLS_2026` impili otto macro-sezioni in una singola `index.html` aprendo con la presentazione dell'associazione, il sito refactorizzato adotterà un'architettura **multi-pagina** con gerarchia **sport-first**: la priorità primaria in Home e nella navigazione è far scoprire e promuovere la lotta svizzera in Ticino (dove è molto meno nota rispetto alla Svizzera tedesca), accompagnando solo successivamente alla pratica agli allenamenti, agli eventi sul territorio e alla presentazione dell'ATLS.

## Considered Options

- **Replicare la one-page lunga club-first di `Sito_ATLS_2026`**: scartata perché sovraccarica la Home di contenuti eterogenei, mette i numeri interni del club davanti alla spiegazione dello sport e costringe a navigare solo tramite ancore `#...`.
- **Architettura multi-pagina sport-first con Home vetrina (scelta)**: apre la navigazione e la Home sulla scoperta dello sport (*La lotta svizzera* in 6 capitoli dedicati → *Allenamenti* → *Eventi* → *Associazione* → *Documenti* → *Contatti*), preservando tutti i contenuti della bozza ma con URL dedicati, SEO bilingue e ritmo pulito da una sezione per schermata.

## Consequences

- La bozza `Sito_ATLS_2026` resta riferimento contenutistico e di palette, non mappa 1:1 delle rotte né della gerarchia visiva.
- La sezione dei 6 capitoli abbandona il nome "Cultura" a favore di **La lotta svizzera** (IT) / **Schwingen** (DE), strutturata come copertina + 6 sotto-rotte con navigazione condivisa.
- I link interni ad ancora della bozza (`#allenamenti`, `#comitato`, `#partner`, `#storia`, ecc.) saranno rimappati sulle nuove rotte `/[lang]/...` e accompagnati da redirect permanenti (308) dai vecchi URL `/pages/*`.
