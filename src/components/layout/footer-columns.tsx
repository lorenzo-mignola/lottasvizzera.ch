import type { FooterContent } from "@/content/shared/footer/get";
import type { NavigationContent } from "@/content/shared/navigation/get";
import type { RouteKey } from "@/lib/routes/definitions";
import type { Locale } from "@/types/locale";
import Link from "next/link";
import { ExternalLink } from "@/components/shared/external-link";
import { clubInfo } from "@/content/data/club";
import { routePath } from "@/lib/routes/helpers";

interface FooterColumnsProps {
  locale: Locale;
  nav: NavigationContent;
  footer: FooterContent;
}

const linkClass
  = "inline-block py-1 text-foreground hover:text-primary hover:underline hover:underline-offset-4";
const iconClass = "ml-1 inline size-3.5 align-text-bottom opacity-60";

function InternalColumn({
  locale,
  heading,
  links,
}: {
  locale: Locale;
  heading: string;
  links: Array<[RouteKey, string]>;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="type-label text-muted-foreground">{heading}</p>
      <ul className="flex flex-col gap-2 text-base">
        {links.map(([route, label]) => (
          <li key={route}>
            <Link href={routePath(locale, route)} className={linkClass}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FooterColumns({ locale, nav, footer }: FooterColumnsProps) {
  const exploreLinks: Array<[RouteKey, string]> = [
    ["schwingen", nav.schwingen],
    ["training", nav.training],
    ["events", nav.events],
    ["documents", nav.documents],
  ];
  const associationLinks: Array<[RouteKey, string]> = [
    ["association", nav.associationOverview],
    ["history", nav.history],
    ["partners", nav.partners],
    ["membership", nav.joinCta],
  ];
  const federationLinks = [
    { href: clubInfo.links.esv, lead: "ESV · Eidgenössischer", tail: "Schwingerverband" },
    { href: clubInfo.links.isv, lead: "ISV · Innerschweizer", tail: "Schwingerverband" },
    { href: clubInfo.links.gs[locale], lead: footer.gsLinkLead, tail: footer.gsLinkTail },
  ];

  return (
    <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-4">
      <InternalColumn locale={locale} heading={footer.exploreHeading} links={exploreLinks} />
      <InternalColumn locale={locale} heading={footer.associationHeading} links={associationLinks} />

      <div className="flex flex-col gap-3">
        <p className="type-label text-muted-foreground">{footer.federationsHeading}</p>
        <ul className="flex flex-col gap-2 text-base">
          {federationLinks.map(item => (
            <li key={item.href}>
              <ExternalLink href={item.href} className={linkClass} iconClassName={iconClass}>
                <span>{item.lead}</span>
                {" "}
                <span className="whitespace-nowrap">{item.tail}</span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-3">
        <p className="type-label text-muted-foreground">{footer.contactsHeading}</p>
        <div className="flex flex-col gap-2 text-base">
          <p className="font-medium text-foreground">{clubInfo.fullName[locale]}</p>
          <p className="text-foreground">
            {`${clubInfo.training.venue.name} · ${clubInfo.training.venue.street}, ${clubInfo.training.venue.city}`}
          </p>
          <p>
            <a href={`mailto:${clubInfo.email}`} className="inline-block py-1 font-medium text-primary underline underline-offset-4 hover:text-primary-hover">
              {clubInfo.email}
            </a>
          </p>
          <p>
            <ExternalLink href={clubInfo.instagramUrl} className={linkClass} iconClassName={iconClass}>
              <span>{`${footer.instagramLabel} · ${clubInfo.instagramHandle}`}</span>
            </ExternalLink>
          </p>
        </div>
      </div>
    </div>
  );
}
