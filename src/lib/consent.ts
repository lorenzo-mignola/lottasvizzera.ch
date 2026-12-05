export const CONSENT_COOKIE_NAME = "cookie-consent";
export const LANG_COOKIE_NAME = "lottasvizzera_lang";
export const CONSENT_MAX_AGE_SECONDS = 100 * 24 * 60 * 60; // 100 giorni

export function readClientCookie(name: string): string | null {
  if (typeof document === "undefined") {
    return null;
  }
  const prefix = `${encodeURIComponent(name)}=`;
  const parts = document.cookie.split(";");
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

export function writeClientCookie(
  name: string,
  value: string,
  maxAgeSeconds = CONSENT_MAX_AGE_SECONDS,
): void {
  if (typeof document === "undefined") {
    return;
  }
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; path=/; max-age=${maxAgeSeconds}; SameSite=Lax`;
}

export function deleteClientCookie(name: string): void {
  if (typeof document === "undefined") {
    return;
  }
  document.cookie = `${encodeURIComponent(name)}=; path=/; max-age=0; SameSite=Lax`;
}
