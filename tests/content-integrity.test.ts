import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { describe, it } from "node:test";
import { documentFoldersByYear, documentYears } from "@/content/data/documents";
import { getAssociationPageContent } from "@/content/pages/association";
import { getContactsPageContent } from "@/content/pages/contacts";
import { getDocumentsPageContent } from "@/content/pages/documents";
import { getEventsPageContent } from "@/content/pages/events";
import { getHistoryPageContent } from "@/content/pages/history";
import { getHomePageContent } from "@/content/pages/home";
import { getMembershipPageContent } from "@/content/pages/membership";
import { getPartnersPageContent } from "@/content/pages/partners";
import { getPrivacyPageContent } from "@/content/pages/privacy";
import { getSchwingenPageContent } from "@/content/pages/schwingen";
import { getChapterMeta, schwingenChapters } from "@/content/pages/schwingen/chapters";
import { getTrainingPageContent } from "@/content/pages/training";
import { chapterKeys } from "@/lib/routes";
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

    assert.deepEqual(missing, [], `Missing assets:\n${missing.join("\n")}`);
  });

  it("provides chapter metadata for every chapterKey", () => {
    assert.equal(schwingenChapters.length, chapterKeys.length);
    for (const key of chapterKeys) {
      const meta = getChapterMeta(key);
      assert.ok(meta, `Missing ChapterMeta for "${key}"`);
      for (const locale of locales) {
        assert.ok(meta.title[locale].trim().length > 0);
        assert.ok(meta.seoTitle[locale].trim().length > 0);
        assert.ok(meta.seoDescription[locale].trim().length > 0);
      }
    }
  });

  it("maps every document year to non-empty IT and DE Drive folder IDs", () => {
    for (const year of documentYears) {
      for (const locale of locales) {
        const folderId = documentFoldersByYear[year][locale];
        assert.ok(folderId.trim().length > 0, `Missing folder ID for ${year}/${locale}`);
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
        assert.ok(page.meta.title.trim().length > 0);
        assert.ok(page.meta.description.trim().length > 0);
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
    assert.equal(resolved.title, "Hallo");
    assert.deepEqual(resolved.items, [
      { label: "Eins", count: 1 },
    ]);
    assert.deepEqual(resolved.mixed, { it: "x", de: "y", extra: 42 });
  });
});
