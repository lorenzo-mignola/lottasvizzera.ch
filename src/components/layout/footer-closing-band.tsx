"use client";

import type { FooterContent } from "@/content/shared/footer/get";
import type { Locale } from "@/types/locale";
import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { getCommitteeMember } from "@/content/data/committee";
import { routePath } from "@/lib/routes/helpers";
import { isRouteActive } from "./nav-utils";

interface FooterClosingBandProps {
  locale: Locale;
  footer: FooterContent;
}

const technicalLeadPhone = getCommitteeMember("robin").phone ?? "";

export function FooterClosingBand({ locale, footer }: FooterClosingBandProps) {
  const pathname = usePathname() || "";
  const trainingHref = routePath(locale, "training");
  const membershipHref = routePath(locale, "membership");
  const contactsHref = routePath(locale, "contacts");

  if (
    isRouteActive(pathname, trainingHref)
    || isRouteActive(pathname, membershipHref)
    || isRouteActive(pathname, contactsHref)
  ) {
    return null;
  }

  const isInstitutionalPage = (
    isRouteActive(pathname, routePath(locale, "association"))
    || isRouteActive(pathname, routePath(locale, "history"))
    || isRouteActive(pathname, routePath(locale, "partners"))
    || isRouteActive(pathname, routePath(locale, "documents"))
  );

  if (isInstitutionalPage) {
    return (
      <div className="grid gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
        <div className="flex flex-col gap-3 lg:col-span-7">
          <h2 className="type-h3 max-w-xl text-foreground">{footer.closingTitle}</h2>
          <p className="type-body max-w-[62ch] text-foreground">{footer.closingBody}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <Button
            nativeButton={false}
            render={<Link href={membershipHref} />}
          >
            {footer.closingCta}
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href={contactsHref} />}
          >
            {footer.closingSecondary}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
      <div className="flex flex-col gap-3 lg:col-span-7">
        <h2 className="type-h3 max-w-xl text-foreground">{footer.trialClosingTitle}</h2>
        <p className="type-body max-w-[62ch] text-foreground">{footer.trialClosingBody}</p>
      </div>
      <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
        <Button
          nativeButton={false}
          render={<Link href={trainingHref} />}
        >
          <span>{footer.trialClosingCta}</span>
          <ArrowRight className="m-arrow" data-icon="inline-end" />
        </Button>
        {technicalLeadPhone && (
          <Button
            variant="outline"
            nativeButton={false}
            render={<a href={`tel:${technicalLeadPhone.replace(/\s+/g, "")}`} />}
          >
            <Phone data-icon="inline-start" aria-hidden="true" />
            <span>{footer.trialClosingSecondary}</span>
          </Button>
        )}
      </div>
    </div>
  );
}
