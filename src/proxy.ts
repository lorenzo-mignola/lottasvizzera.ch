import type { NextRequest } from "next/server";
import type { RouteKey } from "@/lib/routes/definitions";
import type { Locale } from "@/types/locale";
import { NextResponse } from "next/server";
import { LANG_COOKIE_NAME } from "@/lib/consent";
import {
  documentYearPath,
  resolveCanonicalRedirect,
  resolveInternalRewrite,
  routePath,
} from "@/lib/routes/helpers";
import { defaultLocale, isLocale } from "@/types/locale";

function matchAcceptLanguage(header: string | null): Locale | null {
  if (!header) {
    return null;
  }

  const candidates = header
    .split(",")
    .map((part) => {
      const [rawTag, ...params] = part.trim().split(";");
      const primary = rawTag.trim().toLowerCase().split("-")[0];
      const qParam = params.find(p => p.trim().startsWith("q="));
      const q = qParam
        ? Number.parseFloat(qParam.trim().slice(2))
        : 1;
      return {
        primary,
        q: Number.isFinite(q)
          ? q
          : 0,
      };
    })
    .filter(item => item.q > 0)
    .sort((a, b) => b.q - a.q);

  for (const item of candidates) {
    if (isLocale(item.primary)) {
      return item.primary;
    }
  }

  return null;
}

export const config = {
  matcher: [
    "/((?!api|_next|images|documents|favicon.ico|icon.png|apple-icon.png|sitemap.xml|robots.txt|design-system).*)",
  ],
};

function detectLocale(req: NextRequest): Locale {
  const queryLang = req.nextUrl.searchParams.get("lang");
  if (queryLang && isLocale(queryLang)) {
    return queryLang;
  }

  const cookieVal = req.cookies.get(LANG_COOKIE_NAME)?.value;
  if (cookieVal && isLocale(cookieVal)) {
    return cookieVal;
  }

  const headerLang = matchAcceptLanguage(req.headers.get("Accept-Language"));
  if (headerLang) {
    return headerLang;
  }

  return defaultLocale;
}

const LEGACY_SECTION_ROUTES: Record<string, RouteKey> = {
  history: "history",
  training: "training",
  mat: "events",
  contacts: "contacts",
  about: "association",
  join: "membership",
  partners: "partners",
  lotta: "schwingen",
};

function resolveLegacyDocumentsTarget(locale: Locale, subpage?: string): string {
  if (subpage === "others") {
    return routePath(locale, "documentsOthers");
  }
  if (subpage && /^\d{4}$/.test(subpage)) {
    return documentYearPath(locale, subpage);
  }
  return routePath(locale, "documents");
}

function redirectLegacyPages(req: NextRequest): NextResponse | null {
  const { pathname } = req.nextUrl;
  if (!pathname.startsWith("/pages")) {
    return null;
  }

  // Deterministic permanent redirect to canonical default locale (matches x-default: /it)
  const locale = defaultLocale;
  const parts = pathname.split("/").filter(Boolean); // ["pages", ...]
  const section = parts[1];
  if (!section) {
    return null;
  }

  const target = section === "documents"
    ? resolveLegacyDocumentsTarget(locale, parts[2])
    : section in LEGACY_SECTION_ROUTES
      ? routePath(locale, LEGACY_SECTION_ROUTES[section])
      : null;

  if (!target) {
    return null;
  }

  return NextResponse.redirect(new URL(target, req.url), 308);
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 1. Legacy /pages/* permanent redirects (308)
  const legacyRedirect = redirectLegacyPages(req);
  if (legacyRedirect) {
    return legacyRedirect;
  }

  // 2. Root / redirects to detected locale (/it or /de)
  if (pathname === "/") {
    const locale = detectLocale(req);
    const res = NextResponse.redirect(new URL(`/${locale}`, req.url), 307);
    res.headers.set("Vary", "Accept-Language, Cookie");
    return res;
  }

  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];

  // 3. Paths starting with /it or /de:
  //    a) redirect non-canonical internal paths (e.g. /it/training -> /it/allenamenti) with 308
  //    b) rewrite localized public slugs to internal App Router paths
  //    c) attach HTTP Content-Language header for crawlers (Bing, Google, proxies)
  if (first && isLocale(first)) {
    const rest = segments.slice(1);
    const canonicalTarget = resolveCanonicalRedirect(first, rest);
    if (canonicalTarget) {
      const url = req.nextUrl.clone();
      url.pathname = canonicalTarget;
      return NextResponse.redirect(url, 308);
    }

    const contentLanguage = first === "de"
      ? "de-CH"
      : "it-CH";
    const rewriteTarget = resolveInternalRewrite(first, rest);
    if (rewriteTarget) {
      const url = req.nextUrl.clone();
      url.pathname = rewriteTarget;
      const res = NextResponse.rewrite(url);
      res.headers.set("Content-Language", contentLanguage);
      return res;
    }
    const res = NextResponse.next();
    res.headers.set("Content-Language", contentLanguage);
    return res;
  }

  return NextResponse.next();
}
