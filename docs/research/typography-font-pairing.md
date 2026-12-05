# Ricerca tipografica: Font Pairing per l'identità editoriale svizzera ATLS

**Ticket:** [Ricerca tipografica: font pairing non banale per identità editoriale svizzera ATLS](../wayfinder/tickets/01-typography-and-font-pairing-research.md)  
**Data:** 2026-12-05  
**Fonti primarie verificate:**
- Metadati compilati Next.js 16.5 (`node_modules/next/dist/compiled/@next/font/dist/google/font-data.json`)
- API metadati Google Fonts (`https://fonts.google.com/metadata/fonts` + CSS2 endpoint `fonts.googleapis.com/css2`)
- Repository ufficiali delle fonderie per licenze OFL (`productiontype/Newsreader`, `undercasetype/Fraunces`, `adobe-fonts/source-serif`, `schibsted/schibsted-grotesk`, `Instrument/instrument-sans`, `IBM/plex`, `FAlthausen/Vollkorn-Typeface`)
- Inventario caratteri reali estratti dalle 10 pagine IT/DE in `/Users/lorenzo/code/Sito_ATLS_2026/dist/*.html`

---

## 1. Requisiti vincolanti estratti dai contenuti reali IT/DE

Dall'analisi diretta di tutte le 10 pagine HTML della bozza (`index`, `cultura`, `iscrizione`, `evento`, `privacy`, versioni IT e DE), l'insieme reale di caratteri non-ASCII usati nel sito è:

```
© ª « ³ · » Ä È Ì Ö Ü ß à â ä è é í ò ö ù ü – — ’ “ ” ← ↑ → ↗ − ☰
```

Requisiti tecnici emersi:
1. **Copertura `latin` + `latin-ext` completa:** indispensabile per tutte le vocali accentate italiane (`à è é ì ò ù È Ì`), gli umlaut tedeschi (`ä ö ü Ä Ö Ü`), `ß`, virgolette a sergente (`« »`), apostrofo tipografico (`’`) usato anche come separatore svizzero delle migliaia (`2’811`, `56’500`), trattini (`–`, `—`) e il segno matematico meno (`−`, usato per il pareggio nei punteggi ESV).
2. **Corsivo (`italic`) vero ed espressivo nel font display/serif:** nella bozza quasi tutti gli `<h1>` e `<h2>` usano `<em>` in rosso ATLS `#92382f` per l'accento emotivo (*«Una tradizione da vivere insieme.»*, *«Il primo passo? Vieni a provare.»*). Un serif con un vero corsivo calligrafico/editoriale eleva subito l'intera identità.
3. **Asse Optical Size (`opsz`) o resa equilibrata da 22px a 88px:** lo stesso serif deve reggere sia l'hero display (~52–84px) sia i sottotitoli delle card/timeline (22–32px) senza risultare pesante o sottile.
4. **Cifre leggibili e allineabili (`tabular-nums`):** indispensabili per statistiche (`10 + 7`, `287`), orari (`18:30 — 20:00`), quote (`20 CHF`) e soprattutto la tabella dei punteggi ESV (`10.00`, `9.75`, `9.00`, `8.75`, `8.50`).
5. **Licenza web gratuita (SIL OFL 1.1) e supporto `next/font/google` variable font:** caricamento self-hosted automatico da Next.js, zero chiamate a Google Fonts a runtime (importante per la privacy dichiarata nella pagina Privacy!) e zero CLS.

---

## 2. Benchmark della bozza attuale: `Lora` + `Source Sans 3`

| Aspetto | `Lora` (Cyreal) | `Source Sans 3` (Adobe / Paul D. Hunt) |
|---|---|---|
| Tipo / Assi (`next/font`) | Variable `wght:400-700`, `normal` + `italic` | Variable `wght:200-900`, `normal` + `italic` |
| Subsets | `latin`, `latin-ext` | `latin`, `latin-ext` |
| Popolarità Google Fonts | #45 (molto diffuso) | #58 (molto diffuso) |

**Valutazione critica:**
- **Pro:** combinazione solida, leggibile e sicura; `Lora` ha un calore artigianale che si sposa bene con carta `#f6f1e6` e rosso `#92382f`.
- **Limiti ("effetto banale"):**
  - `Lora` **non ha asse `opsz` (optical size)** e si ferma a `wght 400–700`: nei titoli grandi (`70–84px`) appare un po' "morbida" e da template blog/WordPress, molto usata in siti generati da AI.
  - `Source Sans 3` è un umanista molto neutro e aziendale (stile portale pubblico/documentazione anni 2010): manca la precisione geometrico-svizzera di una grotesk contemporanea europea.

---

## 3. Alternative non banali verificate (con confronto diretto)

Tutte le famiglie sotto sono **SIL OFL 1.1**, **variable font** nativi in `next/font/google`, con **`latin` + `latin-ext`** e **`normal` + `italic`** verificati.

### Proposta A (Raccomandata #1 — Editoriale svizzero contemporaneo): `Newsreader` + `Schibsted Grotesk`

