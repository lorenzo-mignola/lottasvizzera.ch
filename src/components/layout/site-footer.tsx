import type { FooterContent } from "@/content/shared/footer/get";
import type { NavigationContent } from "@/content/shared/navigation/get";
import type { Locale } from "@/types/locale";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { clubInfo } from "@/content/data/club";
import { routePath } from "@/lib/routes/helpers";
import { FooterClosingBand } from "./footer-closing-band";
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
        <FooterClosingBand locale={locale} footer={footer} />

        <FooterColumns locale={locale} nav={nav} footer={footer} />

        <Separator />

        <div className="flex flex-col gap-4 pt-6 type-small text-foreground sm:flex-row sm:items-start sm:justify-between">
          <p className="inline-flex min-h-11 items-center">{footer.copyright}</p>
          <div className="flex flex-col gap-3 sm:items-end">
            <div className="flex flex-wrap items-start gap-6">
              <Link
                href={routePath(locale, "privacy")}
                className="inline-flex min-h-11 items-center hover:text-primary hover:underline hover:underline-offset-4"
              >
                {footer.privacyLabel}
              </Link>
              <details className="group sm:text-right">
                <summary className="inline-flex min-h-11 cursor-pointer list-none items-center hover:text-primary hover:underline hover:underline-offset-4">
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
