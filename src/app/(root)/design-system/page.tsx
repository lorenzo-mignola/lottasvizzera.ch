import type { Metadata } from "next";
import process from "node:process";
import { ArrowRightIcon, InfoIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";

export const metadata: Metadata = {
  title: "ATLS Design System (dev)",
  robots: { index: false, follow: false },
};

const swatches = [
  { name: "Paper (background)", hex: "#f6f1e6", cls: "bg-background text-foreground border border-border" },
  { name: "Card / Popover", hex: "#fffaf2", cls: "bg-card text-card-foreground border border-border" },
  { name: "Sand (secondary/muted)", hex: "#e9dfcd", cls: "bg-secondary text-secondary-foreground border border-border" },
  { name: "Ink (foreground)", hex: "#302b25", cls: "bg-foreground text-background" },
  { name: "Muted text", hex: "#655e53", cls: "bg-muted-foreground text-white" },
  { name: "ATLS Red (primary/brand)", hex: "#92382f", cls: "bg-primary text-primary-foreground" },
  { name: "ATLS Red Deep (hover)", hex: "#7a2c24", cls: "bg-primary-hover text-primary-foreground" },
  { name: "Destructive", hex: "#9b1c1c", cls: "bg-destructive text-destructive-foreground" },
];

export default function DesignSystemPage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return (
    <main className="py-16">
      <div className="wrap flex flex-col gap-16">
        <header className="flex flex-col gap-4 border-b border-border pb-10">
          <p className="type-label text-primary">ATLS / TKSV · Design System (solo dev)</p>
          <h1 className="type-hero">Editoriale svizzero, un solo sistema.</h1>
          <p className="type-lead max-w-[62ch] text-foreground/90">
            Anteprima dei token di DESIGN.md, della scala tipografica Newsreader + Schibsted Grotesk e dei 17 primitivi shadcn/ui su Base UI.
          </p>
        </header>

        <section className="flex flex-col gap-6">
          <h2 className="type-h2">Palette e superfici</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {swatches.map(swatch => (
              <div key={swatch.name} className="flex flex-col border border-border bg-card">
                <div className={`flex h-24 items-end p-4 ${swatch.cls}`}>
                  <span className="type-label tabular-nums">{swatch.hex}</span>
                </div>
                <div className="p-4">
                  <p className="type-small font-medium">{swatch.name}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Separator />

        <section className="flex flex-col gap-6">
          <h2 className="type-h2">Tipografia</h2>
          <div className="flex flex-col gap-6 border border-border bg-card p-8">
            <div>
              <p className="type-label text-muted-foreground">type-hero · Newsreader 400</p>
              <p className="type-hero">Una tradizione da vivere insieme.</p>
            </div>
            <div>
              <p className="type-label text-muted-foreground">type-display-moment · Newsreader 400</p>
              <p className="type-display-moment">Via Ciossa 5, Sigirino</p>
            </div>
            <div>
              <p className="type-label text-muted-foreground">type-h2 · Newsreader 400</p>
              <p className="type-h2">La lotta svizzera, anche in Ticino.</p>
            </div>
            <div>
              <p className="type-label text-muted-foreground">type-h3 · Newsreader 400</p>
              <p className="type-h3">Il cerchio di segatura e i pantaloni da lotta</p>
            </div>
            <div>
              <p className="type-label text-muted-foreground">type-stat · Newsreader 400 · tabular-nums (28–38px)</p>
              <p className="type-stat text-primary">2012 · 60 m² · 287</p>
            </div>
            <div>
              <p className="type-label text-muted-foreground">type-body · Schibsted Grotesk 16–18px (max 62ch)</p>
              <p className="type-body max-w-[62ch]">
                Allenamenti gratuiti ogni giovedì dalle 18:30 alle 20:00 presso la CMFG Arena di Sigirino.
                Cifre tabulari:
                {" "}
                <span className="tabular-nums">10.00 · 9.75 · 8.50 · 20 CHF</span>
                .
              </p>
            </div>
          </div>
        </section>

        <Separator />

        <section className="flex flex-col gap-6">
          <h2 className="type-h2">Bottoni, badge, avatar e breadcrumb</h2>
          <div className="flex flex-wrap items-center gap-4">
            <Button>
              Scopri la lotta svizzera
              <ArrowRightIcon data-icon="inline-end" className="m-arrow" />
            </Button>
            <Button variant="outline">Vieni a provare</Button>
            <Button variant="secondary">Apri in una nuova scheda</Button>
            <Button variant="link">Leggi la storia</Button>
            <Button disabled>
              <Spinner data-icon="inline-start" />
              Invio in corso
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Badge variant="default">ATLS</Badge>
            <Badge variant="secondary">La lotta svizzera</Badge>
            <Badge variant="outline">IT / DE</Badge>
            <Avatar>
              <AvatarFallback>CL</AvatarFallback>
            </Avatar>
            <Avatar size="lg">
              <AvatarFallback>DB</AvatarFallback>
            </Avatar>
          </div>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Documenti</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>2026</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </section>

        <Separator />

        <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Card className="m-card-link">
            <CardHeader>
              <p className="type-label text-primary">Guida alla lotta svizzera</p>
              <CardTitle>Le regole e i punteggi</CardTitle>
              <CardDescription>
                Due lottatori, pantaloni di tela robusta (Zwilchhosen) e un cerchio di segatura: ogni dettaglio rende il confronto tecnico e sicuro.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="type-body">Card con angoli netti 0px, bordo 1px e nessuna ombra a riposo.</p>
            </CardContent>
            <CardFooter>
              <Button variant="link">
                Approfondisci
                <ArrowRightIcon data-icon="inline-end" className="m-arrow" />
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Esempio formulario (FieldGroup + Field)</CardTitle>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <FieldSet>
                  <FieldLegend>Tipo di adesione</FieldLegend>
                  <RadioGroup defaultValue="passive" className="flex flex-wrap gap-6">
                    <div className="flex items-center gap-2">
                      <RadioGroupItem id="ds-passive" value="passive" />
                      <FieldLabel htmlFor="ds-passive">Membro passivo · da 20 CHF</FieldLabel>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem id="ds-supporter" value="supporter" />
                      <FieldLabel htmlFor="ds-supporter">Sostenitore · da 50 CHF</FieldLabel>
                    </div>
                  </RadioGroup>
                </FieldSet>
                <Field>
                  <FieldLabel htmlFor="ds-name">Nome e cognome</FieldLabel>
                  <Input id="ds-name" placeholder="Es. Mario Rossi" />
                </Field>
                <Field data-invalid="true">
                  <FieldLabel htmlFor="ds-email">Email</FieldLabel>
                  <Input id="ds-email" type="email" aria-invalid="true" defaultValue="mario" />
                  <FieldError>Inserisci un indirizzo email valido.</FieldError>
                </Field>
                <Field>
                  <FieldLabel htmlFor="ds-notes">Informazioni</FieldLabel>
                  <Textarea id="ds-notes" placeholder="Descrivi la tua richiesta..." />
                  <FieldDescription>Rispondiamo entro pochi giorni.</FieldDescription>
                </Field>
                <Field orientation="horizontal">
                  <Checkbox id="ds-consent" />
                  <FieldLabel htmlFor="ds-consent">Confermo il trattamento dei dati.</FieldLabel>
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>
        </section>

        <Alert>
          <InfoIcon />
          <AlertTitle>Nota informativa</AlertTitle>
          <AlertDescription>
            I documenti ufficiali e la mappa della palestra sono consultabili direttamente nelle rispettive pagine.
          </AlertDescription>
        </Alert>
      </div>
    </main>
  );
}
