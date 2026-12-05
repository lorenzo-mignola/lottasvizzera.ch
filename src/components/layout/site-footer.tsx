import type { SiteDictionary } from "@/content/ui/types";
import type { Locale } from "@/types/locale";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { clubInfo } from "@/content/club";
import { routePath } from "@/lib/routes";

interface SiteFooterProps {
  locale: Locale;
  dict: SiteDictionary;
}

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  const { footer, nav } = dict;

  return (
    <footer className="mt-auto border-t border-border bg-secondary text-foreground">
      <div className="wrap py-16 sm:py-20">
        <div className="grid gap-8 border-b border-border pb-14 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-7">
            <p className="type-label text-muted-foreground">{footer.closingLabel}</p>
            <h2 className="type-h2 max-w-xl text-foreground">{footer.closingTitle}</h2>
            <p className="type-lead max-w-xl text-muted-foreground">{footer.closingBody}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Button
              nativeButton={false}
              render={<Link href={routePath(locale, "membership")} />}
            >
              {footer.closingCta}
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href={routePath(locale, "contacts")} />}
            >
              {footer.closingSecondary}
            </Button>
          </div>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="type-label text-muted-foreground">{footer.exploreHeading}</p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href={routePath(locale, "schwingen")}
                  className="inline-block py-1 text-foreground hover:text-primary hover:underline hover:underline-offset-4"
                >
                  {nav.schwingen}
                </Link>
              </li>
              <li>
                <Link
                  href={routePath(locale, "training")}
                  className="inline-block py-1 text-foreground hover:text-primary hover:underline hover:underline-offset-4"
                >
                  {nav.training}
                </Link>
              </li>
              <li>
                <Link
                  href={routePath(locale, "events")}
                  className="inline-block py-1 text-foreground hover:text-primary hover:underline hover:underline-offset-4"
                >
                  {nav.events}
                </Link>
              </li>
              <li>
                <Link
                  href={routePath(locale, "documents")}
                  className="inline-block py-1 text-foreground hover:text-primary hover:underline hover:underline-offset-4"
                >
                  {nav.documents}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="type-label text-muted-foreground">{footer.associationHeading}</p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href={routePath(locale, "association")}
                  className="inline-block py-1 text-foreground hover:text-primary hover:underline hover:underline-offset-4"
                >
                  {nav.associationOverview}
                </Link>
              </li>
              <li>
                <Link
                  href={routePath(locale, "history")}
                  className="inline-block py-1 text-foreground hover:text-primary hover:underline hover:underline-offset-4"
                >
                  {nav.history}
                </Link>
              </li>
              <li>
                <Link
                  href={routePath(locale, "partners")}
                  className="inline-block py-1 text-foreground hover:text-primary hover:underline hover:underline-offset-4"
                >
                  {nav.partners}
                </Link>
              </li>
              <li>
                <Link
                  href={routePath(locale, "membership")}
                  className="inline-block py-1 text-foreground hover:text-primary hover:underline hover:underline-offset-4"
                >
                  {nav.joinCta}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="type-label text-muted-foreground">{footer.federationsHeading}</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={clubInfo.links.esv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-1 text-foreground hover:text-primary hover:underline hover:underline-offset-4"
                >
                  <span>ESV · Eidgenössischer Schwingerverband</span>
                  <ArrowUpRight className="size-3.5 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={clubInfo.links.isv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-1 text-foreground hover:text-primary hover:underline hover:underline-offset-4"
                >
                  <span>ISV · Innerschweizer Schwingerverband</span>
                  <ArrowUpRight className="size-3.5 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={clubInfo.links.gs[locale]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-1 text-foreground hover:text-primary hover:underline hover:underline-offset-4"
                >
                  <span>
                    {locale === "it"
                      ? "Gioventù+Sport · Lotta svizzera"
                      : "Jugend+Sport · Schwingen"}
                  </span>
                  <ArrowUpRight className="size-3.5 opacity-60" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="type-label text-muted-foreground">{footer.contactsHeading}</p>
            <div className="space-y-2 text-sm">
              <p className="font-medium text-foreground">{clubInfo.fullName[locale]}</p>
              <p className="text-muted-foreground">
                {clubInfo.training.venue.name}
                {" · "}
                {clubInfo.training.venue.street}
                {", "}
                {clubInfo.training.venue.city}
              </p>
              <p>
                <a
                  href={`mailto:${clubInfo.email}`}
                  className="inline-block py-1 font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  {clubInfo.email}
                </a>
              </p>
              <p>
                <a
                  href={clubInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-1 text-foreground hover:text-primary hover:underline hover:underline-offset-4"
                >
                  <span>
                    {footer.instagramLabel}
                    {" · "}
                    {clubInfo.instagramHandle}
                  </span>
                  <ArrowUpRight className="size-3.5 opacity-60" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col gap-4 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href={routePath(locale, "privacy")}
              className="hover:text-foreground hover:underline hover:underline-offset-4"
            >
              {footer.privacyLabel}
            </Link>
            <details className="group">
              <summary className="cursor-pointer list-none hover:text-foreground hover:underline hover:underline-offset-4">
                {footer.creditsLabel}
              </summary>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {clubInfo.photoCredits[locale]}
              </p>
            </details>
          </div>
        </div>
      </div>
    </footer>
  );
}
