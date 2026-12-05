# shadcn/ui on Base UI with a single editorial light theme (replacing DaisyUI)

Sostituiamo DaisyUI 5 (con i temi `light`, `dark` e `autumn`) con **shadcn/ui** costruito sui primitivi **Base UI (`@base-ui/react`)**, adottando un unico tema editoriale chiaro coerente con `design-taste-frontend` (`site-kind: other`) e ispirato alla palette calda di `Sito_ATLS_2026` (carta `#f6f1e6`, sabbia `#e9dfcd`, inchiostro `#302b25`, rosso ATLS `#92382f`), con interfaccia al 90–95% neutra, al massimo una fascia di brand rossa per pagina e nessuna sezione dark o toggle dark mode.

## Considered Options

- **Mantenere DaisyUI 5**: scartato perché limita il controllo compositivo sui primitivi accessibili e porta stili opinati in conflitto con il design editoriale su misura.
- **shadcn/ui su Radix UI**: scartato a favore di Base UI, che è il nuovo fondamento moderno supportato ufficialmente da shadcn/ui e già predisposto nelle skill del repository.
- **Supportare un Dark Mode globale o sezioni dark extra**: scartato perché l'identità visiva di ATLS si fonda sulla matericità di carta/sabbia/segatura e rosso tradizionale, e le regole di `design-taste-frontend` riservano superfici dark/effetti esclusivamente a siti tech/software/gaming.

## Consequences

- Tutti i componenti UI riutilizzabili vivranno nel repository (`src/components/ui/*` + componenti editoriali ATLS) con piena proprietà del codice e styling via token semantici Tailwind CSS v4.
- Le variazioni di sfondo tra sezioni useranno esclusivamente tre superfici coerenti (`surface="paper" | "sand" | "brand"`), con `brand` limitata a una sola fascia ad alto contrasto (≥7:1) per pagina e zero superfici scure aggiuntive.
