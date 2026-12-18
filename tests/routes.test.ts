import { describe, expect, it } from "vitest";
import {
  buildAlternates,
  chapterPath,
  documentYearPath,
  getChapterKeyFromSlug,
  resolveCanonicalRedirect,
  resolveInternalRewrite,
  routePath,
  switchLocalePath,
} from "@/lib/routes/helpers";

describe("localized routing helpers", () => {
  it("builds localized top-level, chapter, and document year paths", () => {
    expect(routePath("it", "home")).toBe("/it");
    expect(routePath("de", "home")).toBe("/de");
    expect(routePath("it", "training")).toBe("/it/allenamenti");
    expect(routePath("de", "training")).toBe("/de/training");
    expect(routePath("it", "schwingenGlossary")).toBe("/it/lotta-svizzera/glossario");
    expect(routePath("de", "schwingenGlossary")).toBe("/de/schwingen/glossar");
    expect(chapterPath("it", "techniques")).toBe("/it/lotta-svizzera/prese");
    expect(chapterPath("de", "techniques")).toBe("/de/schwingen/griffe");
    expect(documentYearPath("it", "2026")).toBe("/it/documenti/2026");
    expect(documentYearPath("de", "2026")).toBe("/de/dokumente/2026");
  });

  it("resolves chapter keys from localized slugs and internal keys", () => {
    expect(getChapterKeyFromSlug("it", "regole")).toBe("rules");
    expect(getChapterKeyFromSlug("de", "regeln")).toBe("rules");
    expect(getChapterKeyFromSlug("it", "rules")).toBe("rules");
    expect(getChapterKeyFromSlug("it", "unknown")).toBeNull();
  });

  it("redirects internal App Router paths to canonical localized paths", () => {
    expect(resolveCanonicalRedirect("it", ["training"])).toBe("/it/allenamenti");
    expect(resolveCanonicalRedirect("de", ["training"])).toBeNull();
    expect(resolveCanonicalRedirect("it", ["schwingen", "origins"])).toBe("/it/lotta-svizzera/origini");
    expect(resolveCanonicalRedirect("de", ["schwingen", "origins"])).toBe("/de/schwingen/ursprung");
    expect(resolveCanonicalRedirect("it", ["documents", "2025"])).toBe("/it/documenti/2025");
    expect(resolveCanonicalRedirect("de", ["documents", "others"])).toBe("/de/dokumente/weitere");
    expect(resolveCanonicalRedirect("it", ["schwingen", "glossary"])).toBe("/it/lotta-svizzera/glossario");
    expect(resolveCanonicalRedirect("de", ["schwingen", "glossary"])).toBe("/de/schwingen/glossar");
    expect(resolveCanonicalRedirect("it", ["lotta-svizzera", "origini"])).toBeNull();
  });

  it("rewrites localized public URLs to internal App Router paths", () => {
    expect(resolveInternalRewrite("it", ["allenamenti"])).toBe("/it/training");
    expect(resolveInternalRewrite("de", ["training"])).toBeNull();
    expect(resolveInternalRewrite("it", ["lotta-svizzera", "regole"])).toBe("/it/schwingen/rules");
    expect(resolveInternalRewrite("de", ["schwingen", "griffe"])).toBe("/de/schwingen/techniques");
    expect(resolveInternalRewrite("it", ["documenti", "altri"])).toBe("/it/documents/others");
    expect(resolveInternalRewrite("it", ["lotta-svizzera", "glossario"])).toBe("/it/schwingen/glossary");
    expect(resolveInternalRewrite("de", ["schwingen", "glossar"])).toBe("/de/schwingen/glossary");
    expect(resolveInternalRewrite("de", ["dokumente", "2024"])).toBe("/de/documents/2024");
  });

  it("switches locale while preserving pages, chapters, and document years", () => {
    expect(switchLocalePath("/it", "de")).toBe("/de");
    expect(switchLocalePath("/it/allenamenti", "de")).toBe("/de/training");
    expect(switchLocalePath("/de/anlaesse", "it")).toBe("/it/eventi");
    expect(switchLocalePath("/it/lotta-svizzera/prese", "de")).toBe("/de/schwingen/griffe");
    expect(switchLocalePath("/de/dokumente/2025", "it")).toBe("/it/documenti/2025");
    expect(switchLocalePath("/it/documenti/altri", "de")).toBe("/de/dokumente/weitere");
    expect(switchLocalePath("/it/lotta-svizzera/glossario", "de")).toBe("/de/schwingen/glossar");
    expect(switchLocalePath("/de/schwingen/glossar", "it")).toBe("/it/lotta-svizzera/glossario");
    expect(switchLocalePath("/it/non-existent", "de")).toBe("/de");
  });

  it("builds hreflang alternates with Swiss locales and x-default", () => {
    const alternates = buildAlternates("de", "/it/eventi", "/de/anlaesse");
    expect(alternates?.canonical).toBe("/de/anlaesse");
    expect(alternates?.languages).toEqual({
      "it-CH": "/it/eventi",
      "it": "/it/eventi",
      "de-CH": "/de/anlaesse",
      "de": "/de/anlaesse",
      "x-default": "/it/eventi",
    });
  });
});
