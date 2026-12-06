import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center bg-background py-24">
      <div className="wrap max-w-2xl space-y-6">
        <p className="type-label text-primary">404</p>
        <h1 className="type-hero text-foreground">
          Pagina non trovata · Seite nicht gefunden
        </h1>
        <p className="type-lead max-w-[62ch] text-foreground/90">
          La pagina richiesta non esiste oppure è stata spostata. / Die gesuchte
          Seite existiert nicht oder wurde verschoben.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button nativeButton={false} render={<Link href="/it" />}>
            Torna alla home (IT)
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/de" />}
          >
            Zur Startseite (DE)
          </Button>
        </div>
      </div>
    </main>
  );
}
