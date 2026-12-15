import type { FooterContent } from "@/content/shared/footer/get";
import type { NavigationContent } from "@/content/shared/navigation/get";
import type { Locale } from "@/types/locale";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { clubInfo } from "@/content/data/club";
import { routePath } from "@/lib/routes/helpers";
import { FooterColumns } from "./footer-columns";

interface SiteFooterProps {
  locale: Locale;
  nav: NavigationContent;
  footer: FooterContent;
}

export function SiteFooter({ locale, nav, footer }: SiteFooterProps) {
  return (
    <footer className="mt-auto border-t border-border bg-secondary text-foreground">
      <div className="wrap py-12 sm:py-16">
        <div className="grid gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-3 lg:col-span-7">
            <p className="type-label text-muted-foreground">{footer.closingLabel}</p>
            <h2 className="type-h3 max-w-xl text-foreground">{footer.closingTitle}</h2>
            <p className="type-body max-w-[62ch] text-foreground">{footer.closingBody}</p>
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

        <FooterColumns locale={locale} nav={nav} footer={footer} />

        <Separator />

        <div className="flex flex-col gap-4 pt-6 type-small text-foreground sm:flex-row sm:items-start sm:justify-between">
          <p>{footer.copyright}</p>
          <div className="flex flex-col gap-3 sm:items-end">
            <div className="flex flex-wrap items-start gap-6">
              <Link
                href={routePath(locale, "privacy")}
                className="hover:text-primary hover:underline hover:underline-offset-4"
              >
                {footer.privacyLabel}
              </Link>
              <details className="group sm:text-right">
                <summary className="cursor-pointer list-none hover:text-primary hover:underline hover:underline-offset-4">
                  {footer.creditsLabel}
                </summary>
                <p className="mt-2 max-w-[62ch] type-small text-muted-foreground sm:text-left">
                  {clubInfo.photoCredits[locale]}
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
