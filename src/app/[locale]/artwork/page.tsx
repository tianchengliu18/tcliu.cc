import Image from "next/image";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { artworks } from "@/content/artworks";
import type { Artwork } from "@/content/artworks";

export default async function ArtworkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ArtworkContent locale={locale} />;
}

function ArtworkContent({ locale }: { locale: string }) {
  const t = useTranslations("artwork");
  const isZh = locale === "zh";

  const leadWorks = artworks.filter((a) => a.role === "lead");
  const collabWorks = artworks.filter((a) => a.role === "collaborator");

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-[2.5rem] font-semibold text-text-primary mb-3">
        {t("title")}
      </h1>
      <p className="text-base text-text-secondary leading-relaxed mb-16 max-w-2xl">
        {t("subtitle")}
      </p>

      {/* Lead Artist */}
      <section className="mb-16">
        <div className="flex items-center gap-3 mb-8">
          <h2 className="text-[1.25rem] font-semibold text-text-primary">
            {t("leadArtist")}
          </h2>
        </div>

        <div className="space-y-10">
          {leadWorks.map((work) => (
            <ArtworkCard key={work.id} work={work} isZh={isZh} />
          ))}
        </div>
      </section>

      {/* Collaborative Works */}
      <section>
        <div className="flex items-center gap-3 mb-8">
          <h2 className="text-[1.25rem] font-semibold text-text-primary">
            {t("collaborative")}
          </h2>
        </div>

        <div className="space-y-10">
          {collabWorks.map((work) => (
            <ArtworkCard key={work.id} work={work} isZh={isZh} />
          ))}
        </div>
      </section>
    </div>
  );
}

// Reserve each image’s natural aspect ratio so deep links stay in position while loading.
const imageSize: Record<string, [number, number]> = {
  brushu: [3176, 1434],
  poemotion: [2323, 1054],
  narrastone: [2263, 1260],
  "to-perform-to-live": [2056, 1029],
  finhertip: [2058, 1083],
  "body-movements": [3840, 3840],
};

function ArtworkCard({
  work,
  isZh,
}: {
  work: Artwork;
  isZh: boolean;
}) {
  const [width, height] = imageSize[work.id] ?? [1600, 1200];
  const statement = isZh ? work.statementZh : work.statementEn;

  return (
    <div id={work.id} className="space-y-5">
      {/* Image / documentation */}
      {work.image ? (
        <div className="w-full">
          <Image
            src={work.image}
            alt={work.title}
            width={width}
            height={height}
            loading={work.id === "brushu" ? "eager" : "lazy"}
            sizes="(min-width: 768px) 768px, 100vw"
            className="w-full h-auto"
          />
        </div>
      ) : (
        <div className="w-full aspect-[16/9] bg-bg-secondary flex items-center justify-center">
          <span className="text-text-tertiary text-base">Documentation</span>
        </div>
      )}

      {/* Content */}
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="text-[1.25rem] font-semibold text-text-primary">
              {work.title}
            </h3>
          </div>
          <time className="text-sm text-text-tertiary">{work.year}</time>
        </div>

        {/* Exhibition info */}
        <div className="mb-3 space-y-1">
          {work.exhibitions.map((ex, i) => (
            <div key={i} className="flex items-start gap-2">
              <p className="text-[13px] text-text-secondary">{ex}</p>
            </div>
          ))}
        </div>

        {/* Paper venue if exists */}
        {work.paperVenue && (
          <p className="text-[13px] text-accent-secondary font-medium mb-3">
            Paper: {work.paperVenue}
          </p>
        )}

        <p className="text-base text-text-secondary leading-relaxed mb-4">
          {statement}
        </p>

        {work.links.length > 0 && (
          <div className="flex flex-wrap gap-4">
            {work.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-link"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
