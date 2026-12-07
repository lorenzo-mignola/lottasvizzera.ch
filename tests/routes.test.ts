import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildAlternates,
  chapterPath,
  documentYearPath,
  getChapterKeyFromSlug,
  resolveCanonicalRedirect,
  resolveInternalRewrite,
  routePath,
  switchLocalePath,
} from "@/lib/routes";

describe("localized routing helpers", () => {
  it("builds localized top-level, chapter, and document year paths", () => {
    assert.equal(routePath("it", "home"), "/it");
    assert.equal(routePath("de", "home"), "/de");
    assert.equal(routePath("it", "training"), "/it/allenamenti");
    assert.equal(routePath("de", "training"), "/de/training");
    assert.equal(chapterPath("it", "techniques"), "/it/lotta-svizzera/prese");
    assert.equal(chapterPath("de", "techniques"), "/de/schwingen/griffe");
    assert.equal(documentYearPath("it", "2026"), "/it/documenti/2026");
    assert.equal(documentYearPath("de", "2026"), "/de/dokumente/2026");
  });

  it("resolves chapter keys from localized slugs and internal keys", () => {
    assert.equal(getChapterKeyFromSlug("it", "regole"), "rules");
    assert.equal(getChapterKeyFromSlug("de", "regeln"), "rules");
    assert.equal(getChapterKeyFromSlug("it", "rules"), "rules");
    assert.equal(getChapterKeyFromSlug("it", "unknown"), null);
  });

  it("redirects internal App Router paths to canonical localized paths", () => {
    assert.equal(resolveCanonicalRedirect("it", ["training"]), "/it/allenamenti");
    assert.equal(resolveCanonicalRedirect("de", ["training"]), null);
    assert.equal(resolveCanonicalRedirect("it", ["schwingen", "origins"]), "/it/lotta-svizzera/origini");
    assert.equal(resolveCanonicalRedirect("de", ["schwingen", "origins"]), "/de/schwingen/ursprung");
    assert.equal(resolveCanonicalRedirect("it", ["documents", "2025"]), "/it/documenti/2025");
    assert.equal(resolveCanonicalRedirect("de", ["documents", "others"]), "/de/dokumente/weitere");
    assert.equal(resolveCanonicalRedirect("it", ["lotta-svizzera", "origini"]), null);
  });

  it("rewrites localized public URLs to internal App Router paths", () => {
    assert.equal(resolveInternalRewrite("it", ["allenamenti"]), "/it/training");
    assert.equal(resolveInternalRewrite("de", ["training"]), null);
    assert.equal(resolveInternalRewrite("it", ["lotta-svizzera", "regole"]), "/it/schwingen/rules");
    assert.equal(resolveInternalRewrite("de", ["schwingen", "griffe"]), "/de/schwingen/techniques");
    assert.equal(resolveInternalRewrite("it", ["documenti", "altri"]), "/it/documents/others");
    assert.equal(resolveInternalRewrite("de", ["dokumente", "2024"]), "/de/documents/2024");
  });

  it("switches locale while preserving pages, chapters, and document years", () => {
    assert.equal(switchLocalePath("/it", "de"), "/de");
    assert.equal(switchLocalePath("/it/allenamenti", "de"), "/de/training");
    assert.equal(switchLocalePath("/de/anlaesse", "it"), "/it/eventi");
    assert.equal(switchLocalePath("/it/lotta-svizzera/prese", "de"), "/de/schwingen/griffe");
    assert.equal(switchLocalePath("/de/dokumente/2025", "it"), "/it/documenti/2025");
    assert.equal(switchLocalePath("/it/documenti/altri", "de"), "/de/dokumente/weitere");
    assert.equal(switchLocalePath("/it/non-existent", "de"), "/de");
  });

  it("builds hreflang alternates with Swiss locales and x-default", () => {
    const alternates = buildAlternates("de", "/it/eventi", "/de/anlaesse");
    assert.equal(alternates?.canonical, "/de/anlaesse");
    assert.deepEqual(alternates?.languages, {
      "it-CH": "/it/eventi",
      "it": "/it/eventi",
      "de-CH": "/de/anlaesse",
      "de": "/de/anlaesse",
      "x-default": "/it/eventi",
    });
  });
});
