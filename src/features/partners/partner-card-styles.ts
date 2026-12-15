import type { PartnerItem } from "@/content/data/partners";

export type PartnerVariant = "full" | "compact";

export const surfaceBg: Record<PartnerItem["logoSurface"], string> = {
  dark: "bg-foreground",
  white: "bg-white",
};

export const mainStyles: Record<PartnerVariant, {
  card: string;
  logoBox: string;
  logo: string;
  body: string;
  desc: string;
}> = {
  full: {
    card: "m-card-link group grid overflow-hidden border border-foreground/25 bg-card lg:grid-cols-12",
    logoBox: "flex min-h-52 items-center justify-center border-b border-border p-10 lg:col-span-5 lg:min-h-64 lg:border-r lg:border-b-0",
    logo: "h-32 w-auto object-contain sm:h-40",
    body: "flex flex-col justify-center gap-4 p-7 sm:p-10 lg:col-span-7",
    desc: "type-lead max-w-[62ch] text-foreground",
  },
  compact: {
    card: "m-card-link group grid overflow-hidden border border-foreground/30 bg-card lg:grid-cols-12",
    logoBox: "flex min-h-44 items-center justify-center border-b border-border p-8 lg:col-span-4 lg:min-h-52 lg:border-r lg:border-b-0",
    logo: "h-28 w-auto object-contain sm:h-36",
    body: "flex flex-col justify-center gap-3 p-6 sm:p-8 lg:col-span-8",
    desc: "type-body max-w-[62ch] text-foreground",
  },
};

export const supporterStyles: Record<PartnerVariant, {
  card: string;
  logoBox: string;
  logo: string;
  body: string;
  title: string;
  desc: string;
}> = {
  full: {
    card: "m-card-link group flex flex-col gap-5 border border-border bg-card p-5 sm:flex-row sm:items-center",
    logoBox: "flex h-20 w-full shrink-0 items-center justify-center border border-border/60 p-2.5 sm:w-40",
    logo: "max-h-14 w-auto object-contain",
    body: "flex min-w-0 flex-1 flex-col gap-1",
    title: "font-serif text-xl leading-snug text-foreground group-hover:text-primary",
    desc: "type-body text-foreground",
  },
  compact: {
    card: "m-card-link group flex items-center gap-4 border border-border bg-card p-3.5",
    logoBox: "flex h-14 w-28 shrink-0 items-center justify-center border border-border/60 p-1.5 sm:w-32",
    logo: "max-h-10 w-auto object-contain",
    body: "flex min-w-0 flex-1 flex-col gap-0.5",
    title: "font-serif text-lg leading-snug text-foreground group-hover:text-primary",
    desc: "type-small text-muted-foreground",
  },
};
