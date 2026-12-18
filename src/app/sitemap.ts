import type { MetadataRoute } from "next";
import type { RouteKey } from "@/lib/routes/definitions";
import { chapterKeys, SITE_URL } from "@/lib/routes/definitions";
import { chapterPath, routePath } from "@/lib/routes/helpers";
import { CONTENT_LAST_MODIFIED_ISO } from "@/lib/seo/page-json-ld";

const SITE_LAST_MODIFIED = new Date(CONTENT_LAST_MODIFIED_ISO);

const topLevelRoutes: RouteKey[] = [
  "home",
  "schwingen",
  "schwingenGlossary",
  "training",
  "events",
  "association",
  "history",
  "partners",
  "documents",
  "membership",
  "contacts",
  "privacy",
];

function pairEntry(
  itRelative: string,
  deRelative: string,
  priority: number,
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>,
): MetadataRoute.Sitemap {
  const itUrl = `${SITE_URL}${itRelative}`;
  const deUrl = `${SITE_URL}${deRelative}`;
  const alternates = {
    languages: {
      "it-CH": itUrl,
      "it": itUrl,
      "de-CH": deUrl,
      "de": deUrl,
      "x-default": itUrl,
    },
  };

  return [
    {
      url: itUrl,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency,
      priority,
      alternates,
    },
    {
      url: deUrl,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency,
      priority,
      alternates,
    },
  ];
}

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

const ROUTE_PRIORITY: Partial<Record<RouteKey, number>> = {
  home: 1,
  schwingen: 0.9,
  schwingenGlossary: 0.75,
  training: 0.9,
  privacy: 0.3,
};

function getRoutePriority(key: RouteKey): number {
  return ROUTE_PRIORITY[key] ?? 0.8;
}

function getRouteChangeFrequency(key: RouteKey): ChangeFrequency {
  return key === "privacy"
    ? "yearly"
    : "monthly";
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const key of topLevelRoutes) {
    entries.push(
      ...pairEntry(
        routePath("it", key),
        routePath("de", key),
        getRoutePriority(key),
        getRouteChangeFrequency(key),
      ),
    );
  }

  for (const chapter of chapterKeys) {
    entries.push(
      ...pairEntry(
        chapterPath("it", chapter),
        chapterPath("de", chapter),
        0.85,
        "monthly",
      ),
    );
  }

  return entries;
}
