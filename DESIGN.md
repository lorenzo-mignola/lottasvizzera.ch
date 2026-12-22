# ATLS / TKSV — Design System & Brand Guidelines

> **Associazione Ticinese di Lotta Svizzera · Tessiner Kantonal-Schwingerverband**  
> Documento canonico di identità visiva per il sito web (`lottasvizzera.ch`, Next.js + shadcn/ui Base UI) e base operativa per la creazione di **volantini, locandine, presentazioni e post social** (IT / DE).

---

## 1. Identità, voce e principio guida

- **Missione comunicativa:** far scoprire la lotta svizzera (*Schwingen*) in Ticino — sport di tecnica, coraggio, equilibrio e rispetto — e **convogliare nuovi giovani lottatori e famiglie in palestra** (*Vieni a provare* come azione primaria su Home e contenuti informativi; *Diventa membro* sulle pagine istituzionali dell'ATLS).
- **Tono visivo:** *Editoriale svizzero contemporaneo* (riferimenti di sensibilità: stampa svizzera di qualità, riviste culturali, sobrietà alpina). Caldo, concreto, autorevole, autentico.
- **Mai:** estetica "template SaaS" (gradienti, ombre morbide, pill colorati, stat-strip giganti, font generici), mai folklore kitsch o artificioso, mai look "dark tech".
- **Principio "One System":** una sola palette, una sola coppia tipografica, una sola scala di bordi e spaziature, una sola coppia di bottoni — su web come su carta.

---

## 2. Palette colori

L'interfaccia e gli stampati restano **neutri al 90-95%** (carta calda + sabbia + inchiostro). Il colore nasce soprattutto dalle **fotografie reali** e dal **rosso ATLS**, usato con parsimonia come accento strutturale o per un'unica fascia di brand.

### Colori principali e ruoli semantici

| Nome ATLS | Hex | Ruolo Web (`globals.css` / shadcn) | Ruolo Stampa & Volantini | Contrasto verificato (WCAG 2.1) |
|---|---|---|---|---|
| **Paper** *(Carta)* | `#f6f1e6` | `--background` | Fondo principale pagina / volantino | Base neutra |
| **Card** *(Carta chiara)* | `#fffaf2` | `--card`, `--popover` | Schede form, riquadri informativi chiari | Base chiara |
| **Sand** *(Sabbia / Segatura)* | `#e9dfcd` | `--secondary`, `--muted`, `--accent` | Fascia secondaria, blocchi in evidenza | Base calda secondaria |
| **Ink** *(Inchiostro caldo)* | `#302b25` | `--foreground`, `--card-foreground` | Titoli, testi principali, icone UI | **12.45:1** su Paper · **10.62:1** su Sand *(AAA)* |
| **Muted** *(Pietra calda)* | `#655e53` | `--muted-foreground` | Date, metadati, etichette secondarie | **5.69:1** su Paper · **4.85:1** su Sand *(AA)* |
| **Line** *(Filetto)* | `#d7cbbb` | `--border` (`--input`: `#c9bdac`) | Filetti `1px` divisori, bordi campi | Separatore sottile |
| **ATLS Red** *(Rosso brand)* | `#92382f` | `--primary`, `--ring`, superficie `brand` | CTA primaria, link, focus, 1 fascia brand | **6.59:1** su Paper · **7.42:1** con `#ffffff` *(AAA)* |
| **ATLS Red Deep** | `#7a2c24` | `--primary-hover` | Stato hover CTA primaria | **9.49:1** con `#ffffff` *(AAA)* |
| **Pure White** | `#ffffff` | `--primary-foreground`, testo su `brand` | Testo su pulsante rosso e su fascia rossa | **7.42:1** su `#92382f` *(AAA)* |
| **Destructive** *(Errore)* | `#9b1c1c` | `--destructive` | Solo errori di validazione nei formulari | Distinto dal rosso brand |

### Regole ferree sul colore
- **Solo 3 superfici consentite:** `paper` (`#f6f1e6`), `sand` (`#e9dfcd`) e `brand` (`#92382f` con testo `#ffffff`).
- **Al massimo UNA fascia `brand` (`#92382f`) per pagina o volantino.** Altrove il rosso resta sotto il 3-5% della superficie (CTA primaria, link, focus).
- **Nessuna superficie dark/nera piena** né dark mode (il nero puro `#000000` non si usa: sempre `#302b25`).
- **Mai viola, lavanda, blu elettrici o gradienti decorativi.**
- **Loghi reali sempre a colori originali:** lo stemma ATLS e i loghi di sponsor/partner/federazioni (Cetra, Bulloni, Podolí, ESV, ISV, Gioventù+Sport) non si ricolorano mai in monocromatico e non usano filtri/blend-mode che ne alterano i colori.

---

## 3. Tipografia

Due sole famiglie variable font open-source (**SIL OFL 1.1**), self-hosted via `next/font/google` (zero richieste esterne a runtime) e scaricabili gratuitamente anche per Adobe InDesign / Figma / Canva / Affinity su stampa.

| Ruolo | Famiglia | Pesi ammessi | Caratteristiche |
|---|---|---|---|
| **Display / Titoli (`--font-serif`)** | **Newsreader** *(Production Type)* | **`400`** *(normal + italic)* | Asse optical size `opsz: 6-72`: grazie nitide e autorevoli sui titoli grandi, leggibile sui sottotitoli. |
| **Body / UI (`--font-sans`)** | **Schibsted Grotesk** *(Bakken & Bæck)* | **`400`** *(corpo)*, **`500`** *(label, bottoni, enfasi)* | Neo-grotesk europea pulita, rigore svizzero senza risultare fredda o banale. |

- **Copertura linguistica IT + DE verificata (`latin` + `latin-ext`):** `à è é ì ò ù È Ì`, `ä ö ü Ä Ö Ü ß`, virgolette `« »`, apostrofo tipografico `’` (anche separatore svizzero `2’811`), trattini `-` `—`, segno meno `−`.
- **Cifre tabulari (`tabular-nums`):** obbligatorie su orari (`18:30-20:00`), date, quote (`20 CHF`) e tabella punteggi ESV (`10.00`, `9.75`, `8.50`).

### Scala tipografica Web (`@utility type-*`, in `rem`)

| Utility | Font | Desktop (1440) | Mobile (390) | Weight | Line-height / Tracking | Uso |
|---|---|---|---|---|---|---|
| `type-hero` | Newsreader | `clamp(2.375rem, 0.5rem + 4.44vw, 4.5rem)` (`72px`) | `38px` | `400` | `1.04` / `-0.03em` | `h1` Hero (max 3 righe) |
| `type-display-moment` | Newsreader | `clamp(2.25rem, 0.5rem + 6vw, 6rem)` (`96px`) | `36px` | `400` | `1.02` / `-0.03em` | Momento tipografico (es. *Via Ciossa, Sigirino*) |
| `type-h2` | Newsreader | `clamp(1.875rem, 1rem + 2.22vw, 3rem)` (`48px`) | `30px` | `400` | `1.12` / `-0.025em` | Titolo di sezione (`h2`) |
| `type-h3` | Newsreader | `clamp(1.5rem, 1.35rem + 0.45vw, 1.75rem)` (`28px`) | `24px` | `400` | `1.2` / `-0.02em` | Sottotitolo / capitolo (`h3`) |
| `type-stat` | Newsreader | `clamp(1.75rem, 1.45rem + 0.8vw, 2.375rem)` (`38px`) | `28px` | `400` | `1.08` / `-0.025em` | Cifre chiave (`tabular-nums`, sempre `≤ type-h2`) |
| `type-lead` | Schibsted Grotesk | `clamp(1.125rem, 1.04rem + 0.3vw, 1.3125rem)` (`21px`) | `18px` | `400` | `1.5` / `-0.01em` | Apertura sezione, testi introduttivi (`max-w-[62ch]`) |
| `type-body` | Schibsted Grotesk | `clamp(1rem, 0.94rem + 0.2vw, 1.125rem)` (`18px`) | `16px` | `400` | `1.62` / `0` | Paragrafi, liste, descrizioni card (`max-w-[62ch]`, `#302b25`) |
| `type-small` | Schibsted Grotesk | `0.9375rem` (`15px`) | `15px` | `400` | `1.48` / `0` | Note secondarie, crediti, riga legale |
| `type-label` | Schibsted Grotesk | `0.875rem` (`14px`) | `14px` | `500` | `1.35` / `0` | Etichette sezione, date, badge, metadati |

### Regole ferree sulla tipografia
- **Mai titoli display in grassetto (`600`/`700`/`800`):** i titoli in `Newsreader` vivono di dimensione e tracking negativo a peso `400`.
- **Sempre in `rem`:** tutte le utility tipografiche rispettano le preferenze di dimensione del browser.
- **Mai testo sotto i `14px`** (neanche note legali, badge o footer) e **mai testo di lettura (paragrafi, liste, descrizioni card, lead) sotto i `16px`** o in grigio chiaro (`--muted-foreground` solo per `type-label`, date e metadati; tutto il testo di lettura in `--foreground` a contrasto `≥ 10:1`).
- **Sentence case ovunque:** niente etichette `UPPERCASE` con `letter-spacing` largo (es. `La lotta svizzera`, non `LA LOTTA SVIZZERA`).
- **Niente parole rosse o corsive ripetute in ogni titolo:** il corsivo si usa solo per citazioni, termini tecnici stranieri (*Zwilchhosen*, *Kranz*, *Zweig*) e attribuzioni; il colore dentro un titolo al massimo una volta per pagina, o preferibilmente mai. Nei testi italiani correnti usare «pantaloni da lotta» invece di *Schwinghosen*.

---

## 4. Griglia, geometria e componenti Web (shadcn/ui Base UI)

- **Container unico (`.wrap`):** `max-w-[1360px]` centrato, padding laterale `48px` (desktop `≥ 1024`), `32px` (tablet `640-1023`), `20px` (mobile `< 640`). Header, ogni sezione e Footer condividono esattamente gli stessi bordi sinistro e destro.
- **Griglia:** 12 colonne con `gap-6` (`24px`) su desktop e `gap-3` (`12px`) su mobile.
- **Spaziature:** scala fissa `4, 8, 12, 16, 24, 32, 48, 64, 96, 128` (`gap-*` e `p-*`; mai `space-y-*`).
- **Radius (scala unica):**
  - **`0px`** per fotografie, card, pannelli e dialog (`rounded-none`).
  - **`2px`** per bottoni, input, select, checkbox e controlli (`rounded-[2px]`).
- **Elevazione e superfici di sistema:** zero ombre a riposo (`--shadow-xs: 0 0 #0000`) e zero `backdrop-blur` (anche su overlay modal/sheet: usare `bg-foreground/20`, mai `bg-black`). Separazione tramite cambio di superficie (`paper` ↔ `sand` ↔ `brand`), spazio bianco generoso e filetti singoli `1px` `--border` (mai doppi bordi, barre laterali `border-l-4` su card o cornici bianche finte sulle foto). Massimo 2 livelli di contenitori annidati. Superfici browser tematizzate in `globals.css` (`::selection` rosso ATLS 18%, `caret-color: var(--primary)`, `text-underline-offset: 4px`, `data-scroll-behavior="smooth"` su `<html>`).
- **Bottoni e target touch (una sola coppia, altezza `48px`, `16px/500`, `px-6`; link standalone `≥ 44px`):**
  - **Primario (`variant="default"`):** `bg-primary text-primary-foreground` (`#92382f` / `#ffffff`). Una sola CTA piena per schermata (il bottone in header usa `variant="outline"` per non competere con l'Hero).
  - **Secondario (`variant="outline"`):** `border border-foreground/30 bg-transparent text-foreground`.
  - **Link testuale (`variant="link"`):** underline `1px` con animazione sinistra→destra.
  - Nessun bottone ghost decorativo, pill arrotondato o ombreggiato.
- **Header & Footer:**
  - Header fisso opaco `80px` (desktop `lg:`) / `64px` (mobile) su `--background` con filetto `1px` inferiore: 5 voci principali (`La lotta svizzera`, `Allenamenti`, `Associazione ▾` che include `Documenti`, `Eventi`, `Contatti`), selettore lingua `IT/DE` sempre visibile da mobile a desktop e CTA `outline` verso `/training` (su desktop in barra, su mobile nel menu). Nessun blur, trasparenza o cambio altezza allo scroll; nessun secondo elemento `sticky` sulla pagina.
  - Footer unificato (`SiteFooter` + `FooterClosingBand`) con chiusura contestuale (invito alla prova su Home, `/schwingen` ed `/events`; adesione membro passivo su Associazione, Storia, Partner e Documenti; nascosta automaticamente su `/training`, `/membership` e `/contacts`), colonne di navigazione con target `≥ 44px` e riga legale con `<details>` per i crediti fotografici.
- **Preset shadcn/ui:** inizializzato con `npx shadcn@latest init --base base --preset sera --no-monorepo`, poi vincolato ai token CSS di questa specifica (`@theme inline` + `@utility type-*`, mai `--text-*` per evitare collisioni con `tailwind-merge`/`cn()`).

### Strato di Motion (solo 3 luoghi consentiti)
1. **Ingresso Hero al load (una sola volta, `~1.1s`, `cubic-bezier(.22,1,.36,1)`):** `h1` sale per righe, poi sub-line e azioni; foto Hero si assesta da `scale(1.05)` a `1.00`.
2. **Micro-interazioni hover & press (`(hover: hover) and (pointer: fine)`):** card cliccabili `translateY(-2px)` (`180ms`), foto cliccabili `scale(1.025)` dentro `overflow-hidden` (`600ms`), bottoni `translateY(-1px)` su hover e `translateY(1px) scale(0.985)` su press (`150ms`/`90ms`), frecce `+3px`, underline link `150ms`, focus ring `2px` `--ring` istantaneo (zero transizione).
3. **Un momento editoriale mirato:** momento tipografico sull'indirizzo (*Via Ciossa, Sigirino*) su Allenamenti.
- **Severamente vietati:** fade-in / `scroll-reveal` generici su card o sezioni, caroselli auto-scorrenti, parallax sul testo, tilt 3D, shader/WebGL. Tutto fermo e leggibile sotto `prefers-reduced-motion: reduce`.

---

## 5. Direzione fotografica

- **Soggetti:** fotografie reali di lotta svizzera in azione nella segatura, giovani e attivi nella palestra di Sigirino, strette di mano e gesti di rispetto, arene e pubblico delle feste ticinesi/svizzere. Mai foto stock generiche di palestre o strette di mano aziendali.
- **Trattamento:** tagli puliti, angoli vivi (`0px`), luce naturale e cromia calda coerente con `#f6f1e6` / `#e9dfcd`.
- **Niente sopra le foto:** mai testi, badge flottanti, gradienti scuri (scrim) o filtri sopra le fotografie.
- **Niente didascalie decorative sotto le foto editoriali:** le immagini parlano insieme al testo della sezione; eventuali crediti d'archivio (es. RSI Archivi / SRF) vanno in un'unica riga nel footer. (Eccezione solo per etichette tecniche essenziali nelle sequenze didattiche delle prese).
- **Varietà compositiva:** alternare tra sezioni `split` (testo a sinistra, foto a destra), `pair` (2 foto affiancate), `trio` asimmetrico (5+4+3 colonne), `bleed` (foto piena a tutta larghezza) e `strip` (dettagli 1:1). Mai due split identici consecutivi.
- **Ritratti del Comitato:** card compatte con piccola foto ritratto; per chi non ha ancora una foto, **monogramma tipografico pulito** con iniziali (`CL`, `DB`, `GB`) su fondo `#e9dfcd` in inchiostro `#302b25` o `#92382f` — **mai** scrivere *"Foto in arrivo"*.

---

## 6. Guida per Volantini, Locandine e Materiale di Comunicazione

Quando si progettano **volantini A5/A4, manifesti A3, locandine eventi, post Instagram (4:5 o 1:1) o presentazioni ATLS**, applicare esattamente lo stesso sistema:

### Regole di composizione (stampa & social)
1. **Proporzione cromatica:** fondo carta `#f6f1e6` (almeno 65-75% dell'area), un blocco informativo o piede in sabbia `#e9dfcd` (15-20%), **un solo accento/fascia** in rosso ATLS `#92382f` (≤ 15%, con testo `#ffffff`).
2. **Gerarchia in 4 elementi (mai di più):**
   - **Fotografia reale protagonista** (grande, nitida, angoli netti `0px`, zero testo sovrapposto).
   - **Titolo principale in `Newsreader` Regular (`400`)**, tracking leggermente stretto, in `#302b25`, sentence case (max 2-3 righe).
   - **Dati pratici chiari in `Schibsted Grotesk` (`400`/`500`, `tabular-nums`)**: cosa, quando, dove (es. *Ogni giovedì · 18:30-20:00 · CMFG Arena, Via Ciossa 5, Sigirino · Gratuito dagli 8 anni*).
   - **Piede ordinato con filetto `1px` `#d7cbbb`:** logo ATLS a colori originali, URL `lottasvizzera.ch`, email `info@lottasvizzera.ch`, eventuale QR code scuro `#302b25` su `#f6f1e6` e loghi sponsor a colori originali su fondo chiaro.
3. **Margini generosi:** margine esterno uniforme (min `12 mm` su A5, `18 mm` su A4, `25 mm` su A3; `64-80 px` su post social `1080×1350`). Niente elementi schiacciati sui bordi.
4. **Bilinguismo (quando serve IT + DE):** separare nettamente i blocchi (es. colonna sinistra IT, colonna destra DE con filetto `1px` `#d7cbbb`, oppure fronte IT / retro DE su volantino A5) mantenendo stessa gerarchia e termini ufficiali di [GLOSSARY.md](./GLOSSARY.md) (*ATLS* / *TKSV*, *Lotta svizzera* / *Schwingen*, *Cerchio di segatura* / *Sägemehlring*).

### Prompt base pronto all'uso (per generare volantini, locandine o post)

Copia e adatta il blocco seguente come contesto di stile nei prompt di design/impaginazione:

```text
Progetta [tipo di supporto: es. un volantino A5 fronte-retro / una locandina A3 / un post Instagram 1080x1350]
per l'Associazione Ticinese di Lotta Svizzera (ATLS / TKSV), dedicato a: [tema: es. allenamenti di prova gratuiti per giovani / giornata dimostrativa con tappetone / festa cantonale].

IDENTITÀ VISIVA OBBLIGATORIA (ATLS Design System):
- Stile: editoriale svizzero contemporaneo, pulito, caldo, concreto e autorevole. Mai kitsch, mai look tech/startup, mai gradienti o effetti 3D.
- Palette esatta:
  • Sfondo principale: Carta calda #f6f1e6 (almeno 70% del layout)
  • Superficie secondaria: Sabbia #e9dfcd
  • Testo principale: Inchiostro caldo #302b25 (mai nero puro #000000)
  • Metadati/note: Pietra calda #655e53
  • Filetti divisori: 1px #d7cbbb
  • Unico accento brand: Rosso ATLS #92382f con testo bianco #ffffff (massimo una fascia o un blocco CTA; nessun altro colore inventato, mai viola o blu).
- Tipografia:
  • Titoli: Newsreader Regular (weight 400, mai grassetto, tracking stretto -0.025em, sentence case)
  • Testi, dati pratici e etichette: Schibsted Grotesk Regular (400) e Medium (500), numeri tabulari per date e orari, mai tutto maiuscolo spaziato.
- Fotografia e loghi:
  • Una fotografia reale forte e luminosa (lotta nella segatura / palestra), ad angoli netti (radius 0px), senza testi, badge, ombre o gradienti sovrapposti.
  • Logo ATLS e loghi partner nei loro colori originali su fondo chiaro.
- Layout:
  • Griglia pulita con margini esterni ampi e uguali, filetti 1px, angoli netti (0px su foto/blocchi, max 2px su badge/CTA), zero ombre decorative, gerarchia chiarissima: 1) Foto, 2) Titolo, 3) Quando/Dove/Info essenziali, 4) Call to action + contatti (lottasvizzera.ch · info@lottasvizzera.ch).
- Lingua: [Italiano / Tedesco / Bilingue IT+DE con terminologia ufficiale ATLS/TKSV/ESV].
```

---

## 7. Checklist rapida: Do & Don't

| Fare sempre (Do) | Evitare sempre (Don't) |
|---|---|
| Usare `#f6f1e6`, `#e9dfcd`, `#302b25`, `#92382f` con contrasti verificati | Aggiungere colori di accento extra, sfondi scuri/neri o gradienti |
| Titoli in `Newsreader 400` in sentence case | Titoli `600`/`700` bold, `UPPERCASE` spaziato o `<em>` rosso su ogni titolo |
| Foto reali ad angoli netti `0px`, libere da testo sovrapposto | Didascalie decorative sotto le foto, cornici bianche finte, badge/scrim sulle foto |
| Loghi ATLS e sponsor nei colori originali | Ricolorare loghi partner in grigio/monocromatico o usare `mix-blend-mode` |
| Un solo bottone primario rosso per schermata/volantino | Più stili di bottone, pill arrotondati, ombre pesanti o caroselli automatici |
| Monogramma tipografico pulito (`CL`, `DB`) se manca una foto | Scrivere *"Foto in arrivo"* o mostrare box vuoti incompleti |
| Testi di lettura `≥ 16px` su web e righe `≤ 62` caratteri | Paragrafi grigi da `13-14px` o blocchi di testo larghi tutta la pagina |
