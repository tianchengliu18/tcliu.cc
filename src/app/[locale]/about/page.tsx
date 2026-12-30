import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import MaintenancePage from "@/components/MaintenancePage";

// Maintenance mode hides the page in production while leaving it visible
// in `npm run dev`. Flip MAINTENANCE_IN_PROD to false to publish.
const MAINTENANCE_IN_PROD = false;
const MAINTENANCE =
  MAINTENANCE_IN_PROD && process.env.NODE_ENV === "production";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  if (MAINTENANCE) {
    return <MaintenancePage titleEn="About" titleZh="关于" isZh={locale === "zh"} />;
  }
  return <AboutContent locale={locale} />;
}

function AboutContent({ locale }: { locale: string }) {
  const t = useTranslations("about");
  const isZh = locale === "zh";

  const education = [
    {
      period: isZh ? "2026 年 4 月至 8 月" : "Apr – Aug 2026",
      place: isZh ? "阿姆斯特丹大学" : "University of Amsterdam",
      role: isZh ? "MultiX 实验室访问研究员" : "Visiting Researcher, MultiX Lab",
    },
    {
      period: isZh ? "2022 年 9 月至 2027 年 1 月（预计）" : "Sep 2022 – Jan 2027 (expected)",
      place: isZh ? "香港科技大学（广州）" : "HKUST (Guangzhou)",
      role: isZh ? "计算媒体与艺术博士（已通过答辩）" : "Ph.D. in Computational Media and Arts (thesis defended)",
    },
    {
      period: "2018 – 2020",
      place: isZh ? "早稻田大学" : "Waseda University",
      role: isZh ? "工学硕士（信息学）" : "M.Eng. in Information",
    },
    {
      period: "2014 – 2018",
      place: isZh ? "华南理工大学" : "South China University of Technology",
      role: isZh ? "网络工程与金融学双学位" : "B.Eng. in Network Engineering and B.Econ. in Finance",
    },
  ];

  function link(href: string) {
    return function ProfileLink(label: React.ReactNode) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">
          {label}
        </a>
      );
    };
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="font-body text-[2.5rem] font-bold text-text-primary mb-12">
        {t("title")}
      </h1>

      <div className="space-y-10">
        {/* Main story */}
        <div className="space-y-8">
          <section>
            <h2 className="font-body text-[1.25rem] font-semibold text-text-primary mb-4">
              {t("storyTitle")}
            </h2>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                {t.rich("identity", {
                  professor: link("https://kaishun-wu.github.io/"),
                })}
              </p>
              <p>
                {t.rich("doctorate", {
                  university: link("https://www.hkust-gz.edu.cn/"),
                  program: link("https://cma.hkust-gz.edu.cn/"),
                  supervisor: link("http://www.art4.gift/"),
                  cosupervisor: link("https://cma.hkust-gz.edu.cn/faculty-regular/chen-liang/"),
                  amsterdam: link("https://www.uva.nl/en"),
                  lab: link("https://multix.io/"),
                  collaborator: link("https://nanne.github.io/"),
                })}
              </p>
              <p>{t("background")}</p>
            </div>
          </section>

          <section>
            <h2 className="font-body text-[1.25rem] font-semibold text-text-primary mb-4">
              {t("practiceTitle")}
            </h2>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>{t("research")}</p>
              <p>{t("art")}</p>
              <p>{t("future")}</p>
            </div>
          </section>

          <section>
            <h2 className="font-body text-[1.25rem] font-semibold text-text-primary mb-4">
              {t("beyondTitle")}
            </h2>
            <p className="text-text-secondary leading-relaxed">{t("beyond")}</p>
          </section>

          <section>
            <h2 className="font-body text-[1.25rem] font-semibold text-text-primary mb-4">
              {t("connectTitle")}
            </h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              {t("connect")}
            </p>
            <a
              href="mailto:tcliu767@connect.hkust-gz.edu.cn"
              className="text-link break-all"
            >
              tcliu767@connect.hkust-gz.edu.cn
            </a>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Education timeline */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              {t("educationTitle")}
            </h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.place}
                  className="space-y-0.5"
                >
                  <p className="text-[13px] text-text-tertiary">{edu.period}</p>
                  <p className="text-base font-medium text-text-primary">
                    {edu.place}
                  </p>
                  <p className="text-[13px] text-text-secondary">{edu.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <h3 className="text-xl font-semibold mb-3">
              {t("languagesTitle")}
            </h3>
            <div className="flex flex-wrap gap-2">
              {(
                ["mandarin", "english", "cantonese", "japanese"] as const
              ).map((lang) => (
                <span
                  key={lang}
                  className="text-sm text-text-secondary"
                >
                  {t(`languages.${lang}`)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
