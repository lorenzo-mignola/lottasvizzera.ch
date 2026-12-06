import type { NextRequest } from "next/server";
import type { Locale } from "@/types/locale";
import { NextResponse } from "next/server";
import { LANG_COOKIE_NAME } from "@/lib/consent";
import {
  documentYearPath,
  resolveCanonicalRedirect,
  resolveInternalRewrite,
  routePath,
} from "@/lib/routes";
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

function redirectLegacyPages(req: NextRequest): NextResponse | null {
  const { pathname } = req.nextUrl;
  if (!pathname.startsWith("/pages")) {
    return null;
  }

  // Deterministic permanent redirect to canonical default locale (matches x-default: /it)
  const locale = defaultLocale;
  const parts = pathname.split("/").filter(Boolean); // ["pages", ...]
  const section = parts[1];

  let target: string | null = null;
  if (section === "history") {
    target = routePath(locale, "history");
  }
  else if (section === "training") {
    target = routePath(locale, "training");
  }
  else if (section === "mat") {
    target = routePath(locale, "events");
  }
  else if (section === "contacts") {
    target = routePath(locale, "contacts");
  }
  else if (section === "about") {
    target = routePath(locale, "association");
  }
  else if (section === "join") {
    target = routePath(locale, "membership");
  }
  else if (section === "partners") {
    target = routePath(locale, "partners");
  }
  else if (section === "lotta") {
    target = routePath(locale, "schwingen");
  }
  else if (section === "documents") {
    if (parts[2] === "others") {
      target = routePath(locale, "documentsOthers");
    }
    else if (parts[2] && /^\d{4}$/.test(parts[2])) {
      target = documentYearPath(locale, parts[2]);
    }
    else {
      target = routePath(locale, "documents");
    }
  }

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
