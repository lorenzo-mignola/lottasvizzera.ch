---
id: "01"
title: "Ricerca tipografica: font pairing non banale per identità editoriale svizzera ATLS"
labels:
  - wayfinder:research
status: closed
assignee: agent
parent: map
blocked_by: []
---

## Question

Quali abbinamenti tipografici (display/serif + body/sans, ed eventualmente mono/tabular per statistiche e punteggi) offrono un carattere più distintivo e autentico rispetto a scelte generiche/banali, risultando ideali per l'identità editoriale svizzera dell'**ATLS** (palette carta `#f6f1e6`, sabbia `#e9dfcd`, inchiostro `#302b25`, rosso `#92382f`)?

La ricerca deve verificare contro fonti primarie (Google Fonts, Fontshare, fonderie open-source, documentazione `next/font`):

1. **Benchmark della bozza:** analisi critica di `Lora` + `Source Sans 3` usati in `Sito_ATLS_2026` (punti di forza, limiti, eventuale effetto "generico").
2. **3-4 proposte di font pairing non banali** adatte a un sito sportivo-culturale svizzero/alpino di tono classico-contemporaneo (es. serif editoriali con personalità reale — come *Fraunces*, *Newsreader*, *Instrument Serif*, *Playfair*, *Cormorant*, *Bitter*, *Literata*, *Crimson Pro*, *Spectral*, *Eczar*, *Cabinet/Satoshi/General Sans/Plus Jakarta/DM Sans/IBM Plex Sans/Switzer/Archivo/Public Sans* o font open-source svizzeri/grotesk di qualità).
3. **Requisiti tecnici vincolanti per ogni candidato:**
   - Licenza open-source/gratuita utilizzabile in produzione web (OFL / Apache / MIT).
   - Copertura completa **IT + DE** (accentate italiane `à è é ì ò ù`, apostrofi tipografici, umlaut tedeschi `ä ö ü Ä Ö Ü` e `ß`, virgolette `«»` e trattini `—`).
   - Supporto pesi e corsivi necessari (incluso italic espressivo per gli `<em>` dei titoli come nella bozza) e figure tabulari (`tabular-nums`) per KPI, orari e tabella punteggi (`10.00`, `9.75`, `8.50`).
   - Integrazione nativa con `next/font/google` o `next/font/local` (dimensioni file, variable font, zero CLS).

Salvare il report strutturato in `docs/research/typography-font-pairing.md` con una raccomandazione motivata per sbloccare [Design system editoriale ATLS: token semantici, tipografia, superfici e motion](./07-design-system-tokens-and-visual-direction.md).

## Resolution

Ricerca completata contro fonti primarie (`next/font` `font-data.json`, Google Fonts Metadata API, repository ufficiali delle fonderie OFL e caratteri estratti dalle 10 pagine IT/DE della bozza). Report completo in [typography-font-pairing.md](../../research/typography-font-pairing.md).

- **Requisiti confermati:** `latin` + `latin-ext` (inclusi `ä ö ü Ä Ö Ü ß « » ’ - — −`), corsivo espressivo per gli `<em>` in rosso ATLS, asse `opsz` per scalare da `24px` a `84px`, `tabular-nums` per KPI e punteggi, caricamento self-hosted via `next/font/google`.
- **Proposta primaria consigliata:** **`Newsreader` (`opsz 6-72`, `wght 200-800`) + `Schibsted Grotesk` (`wght 400-900`)** — identità editoriale svizzera contemporanea con vero optical sizing e corsivo incisivo.
- **Alternative verificate:** `Fraunces` (`SOFT` moderato) + `Instrument Sans` (più caldo/alpino), `Source Serif 4` + `IBM Plex Sans` (istituzionale/federale), `Vollkorn` + `Public Sans` (terroso/concreto). La scelta definitiva verrà chiusa in [Design system editoriale ATLS: token semantici, tipografia, superfici e motion](./07-design-system-tokens-and-visual-direction.md).
