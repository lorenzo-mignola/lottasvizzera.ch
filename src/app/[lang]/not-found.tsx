"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { getSystemContent } from "@/content/shared/system/get";
import { routePath } from "@/lib/routes/helpers";
import { defaultLocale, isLocale } from "@/types/locale";

export default function LocaleNotFoundPage() {
  const params = useParams();
  const rawLang = typeof params?.lang === "string"
    ? params.lang
    : defaultLocale;
  const locale = isLocale(rawLang)
    ? rawLang
    : defaultLocale;
  const { notFound } = getSystemContent(locale);

  return (
    <section className="flex min-h-[70svh] items-center bg-background pt-32 pb-20">
      <div className="wrap">
        <div className="flex max-w-2xl flex-col gap-6">
          <p className="type-label text-primary">404</p>
          <h1 className="type-hero text-foreground">{notFound.title}</h1>
          <p className="type-lead max-w-[62ch] text-foreground">
            {notFound.body}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              nativeButton={false}
              render={<Link href={routePath(locale, "home")} />}
            >
              {notFound.backHome}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
