import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Publication } from "@/content/publications";
import AuthorList from "@/components/AuthorList";
import PublicationRankings from "@/components/PublicationRankings";

interface Props {
  pub: Publication;
}

interface LinkButton {
  label: string;
  href: string;
  external?: boolean;
}

function buildLinks(pub: Publication): LinkButton[] {
  const links: LinkButton[] = [];
  if (pub.pdfUrl) links.push({ label: "PDF", href: pub.pdfUrl, external: true });
  if (pub.codeUrl) links.push({ label: "Code", href: pub.codeUrl, external: true });
  if (pub.projectUrl) links.push({ label: "Project", href: pub.projectUrl, external: true });
  if (pub.arxivUrl) links.push({ label: "arXiv", href: pub.arxivUrl, external: true });
  if (pub.doi) links.push({ label: "DOI", href: `https://doi.org/${pub.doi}`, external: true });
  if (pub.bibtex) links.push({ label: "BibTeX", href: `/publications/${pub.slug}/#bibtex` });
  return links;
}

export default function PublicationItem({ pub }: Props) {
  const links = buildLinks(pub);
  const t = useTranslations("publications");

  return (
    <article className="py-6 border-b border-border-light last:border-b-0">
      <h2 className="text-[17px] font-semibold leading-snug mb-1.5">
        <Link href={`/publications/${pub.slug}`} className="hover:underline">{pub.title}</Link>
      </h2>
      {pub.authorList.length > 0 && (
        <p className="text-sm text-text-secondary mb-1">
          <AuthorList authors={pub.authorList} />
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-text-tertiary">
        <p>{pub.venue}, {pub.year}</p>
        {pub.isFirstAuthor && <span>{t("firstAuthor")}</span>}
        <PublicationRankings rankings={pub.rankings} />
      </div>
      {links.length > 0 && (
        <div className="flex flex-wrap gap-4 mt-2 text-sm">
          {links.map(link => link.external ? (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-link">
              {link.label}
            </a>
          ) : (
            <Link key={link.label} href={link.href} className="text-link">{link.label}</Link>
          ))}
        </div>
      )}
    </article>
  );
}
