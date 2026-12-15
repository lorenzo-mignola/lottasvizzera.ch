import { describe, expect, it } from "vitest";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildOrganizationJsonLd } from "@/lib/seo/organization-json-ld";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
} from "@/lib/seo/page-json-ld";

describe("sEO metadata & JSON-LD builders", () => {
  it("builds localized OpenGraph, Twitter, and hreflang metadata", () => {
    const meta = buildPageMetadata({
      locale: "it",
      title: "Allenamenti",
      description: "Allenamenti settimanali a Sigirino",
      itPath: "/it/allenamenti",
      dePath: "/de/training",
    });

    expect(meta.title).toBe("Allenamenti");
    expect(meta.alternates?.canonical).toBe("/it/allenamenti");
    expect(meta.openGraph?.locale).toBe("it_CH");
    expect(meta.openGraph?.url).toBe("https://www.lottasvizzera.ch/it/allenamenti");
  });

  it("omits hreflang alternates and sets noindex when noIndex is true", () => {
    const meta = buildPageMetadata({
      locale: "de",
      title: "Datenschutz",
      description: "Hinweise",
      itPath: "/it/privacy",
      dePath: "/de/datenschutz",
      noIndex: true,
    });

    expect(meta.robots).toEqual({ index: false, follow: true });
    expect(meta.alternates).toEqual({ canonical: "/de/datenschutz" });
  });

  it("builds organization, breadcrumb, and article JSON-LD graphs", () => {
    const org = buildOrganizationJsonLd("it");
    expect(org["@graph"]).toHaveLength(3);
    expect(org["@graph"][0]?.name).toContain("ATLS");

    const bc = buildBreadcrumbJsonLd([
      { name: "Home", path: "/it" },
      { name: "Documenti", path: "/it/documenti" },
    ]);
    expect(bc.itemListElement).toHaveLength(2);
    expect(bc.itemListElement[1]?.position).toBe(2);

    const article = buildArticleJsonLd({
      locale: "de",
      title: "Regeln",
      description: "Regeln des Schwingens",
      path: "/de/schwingen/regeln",
      image: "/images/site/hero.webp",
      section: "Schwingen",
    });
    expect(article.inLanguage).toBe("de-CH");
    expect(article.headline).toBe("Regeln");
  });
});
