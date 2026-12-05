import type { MetadataRoute } from "next";
import type { RouteKey } from "@/lib/routes";
import { documentYears } from "@/content/documents";
import {
  chapterKeys,
  chapterPath,
  documentYearPath,
  routePath,
  SITE_URL,
} from "@/lib/routes";

const topLevelRoutes: RouteKey[] = [
  "home",
  "schwingen",
  "training",
  "events",
  "association",
  "history",
  "partners",
  "documents",
  "documentsOthers",
  "membership",
  "contacts",
  "privacy",
];

function pairEntry(
  itRelative: string,
  deRelative: string,
  priority: number,
): MetadataRoute.Sitemap {
  const itUrl = `${SITE_URL}${itRelative}`;
  const deUrl = `${SITE_URL}${deRelative}`;
  const alternates = {
    languages: {
      "it-CH": itUrl,
      "de-CH": deUrl,
    },
  };

  return [
    { url: itUrl, priority, alternates },
    { url: deUrl, priority, alternates },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const key of topLevelRoutes) {
    const priority = key === "home"
      ? 1
      : key === "schwingen"
        ? 0.9
        : 0.8;
    entries.push(
      ...pairEntry(routePath("it", key), routePath("de", key), priority),
    );
  }

  for (const chapter of chapterKeys) {
    entries.push(
      ...pairEntry(chapterPath("it", chapter), chapterPath("de", chapter), 0.85),
    );
  }

  for (const year of documentYears) {
    entries.push(
      ...pairEntry(
        documentYearPath("it", year),
        documentYearPath("de", year),
        0.5,
      ),
    );
  }

  return entries;
}
