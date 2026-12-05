import type { Metadata } from "next";
import { ArrowRight, FolderOpen } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerHero } from "@/components/editorial/page-hero";
import { SectionShell } from "@/components/layout/section-shell";
import { documentYears } from "@/content/documents";
import { getDictionary } from "@/content/ui";
import {
  buildAlternates,
  documentYearPath,
  routePath,
} from "@/lib/routes";
import { isLocale } from "@/types/locale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) {
    return {};
  }
  const dict = getDictionary(lang);
  return {
    title: dict.meta.documentsTitle,
    description: dict.meta.documentsDescription,
    alternates: buildAlternates(
      lang,
      routePath("it", "documents"),
      routePath("de", "documents"),
    ),
    openGraph: {
      locale: lang === "it"
        ? "it_CH"
        : "de_CH",
      title: dict.meta.documentsTitle,
      description: dict.meta.documentsDescription,
    },
  };
}

export default async function DocumentsIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { documents } = dict;

  return (
    <>
      <InnerHero
        label={documents.label}
        title={documents.title}
        lead={documents.lead}
      />

      <SectionShell surface="paper">
        <div className="space-y-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {documentYears.map(year => (
              <Link
                key={year}
                href={documentYearPath(lang, year)}
                className="m-card-link group flex items-center justify-between border border-border bg-card p-6"
              >
                <div className="space-y-1">
                  <p className="type-label text-muted-foreground">
                    {documents.yearPrefix}
                  </p>
                  <p className="font-serif text-3xl text-foreground tabular-nums group-hover:text-primary">
                    {year}
                  </p>
                </div>
                <ArrowRight
                  className="size-5 text-muted-foreground group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            ))}

            <Link
              href={routePath(lang, "documentsOthers")}
              className="m-card-link group flex items-center justify-between border border-border bg-secondary p-6 sm:col-span-2 lg:col-span-3"
            >
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center border border-border bg-card text-primary">
                  <FolderOpen className="size-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl text-foreground group-hover:text-primary">
                    {documents.othersTitle}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {documents.othersDescription}
                  </p>
                </div>
              </div>
              <ArrowRight
                className="size-5 shrink-0 text-muted-foreground group-hover:text-primary"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
