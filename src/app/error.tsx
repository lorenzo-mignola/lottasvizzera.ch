"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center bg-background py-24">
      <div className="wrap max-w-2xl space-y-6">
        <p className="type-label text-primary">ATLS · TKSV</p>
        <h1 className="type-hero text-foreground">
          Si è verificato un errore · Ein Fehler ist aufgetreten
        </h1>
        <p className="type-lead max-w-[62ch] text-foreground/90">
          Non siamo riusciti a caricare la pagina. Riprova tra qualche istante o
          torna alla pagina iniziale.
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
            Torna alla home
          </Button>
        </div>
      </div>
    </main>
  );
}
