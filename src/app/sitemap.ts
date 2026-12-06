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

const SITE_LAST_MODIFIED = new Date("2026-12-06");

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
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>,
): MetadataRoute.Sitemap {
  const itUrl = `${SITE_URL}${itRelative}`;
  const deUrl = `${SITE_URL}${deRelative}`;
  const alternates = {
    languages: {
      "it-CH": itUrl,
      "de-CH": deUrl,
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

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const key of topLevelRoutes) {
    const priority = key === "home"
      ? 1
      : key === "schwingen" || key === "training"
        ? 0.9
        : key === "privacy"
          ? 0.3
          : 0.8;
    const changeFrequency
      = key === "home" || key === "events" || key === "training"
        ? "monthly"
        : key === "privacy"
          ? "yearly"
          : "monthly";
    entries.push(
      ...pairEntry(routePath("it", key), routePath("de", key), priority, changeFrequency),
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

  for (const year of documentYears) {
    entries.push(
      ...pairEntry(
        documentYearPath("it", year),
        documentYearPath("de", year),
        0.4,
        "yearly",
      ),
    );
  }

  return entries;
}
