"use client";

import type { ReactNode } from "react";
import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
  CONSENT_COOKIE_NAME,
  deleteClientCookie,
  readClientCookie,
  writeClientCookie,
} from "@/lib/consent";
import { ConsentContext } from "./consent-context";

const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function notify() {
  for (const listener of listeners) {
    listener();
  }
}

function getClientSnapshot(): boolean {
  return readClientCookie(CONSENT_COOKIE_NAME) === "true";
}

function getServerSnapshot(): boolean {
  return false;
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const hasConsent = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  const grantConsent = useCallback(() => {
    writeClientCookie(CONSENT_COOKIE_NAME, "true");
    notify();
  }, []);

  const revokeConsent = useCallback(() => {
    deleteClientCookie(CONSENT_COOKIE_NAME);
    notify();
  }, []);

  const value = useMemo(
    () => ({ hasConsent, grantConsent, revokeConsent }),
    [hasConsent, grantConsent, revokeConsent],
  );

  return <ConsentContext value={value}>{children}</ConsentContext>;
}
