export const LANG_COOKIE_NAME = "lottasvizzera_lang";
const DEFAULT_MAX_AGE_SECONDS = 100 * 24 * 60 * 60; // 100 giorni

export function writeClientCookie(
  name: string,
  value: string,
  maxAgeSeconds = DEFAULT_MAX_AGE_SECONDS,
): void {
  if (typeof document === "undefined") {
    return;
  }
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; path=/; max-age=${maxAgeSeconds}; SameSite=Lax`;
}
