import type { Metadata } from "next";
import type { ChapterKey } from "@/lib/routes";
import type { Locale } from "@/types/locale";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerHero } from "@/components/editorial/page-hero";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { TimelineList } from "@/components/editorial/timeline-list";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { ChapterNav } from "@/components/schwingen/chapter-nav";
import { ChapterPager } from "@/components/schwingen/chapter-pager";
import { RegionGrid } from "@/components/schwingen/region-grid";
import { ScoreTable } from "@/components/schwingen/score-table";
import { TechniqueSequence } from "@/components/schwingen/technique-sequence";
import { JsonLd } from "@/components/seo/json-ld";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { clubInfo } from "@/content/club";
import { schwingenChapters } from "@/content/schwingen/chapters";
import { federationContent } from "@/content/schwingen/federation";
import { festivalsContent } from "@/content/schwingen/festivals";
import { originsContent } from "@/content/schwingen/origins";
import { rulesContent } from "@/content/schwingen/rules";
import { techniquesContent } from "@/content/schwingen/techniques";
import { valuesContent } from "@/content/schwingen/values";
import { getDictionary } from "@/content/ui";
import {
  chapterKeys,
  chapterPath,
  getChapterKeyFromSlug,
  routePath,
} from "@/lib/routes";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { isLocale, locales } from "@/types/locale";

export function generateStaticParams() {
  const result: Array<{ lang: Locale; chapter: ChapterKey }> = [];
  for (const lang of locales) {
    for (const chapter of chapterKeys) {
      result.push({ lang, chapter });
    }
  }
  return result;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; chapter: string }>;
}): Promise<Metadata> {
  const { lang, chapter } = await params;
  if (!isLocale(lang)) {
    return {};
  }
  const key = getChapterKeyFromSlug(lang, chapter);
  if (!key) {
    return {};
  }
  const meta = schwingenChapters.find(c => c.key === key);
  if (!meta) {
    return {};
  }
  return buildPageMetadata({
    locale: lang,
    title: meta.seoTitle[lang],
    description: meta.seoDescription[lang],
    itPath: chapterPath("it", key),
    dePath: chapterPath("de", key),
    type: "article",
    image: {
      url: meta.coverImage,
      alt: meta.coverAlt[lang],
    },
  });
}

