import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { describe, expect, it } from "vitest";
import { documentFoldersByYear, documentYears } from "@/content/data/documents";
import { getAssociationPageContent } from "@/content/pages/association/get";
import { getContactsPageContent } from "@/content/pages/contacts/get";
import { getDocumentsPageContent } from "@/content/pages/documents/get";
import { getEventsPageContent } from "@/content/pages/events/get";
import { getHistoryPageContent } from "@/content/pages/history/get";
import { getHomePageContent } from "@/content/pages/home/get";
import { getMembershipPageContent } from "@/content/pages/membership/get";
import { getPartnersPageContent } from "@/content/pages/partners/get";
import { getPrivacyPageContent } from "@/content/pages/privacy/get";
import { getChapterMeta, schwingenChapters } from "@/content/pages/schwingen/chapters";
import {
  getFederationContent,
  getFestivalsContent,
  getOriginsContent,
  getRulesContent,
  getSchwingenPageContent,
  getTechniquesContent,
  getValuesContent,
} from "@/content/pages/schwingen/get";
import { getTrainingPageContent } from "@/content/pages/training/get";
import { getCommonContent } from "@/content/shared/common/get";
import { getEmbedsContent } from "@/content/shared/embeds/get";
import { getFooterContent } from "@/content/shared/footer/get";
import { getFormsContent } from "@/content/shared/forms/get";
import { getNavigationContent } from "@/content/shared/navigation/get";
import { getSystemContent } from "@/content/shared/system/get";
import { chapterKeys } from "@/lib/routes/definitions";
import { locales, localize } from "@/types/locale";

function walkTsFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkTsFiles(fullPath));
    }
    else if (entry.name.endsWith(".ts")) {
      files.push(fullPath);
    }
  }
  return files;
}

describe("content integrity", () => {
  it("verifies every referenced /images and /documents asset exists in public/", () => {
    const contentRoot = path.resolve(process.cwd(), "src/content");
    const publicRoot = path.resolve(process.cwd(), "public");
    const assetPattern = /["'`](\/(?:images|documents)\/[^"'`\s]+)["'`]/g;

    const missing: string[] = [];
    for (const file of walkTsFiles(contentRoot)) {
      const source = fs.readFileSync(file, "utf8");
      for (const match of source.matchAll(assetPattern)) {
        const assetPath = match[1];
        const diskPath = path.join(publicRoot, assetPath);
        if (!fs.existsSync(diskPath)) {
          missing.push(`${path.relative(process.cwd(), file)} -> ${assetPath}`);
        }
      }
    }

    expect(missing).toEqual([]);
  });

  it("provides chapter metadata for every chapterKey", () => {
    expect(schwingenChapters).toHaveLength(chapterKeys.length);
    for (const key of chapterKeys) {
      const meta = getChapterMeta(key);
      expect(meta, `Missing ChapterMeta for "${key}"`).toBeTruthy();
      for (const locale of locales) {
        expect(meta!.title[locale].trim().length).toBeGreaterThan(0);
        expect(meta!.seoTitle[locale].trim().length).toBeGreaterThan(0);
        expect(meta!.seoDescription[locale].trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("maps every document year to non-empty IT and DE Drive folder IDs", () => {
    for (const year of documentYears) {
      for (const locale of locales) {
        const folderId = documentFoldersByYear[year][locale];
        expect(folderId.trim().length, `Missing folder ID for ${year}/${locale}`).toBeGreaterThan(0);
      }
    }
  });

  it("resolves SEO metadata and page copy for all pages in both locales", () => {
    const getters = [
      getHomePageContent,
      getTrainingPageContent,
      getEventsPageContent,
      getAssociationPageContent,
      getHistoryPageContent,
      getPartnersPageContent,
      getDocumentsPageContent,
      getMembershipPageContent,
      getContactsPageContent,
      getPrivacyPageContent,
      getSchwingenPageContent,
    ];

    for (const getPage of getters) {
      for (const locale of locales) {
        const page = getPage(locale);
        expect(page.meta.title.trim().length).toBeGreaterThan(0);
        expect(page.meta.description.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("resolves non-empty shared content for all shared areas in both locales", () => {
    const sharedGetters = [
      ["common", getCommonContent],
      ["embeds", getEmbedsContent],
      ["footer", getFooterContent],
      ["forms", getFormsContent],
      ["navigation", getNavigationContent],
      ["system", getSystemContent],
    ] as const;

    function assertNonEmptyStrings(value: unknown, label: string): number {
      if (typeof value === "string") {
        expect(value.trim().length, `Empty string at ${label}`).toBeGreaterThan(0);
        return 1;
      }
      if (Array.isArray(value)) {
        expect(value.length, `Empty array at ${label}`).toBeGreaterThan(0);
        return value.reduce((sum, item, idx) => sum + assertNonEmptyStrings(item, `${label}[${idx}]`), 0);
      }
      if (value && typeof value === "object") {
        return Object.entries(value).reduce(
          (sum, [key, child]) => sum + assertNonEmptyStrings(child, `${label}.${key}`),
          0,
        );
      }
      return 0;
    }

    for (const [name, getShared] of sharedGetters) {
      for (const locale of locales) {
        const count = assertNonEmptyStrings(getShared(locale), `shared/${name}/${locale}`);
        expect(count, `No strings resolved for shared/${name}/${locale}`).toBeGreaterThan(0);
      }
    }
  });

  it("resolves non-empty content for all six Schwingen chapters in both locales", () => {
    const chapterGetters = [
      ["origins", getOriginsContent],
      ["rules", getRulesContent],
      ["techniques", getTechniquesContent],
      ["federation", getFederationContent],
      ["festivals", getFestivalsContent],
      ["values", getValuesContent],
    ] as const;

    for (const [name, getChapter] of chapterGetters) {
      for (const locale of locales) {
        const chapter = getChapter(locale);
        expect(chapter.intro.trim().length, `Empty intro for schwingen/${name}/${locale}`).toBeGreaterThan(0);
      }
    }
  });

  it("localizes nested LocalizedText structures without collapsing non-localized objects", () => {
    const input = {
      title: { it: "Ciao", de: "Hallo" },
      items: [
        {
          label: { it: "Uno", de: "Eins" },
          count: 1,
        },
      ],
      mixed: { it: "x", de: "y", extra: 42 },
    };

    const resolved = localize(input, "de");
    expect(resolved.title).toBe("Hallo");
    expect(resolved.items).toEqual([
      { label: "Eins", count: 1 },
    ]);
    expect(resolved.mixed).toEqual({ it: "x", de: "y", extra: 42 });
  });
});
