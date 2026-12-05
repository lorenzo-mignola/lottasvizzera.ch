"use client";

import { createContext, use } from "react";

export interface ConsentContextValue {
  hasConsent: boolean;
  grantConsent: () => void;
  revokeConsent: () => void;
}

export const ConsentContext = createContext<ConsentContextValue | null>(null);

export function useExternalConsent(): ConsentContextValue {
  const ctx = use(ConsentContext);
  if (!ctx) {
    throw new Error("useExternalConsent must be used within ConsentProvider");
  }
  return ctx;
}
