"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { rootFontVariables } from "@/lib/root-config";
import "./globals.css";

export default function GlobalErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="it-CH" className={rootFontVariables}>
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        <main className="flex min-h-screen items-center bg-background py-24">
          <div className="wrap">
            <div className="flex max-w-2xl flex-col gap-6">
              <p className="type-label text-primary">ATLS · TKSV</p>
              <h1 className="type-hero text-foreground">
                Qualcosa è andato storto · Etwas ist schiefgelaufen
              </h1>
              <p className="type-lead max-w-[62ch] text-foreground">
                Non siamo riusciti a caricare la pagina. Riprova tra qualche istante o torna alla pagina iniziale.
                <br />
                Die Seite konnte nicht geladen werden. Bitte versuche es gleich erneut oder kehre zur Startseite zurück.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button type="button" onClick={reset}>
                  Riprova · Erneut versuchen
                </Button>
                <Button
                  variant="outline"
                  nativeButton={false}
                  render={<Link href="/it" />}
                >
                  Home (IT)
                </Button>
                <Button
                  variant="outline"
                  nativeButton={false}
                  render={<Link href="/de" />}
                >
                  Startseite (DE)
                </Button>
              </div>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