function OriginsChapter({ locale }: { locale: Locale }) {
  const rows = originsContent.milestones.map((m, idx) => ({
    id: `origin-${idx}`,
    year: m.year[locale],
    title: m.title[locale],
    paragraphs: m.body.map(b => b[locale]),
    image: m.image,
    imageAlt: m.imageAlt[locale],
  }));

  return (
    <>
      <SectionShell surface="paper">
        <TimelineList items={rows} />
      </SectionShell>

      <SectionShell surface="sand">
        <div className="space-y-10">
          <SectionHeader
            label={originsContent.otherSports.label[locale]}
            title={originsContent.otherSports.title[locale]}
          />
          <div className="grid gap-8 md:grid-cols-2">
            {originsContent.otherSports.items.map(item => (
              <Card key={item.image} className="overflow-hidden p-0">
                <PhotoFrame
                  src={item.image}
                  alt={item.imageAlt[locale]}
                  ratio="3/2"
                  sizes="(min-width: 768px) 48vw, 100vw"
                />
                <div className="space-y-2 p-6">
                  <h3 className="type-h3 text-foreground">{item.title[locale]}</h3>
                  <p className="type-body text-foreground/90">
                    {item.body[locale]}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </SectionShell>
    </>
  );
}

function RulesChapter({ locale }: { locale: Locale }) {
  return (
    <>
      <SectionShell surface="paper">
        <div className="grid gap-8 md:grid-cols-2">
          {rulesContent.basics.map((item, idx) => (
            <Card key={item.image} className="overflow-hidden p-0">
              <PhotoFrame
                src={item.image}
                alt={item.imageAlt[locale]}
                ratio="3/2"
                priority={idx < 2}
                sizes="(min-width: 768px) 48vw, 100vw"
              />
              <div className="space-y-2 p-6">
                <p className="type-label text-primary">{item.label[locale]}</p>
                <h2 className="type-h3 text-foreground">{item.title[locale]}</h2>
                <p className="type-body text-foreground/90">
                  {item.body[locale]}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="space-y-10">
          <SectionHeader
            label={rulesContent.startingGrip.label[locale]}
            title={rulesContent.startingGrip.title[locale]}
          />
          <ol className="grid gap-8 md:grid-cols-3">
            {rulesContent.startingGrip.steps.map(step => (
              <li key={step.step} className="space-y-4">
                <PhotoFrame
                  src={step.image}
                  alt={step.imageAlt[locale]}
                  ratio="4/3"
                  sizes="(min-width: 768px) 32vw, 100vw"
                />
                <div className="space-y-1.5">
                  <p className="type-label text-primary tabular-nums">
                    {step.step}
                    {" · "}
                    {step.title[locale]}
                  </p>
                  <p className="type-body text-foreground/90">
                    {step.body[locale]}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </SectionShell>

      <SectionShell surface="paper">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <SectionHeader
              label={rulesContent.bout.label[locale]}
              title={rulesContent.bout.title[locale]}
              lead={rulesContent.bout.intro[locale]}
            />
            <ul className="space-y-3 type-body text-foreground/90">
              {rulesContent.bout.stopReasons.map(reason => (
                <li key={reason.it} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-primary" />
                  <span>{reason[locale]}</span>
                </li>
              ))}
            </ul>
            <p className="border-l-2 border-primary pl-4 type-body text-foreground">
              {rulesContent.bout.closingNote[locale]}
            </p>
          </div>

          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <p className="type-label text-muted-foreground">
                {rulesContent.scoring.label[locale]}
              </p>
              <h2 className="type-h2 text-foreground">
                {rulesContent.scoring.title[locale]}
              </h2>
              <p className="type-body max-w-[62ch] text-foreground/90">
                {rulesContent.scoring.legend[locale]}
              </p>
            </div>
            <ScoreTable
              rows={rulesContent.scoring.rows}
              locale={locale}
              columns={{
                score: rulesContent.scoring.columns.score[locale],
                result: rulesContent.scoring.columns.result[locale],
                description: rulesContent.scoring.columns.description[locale],
              }}
            />
            <div className="border border-border bg-secondary p-5">
              <p className="font-serif text-xl text-foreground">
                {rulesContent.scoring.penaltyTitle[locale]}
              </p>
              <p className="mt-1.5 type-body text-foreground/90">
                {rulesContent.scoring.penaltyBody[locale]}
              </p>
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="space-y-10">
          <SectionHeader
            label={rulesContent.backContact.label[locale]}
            title={rulesContent.backContact.title[locale]}
            lead={rulesContent.backContact.body[locale]}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {rulesContent.backContact.items.map(item => (
              <Card key={item.image} className="overflow-hidden p-0">
                <div className="relative aspect-square w-full bg-white">
                  <Image
                    src={item.image}
                    alt={item.label[locale]}
                    fill
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                    className="object-contain p-3"
                  />
                </div>
                <p className="border-t border-border px-4 py-3 text-base font-medium text-foreground">
                  {item.label[locale]}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </SectionShell>
    </>
  );
}

function TechniquesChapter({
  locale,
  sequencesHeading,
}: {
  locale: Locale;
  sequencesHeading: string;
}) {
  return (
    <>
      <SectionShell surface="paper">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="type-h2 text-foreground">
              {techniquesContent.overviewHeading[locale]}
            </h2>
            {techniquesContent.overviewParagraphs.map(p => (
              <p key={p.it} className="type-body max-w-[62ch] text-foreground/90">
                {p[locale]}
              </p>
            ))}
          </div>

          <dl className="divide-y divide-border border-t border-b border-border lg:col-span-5">
            {techniquesContent.pillars.map(pillar => (
              <div key={pillar.label.it} className="space-y-1 py-5">
                <dt className="type-label text-primary">
                  {pillar.label[locale]}
                </dt>
                <dd className="font-serif text-xl text-foreground">
                  {pillar.value[locale]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="space-y-12">
          <SectionHeader title={sequencesHeading} />
          {techniquesContent.sequences.map(seq => (
            <TechniqueSequence key={seq.id} sequence={seq} locale={locale} />
          ))}
        </div>
      </SectionShell>

      <SectionShell surface="paper">
        <div className="space-y-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-6">
              <h2 className="type-h2 text-foreground">
                {techniquesContent.gripChange.title[locale]}
              </h2>
              {techniquesContent.gripChange.paragraphs.map(p => (
                <p key={p.it} className="type-body max-w-[62ch] text-foreground/90">
                  {p[locale]}
                </p>
              ))}
            </div>
            <div className="lg:col-span-6">
              <PhotoFrame
                src={techniquesContent.gripChange.image}
                alt={techniquesContent.gripChange.imageAlt[locale]}
                ratio="3/2"
              />
            </div>
          </div>

          <div className="space-y-6 border-t border-border pt-12">
            <SectionHeader
              label={techniquesContent.bridge.label[locale]}
              title={techniquesContent.bridge.title[locale]}
              lead={techniquesContent.bridge.body[locale]}
            />
            <div className="grid gap-6 sm:grid-cols-2">
              {techniquesContent.bridge.images.map(img => (
                <PhotoFrame
                  key={img.src}
                  src={img.src}
                  alt={img.alt[locale]}
                  ratio="3/2"
                />
              ))}
            </div>
          </div>

          <Alert className="border-border bg-secondary">
            <AlertDescription className="text-base text-foreground">
              {techniquesContent.safetyNote[locale]}
            </AlertDescription>
          </Alert>
        </div>
      </SectionShell>

      <SectionShell surface="sand" spacing="compact">
        <div className="flex flex-col gap-6 border border-border bg-card p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <p className="type-label text-primary">
              {techniquesContent.videoArchive.label[locale]}
            </p>
            <h2 className="type-h3 text-foreground">
              {techniquesContent.videoArchive.title[locale]}
            </h2>
            <p className="type-body max-w-[62ch] text-foreground/90">
              {techniquesContent.videoArchive.body[locale]}
            </p>
          </div>
          <div className="shrink-0">
            <Button
              variant="outline"
              nativeButton={false}
              render={(
                <a
                  href={clubInfo.links.esvVideos}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              )}
            >
              <span>{techniquesContent.videoArchive.cta[locale]}</span>
              <ArrowUpRight className="m-arrow" data-icon="inline-end" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </SectionShell>
    </>
  );
}

function FederationChapter({ locale }: { locale: Locale }) {
  return (
    <>
      <SectionShell surface="paper">
        <RegionGrid
          locale={locale}
          mapHeading={federationContent.mapHeading[locale]}
          mapAlt={federationContent.mapAlt[locale]}
          mapEnlargeLabel={federationContent.mapEnlargeLabel[locale]}
          regions={federationContent.regions}
        />
      </SectionShell>

      <SectionShell surface="sand">
        <div className="space-y-12">
          <div className="grid gap-6 md:grid-cols-2">
            {federationContent.structureCards.map(card => (
              <Card key={card.title.it} className="space-y-3 p-6">
                <h2 className="type-h3 text-foreground">{card.title[locale]}</h2>
                <p className="type-body text-foreground/90">
                  {card.body[locale]}
                </p>
              </Card>
            ))}
          </div>

          <div className="space-y-5 border-t border-border pt-10">
            <p className="type-label text-muted-foreground">
              {federationContent.statsHeading[locale]}
            </p>
            <dl className="grid gap-6 sm:grid-cols-3">
              {federationContent.stats.map(stat => (
                <div
                  key={stat.label.it}
                  className="border border-border bg-card p-6"
                >
                  <dt className="type-label text-muted-foreground">
                    {stat.label[locale]}
                  </dt>
                  <dd className="mt-2 type-stat text-primary">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </SectionShell>
    </>
  );
}

function FestivalsChapter({ locale }: { locale: Locale }) {
  return (
    <>
      <SectionShell surface="paper">
        <div className="space-y-10">
          <SectionHeader
            label={festivalsContent.dayFlow.label[locale]}
            title={festivalsContent.dayFlow.title[locale]}
            lead={festivalsContent.dayFlow.intro[locale]}
          />

          <div className="grid gap-6 md:grid-cols-3">
            {festivalsContent.dayFlow.phases.map(phase => (
              <Card key={phase.title.it} className="space-y-2 p-6">
                <h3 className="font-serif text-xl text-foreground">
                  {phase.title[locale]}
                </h3>
                <p className="type-body text-foreground/90">
                  {phase.body[locale]}
                </p>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <p className="border-l-2 border-primary pl-4 type-body text-foreground/90">
              {festivalsContent.dayFlow.finalNote[locale]}
            </p>
            <div className="border border-border bg-secondary p-5">
              <p className="font-serif text-xl text-foreground">
                {festivalsContent.dayFlow.categoriesTitle[locale]}
              </p>
              <p className="mt-1 type-body text-foreground/90">
                {festivalsContent.dayFlow.categoriesBody[locale]}
              </p>
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="space-y-10">
          <SectionHeader
            label={festivalsContent.awards.label[locale]}
            title={festivalsContent.awards.title[locale]}
          />
          <div className="grid gap-8 md:grid-cols-2">
            {festivalsContent.awards.items.map(item => (
              <Card key={item.image} className="overflow-hidden p-0">
                <PhotoFrame
                  src={item.image}
                  alt={item.imageAlt[locale]}
                  ratio="3/2"
                />
                <div className="space-y-2 p-6">
                  <h3 className="type-h3 text-foreground">{item.title[locale]}</h3>
                  <p className="type-body text-foreground/90">
                    {item.body[locale]}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="paper">
        <div className="space-y-10">
          <SectionHeader title={festivalsContent.levelsHeading[locale]} />
          <div className="grid gap-8 md:grid-cols-2">
            {festivalsContent.levels.map(level => (
              <Card key={level.image} className="overflow-hidden p-0">
                <PhotoFrame
                  src={level.image}
                  alt={level.imageAlt[locale]}
                  ratio="3/2"
                />
                <div className="space-y-2 p-6">
                  <p className="type-label text-primary">{level.label[locale]}</p>
                  <h3 className="type-h3 text-foreground">{level.title[locale]}</h3>
                  {level.body.map(p => (
                    <p key={p.it} className="type-body text-foreground/90">
                      {p[locale]}
                    </p>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="space-y-12">
          <SectionHeader
            label={festivalsContent.federal.label[locale]}
            title={festivalsContent.federal.title[locale]}
          />

          <div className="divide-y divide-border border-t border-b border-border">
            {festivalsContent.federal.items.map(item => (
              <article
                key={item.image}
                className="grid gap-8 py-10 lg:grid-cols-12 lg:items-center"
              >
                <div className="space-y-3 lg:col-span-6">
                  <p className="type-label text-primary">{item.label[locale]}</p>
                  <h3 className="type-h2 text-foreground">{item.title[locale]}</h3>
                  {item.body.map(p => (
                    <p key={p.it} className="type-body text-foreground/90">
                      {p[locale]}
                    </p>
                  ))}
                </div>
                <div className="lg:col-span-6">
                  <PhotoFrame
                    src={item.image}
                    alt={item.imageAlt[locale]}
                    ratio="3/2"
                  />
                </div>
              </article>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="border border-border bg-card p-6">
              <p className="type-label text-primary">
                {festivalsContent.federal.recordTitle[locale]}
              </p>
              <p className="mt-2 font-serif text-xl text-foreground">
                {festivalsContent.federal.recordBody[locale]}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-4 border border-border bg-card p-6">
              <div className="space-y-1.5">
                <p className="type-label text-primary">
                  {locale === "it"
                    ? "Segui la stagione dal vivo"
                    : "Die Saison live verfolgen"}
                </p>
                <p className="type-body text-foreground/90">
                  {locale === "it"
                    ? "Calendari ufficiali delle feste svizzere e aggiornamenti sulle gare dei lottatori ticinesi."
                    : "Offizielle Schwingfest-Kalender und Neuigkeiten zu den Wettkämpfen der Tessiner Schwinger."}
                </p>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-base font-medium">
                <a
                  href={clubInfo.links.esv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  <span>
                    {locale === "it"
                      ? "Calendario ESV"
                      : "ESV-Kalender"}
                  </span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={clubInfo.links.isv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  <span>
                    {locale === "it"
                      ? "Feste ISV"
                      : "ISV-Feste"}
                  </span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={clubInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary underline underline-offset-4 hover:text-primary-hover"
                >
                  <span>
                    Instagram
                    {" "}
                    {clubInfo.acronym[locale]}
                  </span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </SectionShell>
    </>
  );
}

function ValuesChapter({ locale }: { locale: Locale }) {
  return (
    <>
      <SectionShell surface="paper">
        <div className="space-y-12">
          <SectionHeader
            label={valuesContent.coreGesture.label[locale]}
            title={valuesContent.coreGesture.title[locale]}
            lead={valuesContent.coreGesture.body[locale]}
          />

          <div className="grid gap-6 md:grid-cols-2">
            {valuesContent.coreGesture.images.map(img => (
              <PhotoFrame
                key={img.src}
                src={img.src}
                alt={img.alt[locale]}
                ratio="3/2"
              />
            ))}
          </div>

          <dl className="grid gap-6 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-5">
            {valuesContent.fiveValues.map(item => (
              <div key={item.title.it} className="space-y-2">
                <dt className="font-serif text-xl text-primary">
                  {item.title[locale]}
                </dt>
                <dd className="text-base leading-relaxed text-foreground/90">
                  {item.body[locale]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-5">
            <h2 className="type-h2 text-foreground">
              {valuesContent.community.title[locale]}
            </h2>
            <p className="type-body text-foreground/90">
              {valuesContent.community.body[locale]}
            </p>
          </div>
          <div className="lg:col-span-7">
            <PhotoFrame
              src={valuesContent.community.image}
              alt={valuesContent.community.imageAlt[locale]}
              ratio="3/2"
            />
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="paper">
        <div className="space-y-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <h2 className="type-h2 text-foreground">
                {valuesContent.gabentempel.title[locale]}
              </h2>
              <p className="type-body text-foreground/90">
                {valuesContent.gabentempel.body[locale]}
              </p>
            </div>
            <div className="border-l-2 border-primary pl-5 lg:col-span-5">
              <h3 className="font-serif text-xl text-foreground">
                {valuesContent.gabentempel.gratitudeTitle[locale]}
              </h3>
              <p className="mt-2 type-body text-foreground/90">
                {valuesContent.gabentempel.gratitudeBody[locale]}
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {valuesContent.gabentempel.images.map(img => (
              <PhotoFrame
                key={img.src}
                src={img.src}
                alt={img.alt[locale]}
                ratio="3/2"
              />
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="grid gap-10 md:grid-cols-2">
          <Card className="overflow-hidden p-0">
            <PhotoFrame
              src={valuesContent.neutrality.image}
              alt={valuesContent.neutrality.imageAlt[locale]}
              ratio="3/2"
            />
            <div className="space-y-3 p-6">
              <h2 className="type-h3 text-foreground">
                {valuesContent.neutrality.title[locale]}
              </h2>
              <p className="type-body text-foreground/90">
                {valuesContent.neutrality.body[locale]}
              </p>
            </div>
          </Card>

          <Card className="overflow-hidden p-0">
            <PhotoFrame
              src={valuesContent.crown.image}
              alt={valuesContent.crown.imageAlt[locale]}
              ratio="3/2"
            />
            <div className="space-y-3 p-6">
              <h2 className="type-h3 text-foreground">
                {valuesContent.crown.title[locale]}
              </h2>
              <p className="type-body text-foreground/90">
                {valuesContent.crown.body[locale]}
              </p>
            </div>
          </Card>
        </div>
      </SectionShell>
    </>
  );
}

export default async function SchwingenChapterPage({
  params,
}: {
  params: Promise<{ lang: string; chapter: string }>;
}) {
  const { lang, chapter } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const key = getChapterKeyFromSlug(lang, chapter);
  if (!key) {
    notFound();
  }

  const meta = schwingenChapters.find(c => c.key === key);
  if (!meta) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { schwingen } = dict;

  const chapterIntros: Record<ChapterKey, string> = {
    origins: originsContent.intro[lang],
    rules: rulesContent.intro[lang],
    techniques: techniquesContent.intro[lang],
    federation: federationContent.intro[lang],
    festivals: festivalsContent.intro[lang],
    values: valuesContent.intro[lang],
  };

  const breadcrumbLd = buildBreadcrumbJsonLd([
    {
      name: dict.documents.breadcrumbHome,
      path: routePath(lang, "home"),
    },
    {
      name: dict.nav.schwingen,
      path: routePath(lang, "schwingen"),
    },
    {
      name: meta.title[lang],
      path: chapterPath(lang, key),
    },
  ]);

  const articleLd = buildArticleJsonLd({
    locale: lang,
    title: meta.seoTitle[lang].replace(/\s*·\s*(?:ATLS|TKSV)$/, ""),
    description: meta.seoDescription[lang],
    path: chapterPath(lang, key),
    image: meta.coverImage,
    section: dict.schwingen.coverLabel,
  });

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={articleLd} />

      <InnerHero
        label={schwingen.coverLabel}
        title={meta.title[lang]}
        subtitle={meta.subtitle[lang]}
        lead={chapterIntros[key]}
      />

      <ChapterNav
        locale={lang}
        current={key}
        ariaLabel={schwingen.chaptersNavLabel}
        overviewLabel={schwingen.backToOverview}
      />

      {key === "origins" && <OriginsChapter locale={lang} />}
      {key === "rules" && <RulesChapter locale={lang} />}
      {key === "techniques" && (
        <TechniquesChapter
          locale={lang}
          sequencesHeading={schwingen.techniquesHeading}
        />
      )}
      {key === "federation" && <FederationChapter locale={lang} />}
      {key === "festivals" && <FestivalsChapter locale={lang} />}
      {key === "values" && <ValuesChapter locale={lang} />}

      <SectionShell surface="brand" spacing="compact">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-2 lg:col-span-8">
            <h2 className="type-h3 text-primary-foreground">
              {schwingen.chapterCtaTitle}
            </h2>
            <p className="type-body max-w-2xl text-primary-foreground/90">
              {schwingen.chapterCtaBody}
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Button
              nativeButton={false}
              className="bg-card text-foreground hover:bg-secondary"
              render={<Link href={routePath(lang, "training")} />}
            >
              <span>{schwingen.chapterCtaAction}</span>
              <ArrowRight className="m-arrow" data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </SectionShell>

      <ChapterPager
        locale={lang}
        current={key}
        labels={{
          previous: schwingen.previousChapter,
          next: schwingen.nextChapter,
          backToOverview: schwingen.backToOverview,
        }}
      />
    </>
  );
}
