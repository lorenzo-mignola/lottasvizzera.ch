"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/content/ui";
import { routePath } from "@/lib/routes";
import { defaultLocale, isLocale } from "@/types/locale";

export default function LocaleErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams();
  const rawLang = typeof params?.lang === "string"
    ? params.lang
    : defaultLocale;
  const locale = isLocale(rawLang)
    ? rawLang
    : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <section className="flex min-h-[70svh] items-center bg-background pt-32 pb-20">
      <div className="wrap">
        <div className="flex max-w-2xl flex-col gap-6">
          <p className="type-label text-primary">
            {locale === "it"
              ? "ATLS"
              : "TKSV"}
          </p>
          <h1 className="type-hero text-foreground">{dict.errorPage.title}</h1>
          <p className="type-lead max-w-[62ch] text-foreground">
            {dict.errorPage.body}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button type="button" onClick={reset}>
              {dict.errorPage.retry}
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href={routePath(locale, "home")} />}
            >
              {dict.errorPage.backHome}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
