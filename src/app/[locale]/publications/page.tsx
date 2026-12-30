"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { publications } from "@/content/publications";
import PublicationItem from "@/components/PublicationItem";

const allTags = [
  "All",
  "calligraphy",
  "computational-aesthetics",
  "co-creation",
  "embodied-interaction",
  "cultural-heritage",
  "deep-learning",
  "financial-risk",
];

export default function PublicationsPage() {
  const t = useTranslations("publications");
  const zh = useLocale() === "zh";
  const [activeTag, setActiveTag] = useState("All");
  const [firstAuthorOnly, setFirstAuthorOnly] = useState(false);

  const filtered = publications.filter(
    (p) =>
      (activeTag === "All" || p.tags.includes(activeTag)) &&
      (!firstAuthorOnly || p.isFirstAuthor),
  );

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-[2.5rem] font-semibold text-text-primary mb-8">
        {t("title")}
      </h1>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pb-4 border-b border-border-light text-sm">
        <select
          aria-label={zh ? "按主题筛选" : "Filter by topic"}
          className="max-w-full cursor-pointer py-1 text-text-secondary"
          value={activeTag}
          onChange={event => setActiveTag(event.target.value)}
        >
          {allTags.map(tag => (
            <option key={tag} value={tag}>
              {tag === "All" ? t("allFilter") : tag.replaceAll("-", " ")}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-2 cursor-pointer text-text-secondary">
          <input type="checkbox" checked={firstAuthorOnly} className="accent-current"
            onChange={event => setFirstAuthorOnly(event.target.checked)} />
          {t("firstAuthor")}
        </label>
      </div>

      {/* Publications list */}
      <div>
        {filtered.length === 0 && (
          <p className="py-6 text-[13px] text-text-tertiary">
            {t("noResults")}
          </p>
        )}
        {filtered.map((pub) => (
          <PublicationItem key={pub.id} pub={pub} />
        ))}
      </div>
    </div>
  );
}