- **Display / Serif: `Newsreader`** (Production Type — [OFL.txt](https://github.com/productiontype/Newsreader/blob/master/OFL.txt))
  - **Assi variable (`next/font`):** `opsz: 6–72`, `wght: 200–800`, `normal` + `italic`.
  - **Perché funziona per ATLS:** progettato dalla fonderia parigina Production Type come serif editoriale ad alta definizione. Grazie all'asse **`opsz` fino a 72**, nei titoli Hero e `<h2>` le grazie diventano affilate, autorevoli e da rivista svizzera di pregio (non "da blog"), mentre nei titoli `<h3>` (24–28px) resta robusto e nitido. Il suo **corsivo** ha un contrasto raffinato che fa brillare gli `<em>` in rosso `#92382f`.
- **Body / UI Sans: `Schibsted Grotesk`** (Bakken & Bæck / Henrik Kongsvoll — [OFL.txt](https://github.com/schibsted/schibsted-grotesk/blob/main/OFL.txt))
  - **Assi variable (`next/font`):** `wght: 400–900`, `normal` + `italic`.
  - **Perché funziona per ATLS:** una neo-grotesk nordico-europea progettata specificamente per giornalismo e interfacce digitali ad alta leggibilità. Ha il rigore della tipografia svizzera (evocando la tradizione di Akzidenz/Univers/Neue Haas) ma con aperture più moderne e umane rispetto a Helvetica/Inter, zero effetto "SaaS generico", e si sposa benissimo con etichette maiuscole (`eyebrow`), tabelle e form.
- **Tono risultante:** *Monocle / NZZ / rivista culturale svizzera*. Tradizione rispettata, esecuzione contemporanea e autorevole.

### Proposta B (Raccomandata #2 — Radici alpine + carattere caldo e materico): `Fraunces` + `Instrument Sans` (o `IBM Plex Sans`)

- **Display / Serif: `Fraunces`** (Undercase Type — [OFL.txt](https://github.com/undercasetype/Fraunces/blob/master/OFL.txt))
  - **Assi variable (`next/font`):** `opsz: 9–144`, `wght: 100–900`, `SOFT: 0–100`, `WONK: 0–1`, `normal` + `italic`.
  - **Perché funziona per ATLS:** è un "old-style soft serif" ispirato alla stampa storica del XIX secolo (coerente con il 1805 di Unspunnen e il 1895 dell'ESV!), ma con quattro assi variabili. Impostando `SOFT` moderato (`20–40`) e `WONK: 0` (o `1` solo sull'Hero), si ottiene un carattere caldo, scultoreo, organico (come legno, segatura e pietra) assolutamente impossibile da confondere con un template standard.
- **Body / UI Sans: `Instrument Sans`** (Instrument / Rodrigo Fuenzalida — [OFL.txt](https://github.com/Instrument/instrument-sans/blob/master/OFL.txt)) oppure **`IBM Plex Sans`** ([LICENSE.txt](https://github.com/IBM/plex/blob/master/LICENSE.txt))
  - `Instrument Sans` (`wdth: 75–100`, `wght: 400–700`, `normal` + `italic`): grotesk neo-svizzera compatta e pulitissima, con dettagli tagliati a spigolo che bilanciano la morbidezza di `Fraunces`.
  - `IBM Plex Sans` (`wdth: 75–100`, `wght: 100–700`, `normal` + `italic`): leggermente più tecnica/istituzionale, ottima per tabelle punteggi, orari e documenti.
- **Attenzione:** `Fraunces` con `SOFT` alto può risultare troppo giocoso/artigianale; va calibrato con `SOFT` basso/medio e pesi `500–600` (mai bold pesante).

### Proposta C (Classico alpino-germanico / Istituzionale solido): `Source Serif 4` + `IBM Plex Sans`

- **Display / Serif: `Source Serif 4`** (Adobe / Frank Grießhammer — [LICENSE.md](https://github.com/adobe-fonts/source-serif/blob/release/LICENSE.md))
  - **Assi variable (`next/font`):** `opsz: 8–60`, `wght: 200–900`, `normal` + `italic`.
  - **Perché funziona per ATLS:** disegnato dal tipografo tedesco Frank Grießhammer, ha una struttura solida e monumentale con eccellente asse `opsz` (8–60) e copertura tedesca/svizzera impeccabile. Meno "rivista" di `Newsreader`, più "libro storico / federazione nazionale".
- **Body / UI Sans: `IBM Plex Sans`** (`wdth: 75–100`, `wght: 100–700`, `normal` + `italic`).
- **Tono risultante:** autorevole, istituzionale, impeccabile per testi lunghi come i 6 capitoli del Percorso culturale.

### Proposta D (Artigianale-europeo caldo): `Vollkorn` + `Public Sans`

- **Display / Serif: `Vollkorn`** (Friedrich Althausen — [OFL.txt](https://github.com/FAlthausen/Vollkorn-Typeface/blob/master/OFL.txt))
  - **Assi variable (`next/font`):** `wght: 400–900`, `normal` + `italic`.
  - **Perché funziona per ATLS:** disegnato in Germania come "pane integrale" tipografico — robusto, terroso, concreto, con grazie marcate e un corsivo energico. Non ha `opsz`, quindi rende al meglio tra 24px e 68px.
- **Body / UI Sans: `Public Sans`** (USWDS — `wght: 100–900`, `normal` + `italic`): neo-grotesk derivata da Libre Franklin, neutralità istituzionale altissima.

---

## 4. Opzionale: font mono / numeri per punteggi e metadati

Per i punteggi ESV (`10.00`, `9.75`, `8.50`), le date della timeline o eventuali badge tecnici, **non è necessario un terzo font** se si applica `tabular-nums` (`font-variant-numeric: tabular-nums`) al serif/sans scelto — mantenendo il payload a soli **2 font variable** (ottimale per LCP). Se invece si volesse un accento tecnico-svizzero per i soli metadati/orari/punteggi, `IBM Plex Mono` (`400`, `600`) è disponibile in `next/font/google`, ma è opzionale.

---

## 5. Tabella comparativa sintetica

| Pairing | Personalità | `opsz` sul Display | Qualità Corsivo (`<em>`) | Rischio "banale" | Costo payload (`next/font`) |
|---|---|---|---|---|---|
| *Bozza:* `Lora` + `Source Sans 3` | Caldo, classico | No | Buono | Medio-alto (molto visto) | 2 variable fonts |
| **A: `Newsreader` + `Schibsted Grotesk`** | **Editoriale svizzero contemporaneo** | **Sì (`6–72`)** | **Eccellente** | **Molto basso** | **2 variable fonts** |
| **B: `Fraunces` + `Instrument Sans`** | **Radici alpine, espressivo, caldo** | **Sì (`9–144`) + `SOFT`** | **Eccellente** | **Molto basso** | **2 variable fonts** |
| **C: `Source Serif 4` + `IBM Plex Sans`** | **Istituzionale, federale, solido** | **Sì (`8–60`)** | **Molto buono** | **Basso** | **2 variable fonts** |
| **D: `Vollkorn` + `Public Sans`** | **Terroso, concreto, alpino** | No | Molto buono | Basso | 2 variable fonts |

---

## 6. Raccomandazione per il ticket Design System (allineata a `design-taste-frontend`)

- **Scelta primaria consigliata:** **Proposta A — `Newsreader` (display/serif) + `Schibsted Grotesk` (body/UI sans)** *(in alternativa `Newsreader` + `Hanken Grotesk`, coppia già validata in `design-taste-frontend/library/type.json`)*.
  - Motivo: cattura perfettamente l'equilibrio *"Radici svizzere. Cuore ticinese."* — eleganza editoriale con `opsz` vero sui titoli grandi e una neo-grotesk europea pulita per navigazione, form e tabelle, senza scadere in font vietati/banali (`Inter`, `Roboto`, `Open Sans`, `Lato`, `Montserrat`, `Poppins`, `Space Grotesk`, `Plus Jakarta Sans`).
- **Alternativa di carattere più caldo/espressivo:** **Proposta B — `Fraunces` (calibrato con `SOFT ~25`, `WONK 0`) + `Instrument Sans`**, se si vuole una voce più artigianale/storica sui titoli principali.
- **Vincoli tipografici aggiunti dall'audit `/design-taste-frontend` (correggono la bozza `Sito_ATLS_2026`):**
  - **Pesi display:** titoli `h1`/`h2`/`h3` a **`400`** (`--display-weight: 400`) retti da scala e tracking negativo (`-0.5%` fino a `-4%` sopra `40px`), **mai bold-and-big (`600`/`700`/`800`)**.
  - **Pesi testo:** solo `400` (corpo) e `500` (label, bottoni, enfasi). Mai `700` o `800`.
  - **Dimensioni e leggibilità:** corpo e liste **`≥ 16px`** (line-height `1.5–1.8`) in `--ink` (contrasto `≥ 7:1`), lunghezza riga max `62ch`; **`--muted`** (`≥ 4.5:1`) solo per metadati/date/label, mai paragrafi grigi da `14px`; **nulla sotto i `13px`** in tutto il sito.
  - **Sentence case & niente tic AI:** etichette/eyebrow a `13px / 500` in **sentence case** (mai `UPPERCASE` spaziato); **niente `<em>` colorato di rosso ripetuto in ogni `h2`** (al massimo un accento di colore in una parola per pagina, preferendo contrasto tipografico/tonale; corsivo riservato a citazioni, attribuzioni e contatti).
- **Implementazione tecnica (`next/font/google`):** caricare solo **2 famiglie** (max 4 file font) in `src/app/layout.tsx` con `subsets: ["latin", "latin-ext"]`, `display: "swap"` e variabili CSS `--font-serif` / `--font-sans` mappate in `@theme inline` dentro `src/app/globals.css`. Next.js le serve self-hosted dal dominio (zero richieste esterne a Google, 100% coerente con la pagina Privacy).
