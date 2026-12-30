import { Icon } from "@/components/Icon";
import { researchAreas } from "@/content/research/areas";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPublicationBySlug } from "@/content/publications";

export default async function ResearchPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "research" });

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-[2.5rem] font-semibold text-text-primary mb-6">
        {t("title")}
      </h1>
      <p className="mb-16 max-w-2xl text-base text-text-secondary leading-relaxed">
        {t("subtitle")}
      </p>

      {researchAreas.map(({ key, slugs }) => (
        <section className="mb-16" key={key}>
          <h2 className="text-[1.5rem] font-semibold text-text-primary mb-3">
            {t(`${key}.title`)}
          </h2>
          <p className="text-base text-accent italic mb-3 max-w-2xl">
            {t(`${key}.question`)}
          </p>
          <p className="text-base text-text-secondary leading-relaxed mb-6 max-w-2xl">
            {t(`${key}.body`)}
          </p>
          <div className="space-y-1">
            {slugs.map(slug => <PaperLink key={slug} slug={slug} />)}
          </div>
        </section>
      ))}
    </div>
  );
}

function PaperLink({ slug }: { slug: string }) {
  const pub = getPublicationBySlug(slug);
  if (!pub) return null;

  return (
    <Link href={`/publications/${slug}`} className="flex items-start gap-2 py-1 text-[15px] hover:underline">
      <span className="mt-1 shrink-0 text-text-tertiary"><Icon name="cv" size={16} /></span>
      <span>{pub.title} <small className="text-text-tertiary">{pub.venueShort}</small></span>
    </Link>
  );
}
