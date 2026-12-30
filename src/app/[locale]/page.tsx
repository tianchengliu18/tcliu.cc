import Image from "next/image";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { latestNews, formatNewsDate, newsTypeLabel } from "@/content/news";
import { researchAreas } from "@/content/research/areas";
import { publications } from "@/content/publications";
import { artworks } from "@/content/artworks";
import { Icon } from "@/components/Icon";
import EmailButton from "@/components/EmailButton";
import { HomeSubscribeModal, SubscribeCard } from "@/components/Subscribe";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomeContent locale={locale} />;
}

function HomeContent({ locale }: { locale: string }) {
  const t = useTranslations();
  const zh = locale === "zh";
  const subscribeAction = process.env.NEWSLETTER_FORM_ACTION;
  const topics = Object.fromEntries(
    researchAreas.map(({ key, work }) => [work, t(`research.${key}.title`)])
  );
  const works = artworks.filter(work => topics[work.id]);
  const papers = publications.filter(pub => ["brushu", "narrastone", "kai-shu-aesthetics"].includes(pub.slug));

  return (
    <div id="intro">
      {subscribeAction && <HomeSubscribeModal action={subscribeAction} />}
      <div className="home-doc">
        <header className="profile">
          <Image
            className="profile-photo"
            src="/images/photo.PNG"
            alt={t("home.name")}
            width={1027}
            height={1254}
            preload
          />
          <div className="self-center space-y-3">
            <h1>{t("home.name")}</h1>
            <p>
              {t.rich("home.bio", {
                professor: (name) => (
                  <a className="text-link" href="https://kaishun-wu.github.io/">
                    {name}
                  </a>
                ),
              })}
            </p>
          </div>
          <div className="col-span-full mt-3 space-y-3">
            <p>{t("home.background")}</p>
            <p>{t("home.interests")}</p>
          </div>
          <div className="profile-links">
            <a href="mailto:tcliu767@connect.hkust-gz.edu.cn">{zh ? "邮箱" : "Email"}</a>
            <Link href="/cv">{zh ? "简历" : "CV"}</Link>
            <a href="https://scholar.google.com/citations?hl=en&user=lE2gOJsAAAAJ" target="_blank" rel="noopener noreferrer">Google Scholar</a>
            <a href="https://github.com/tianchengliu18/" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </header>

        <section id="research" aria-labelledby="research-title">
          <SectionHeading id="research" title={t("research.title")} link={zh ? "了解研究" : "Explore research"} />
          {researchAreas.map(({ key }) => (
            <details key={key}>
              <summary>{t("research." + key + ".title")}</summary>
              <p>{t("research." + key + ".description")}</p>
            </details>
          ))}
        </section>

        <section id="publications" aria-labelledby="publications-title">
          <SectionHeading id="publications" title={zh ? "代表论文" : "Selected publications"} link={zh ? "全部论文" : "View all"} />
          {papers.map(pub => (
            <article key={pub.id} className="paper-row">
              <Icon name="cv" size={17} />
              <Link href={"/publications/" + pub.slug}>{pub.title}</Link>
              <div className="paper-meta">
                <span>{pub.venueShort}</span>
                {pub.pdfUrl && <a href={pub.pdfUrl} target="_blank" rel="noopener noreferrer">PDF</a>}
                {pub.doi && <a href={"https://doi.org/" + pub.doi} target="_blank" rel="noopener noreferrer">DOI</a>}
                {pub.bibtex && <Link href={"/publications/" + pub.slug + "/#bibtex"}>BibTeX</Link>}
              </div>
            </article>
          ))}
        </section>

        <section id="artwork" aria-labelledby="artwork-title">
          <SectionHeading id="artwork" title={zh ? "精选作品" : "Selected work"} link={zh ? "全部作品" : "View all"} />
          {works.map(work => (
            <Link key={work.id} href={"/artwork/#" + work.id} className="work-row">
              <Icon name="cv" size={17} />
              <span>{work.title}</span>
              <small>{topics[work.id]}</small>
              <time>{work.year}</time>
            </Link>
          ))}
        </section>

        <section id="news" aria-labelledby="news-title">
          <SectionHeading id="news" title={t("home.latest")} link={t("home.viewAll")} />
          {latestNews(3).map(item => (
            <article key={item.id} className="update-row">
              <span>{formatNewsDate(item, locale)}</span>
              <p><small>{newsTypeLabel(item.type, locale)}</small>{zh ? item.titleZh : item.titleEn}
                {item.links?.map(link => link.external
                  ? <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                  : <Link key={link.href} href={link.href}>{link.label}</Link>
                )}
              </p>
            </article>
          ))}
          {subscribeAction && <SubscribeCard action={subscribeAction} />}
        </section>
        <section id="about" aria-labelledby="about-title">
          <SectionHeading id="about" title={t("about.beyondTitle")} link={zh ? "个人简介" : "About Tiancheng"} />
          <p>{t("about.beyond")}</p>
        </section>
        <section id="contact">
          <h2>{t("about.connectTitle")}</h2>
          <p>{t("about.connect")}</p>
          <div className="profile-links">
            <EmailButton label={zh ? "学校邮箱" : "University email"} email="tcliu767@connect.hkust-gz.edu.cn" />
            <EmailButton label="Gmail" email="tianchengliu0108@gmail.com" />
          </div>
        </section>
      </div>
    </div>
  );
}

function SectionHeading({ id, title, link }: { id: string; title: string; link: string }) {
  return (
    <div className="section-heading">
      <h2 id={id + "-title"}>{title}</h2>
      <Link href={"/" + id}>{link}</Link>
    </div>
  );
}
