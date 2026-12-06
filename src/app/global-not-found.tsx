import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { rootFontVariables } from "@/lib/root-config";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 · Pagina non trovata · Seite nicht gefunden",
  robots: { index: false, follow: false },
};

export default function GlobalNotFoundPage() {
  return (
    <html lang="it-CH" className={rootFontVariables}>
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        <main className="flex min-h-screen items-center bg-background py-24">
          <div className="wrap">
            <div className="flex max-w-2xl flex-col gap-6">
              <p className="type-label text-primary">404</p>
              <h1 className="type-hero text-foreground">
                Pagina non trovata · Seite nicht gefunden
              </h1>
              <p className="type-lead max-w-[62ch] text-foreground">
                La pagina richiesta non esiste oppure è stata spostata.
                <br />
                Die gesuchte Seite existiert nicht oder wurde verschoben.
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
          </div>
        </main>
      </body>
    </html>
  );
}
