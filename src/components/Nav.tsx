"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { localePrefixFor } from "@/i18n/routing";
import type { Publication } from "@/content/publications";
import type { Artwork } from "@/content/artworks";
import { Icon } from "./Icon";
import { useTheme } from "./ThemeProvider";

const pages = ["home", "research", "publications", "artwork", "news", "about", "cv"] as const;
const links = [
  { icon: "scholar", label: "Google Scholar", href: "https://scholar.google.com/citations?hl=en&user=lE2gOJsAAAAJ" },
  { icon: "github", label: "GitHub", href: "https://github.com/tianchengliu18/" },
] as const;

type Props = {
  papers: Pick<Publication, "title" | "slug" | "venueShort">[];
  works: Pick<Artwork, "title" | "id">[];
};

export default function Nav({ papers, works }: Props) {
  const t = useTranslations("nav");
  const zh = useLocale() === "zh";
  const pathname = usePathname();
  const current = pages.find(key => pathname.split("/")[1] === key) ?? "home";
  const { theme, toggleTheme } = useTheme();
  const [collapsed, setCollapsed] = useState(false);
  const [query, setQuery] = useState("");
  const search = useRef<HTMLDialogElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const searchLabel = zh ? "搜索" : "Search";
  const menuLabel = zh ? "菜单" : "Menu";
  const panelLabel = zh ? "收起菜单" : "Collapse menu";
  const closeLabel = zh ? "关闭" : "Close";
  const themeLabel = theme === "light" ? (zh ? "深色模式" : "Dark mode") : (zh ? "浅色模式" : "Light mode");

  function openSearch() {
    drawer.current?.close();
    search.current?.showModal();
    search.current?.querySelector("input")?.focus();
  }

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  function switchLocale() {
    const path = window.location.pathname.replace(/^\/(en|zh)(?=\/|$)/, "") || "/";
    window.location.href = localePrefixFor(zh ? "en" : "zh") + path + window.location.search + window.location.hash;
  }

  const sections = pages.map(key => ({
    icon: key, title: t(key), href: key === "home" ? "/" : "/" + key, info: "",
  }));
  const results = [
    ...sections,
    ...works.map(work => ({ icon: "artwork" as const, title: work.title, href: "/artwork/#" + work.id, info: t("artwork") })),
    ...papers.map(p => ({ icon: "cv" as const, title: p.title, href: "/publications/" + p.slug, info: p.venueShort })),
  ].filter(item => (item.title + " " + item.info).toLowerCase().includes(query.trim().toLowerCase()));

  function sidebar(mobile: boolean) {
    return (
      <nav aria-label={zh ? "主导航" : "Main navigation"} className="page-tree">
        <div className="workspace">
          <Link href="/" onClick={() => drawer.current?.close()}>
            {zh ? "刘天成" : "Tiancheng Liu"}
          </Link>
          <button title={mobile ? closeLabel : panelLabel} onClick={() => mobile ? drawer.current?.close() : setCollapsed(true)}>
            <Icon name={mobile ? "close" : "panel"} />
          </button>
        </div>
        <button className="tree-row" onClick={openSearch}>
          <Icon name="search" />{searchLabel}{!mobile && <kbd>⌘ K</kbd>}
        </button>
        <h2>{zh ? "页面" : "Pages"}</h2>
        {sections.map(({ icon, title, href }) => (
          <Link key={href} className="tree-row" href={href}
            aria-current={current === icon ? "page" : undefined} onClick={() => drawer.current?.close()}>
            <Icon name={icon} />{title}
          </Link>
        ))}
        <h2>{zh ? "链接" : "Links"}</h2>
        {links.map(link => (
          <a key={link.icon} className="tree-row" href={link.href} target="_blank" rel="noopener noreferrer">
            <Icon name={link.icon} />{link.label}<Icon name="external" size={14} />
          </a>
        ))}
        <Link className="tree-row" href="/#contact" onClick={() => drawer.current?.close()}>
          <Icon name="mail" />{zh ? "联系" : "Contact"}
        </Link>
      </nav>
    );
  }

  return (
    <>
      {!collapsed && <aside className="site-rail">{sidebar(false)}</aside>}
      <header className="page-bar">
        <button className="open-drawer" aria-haspopup="dialog" aria-controls="menu-drawer" onClick={() => drawer.current?.showModal()}>
          <Icon name="menu" />{menuLabel}
        </button>
        {collapsed && (
          <button className="open-rail" onClick={() => setCollapsed(false)}>
            <Icon name="panel" />{menuLabel}
          </button>
        )}
        <Link className="crumb" href={current === "home" ? "/" : "/" + current}>
          {t(current)}
        </Link>
        {pathname.split("/")[2] && <span className="detail-crumb">/　{zh ? "论文详情" : "Paper"}</span>}
        <div className="bar-tools">
          <button title={searchLabel} onClick={openSearch}><Icon name="search" /></button>
          <button onClick={switchLocale} aria-label={zh ? "Switch to English" : "切换为中文"}>
            {zh ? "EN" : "中文"}
          </button>
          <button onClick={toggleTheme} title={themeLabel}><Icon name={theme === "light" ? "moon" : "sun"} /></button>
        </div>
      </header>
      <dialog ref={drawer} id="menu-drawer" className="nav-drawer" aria-label={menuLabel}
        onClick={event => { if (event.target === event.currentTarget) drawer.current?.close(); }}>
        {sidebar(true)}
      </dialog>
      <dialog ref={search} className="site-search" aria-label={searchLabel} onClose={() => setQuery("")}
        onClick={event => { if (event.target === event.currentTarget) search.current?.close(); }}>
        <div className="query-row">
          <Icon name="search" />
          <input value={query} onChange={e => setQuery(e.target.value)}
            aria-label={searchLabel} placeholder={zh ? "搜索页面、作品和论文" : "Search pages, artwork and papers"}
            onKeyDown={e => {
              if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                // Closing the dialog returns focus to the search button.
                e.preventDefault();
                search.current?.querySelector("a")?.click();
              }
            }} />
          <button title={closeLabel} onClick={() => search.current?.close()}><Icon name="close" /></button>
        </div>
        <div className="search-results">
          {!results.length && <p>{zh ? "没有找到匹配的内容" : "No results found"}</p>}
          {results.map(item => {
            const row = <><Icon name={item.icon} /><span>{item.title}</span><small>{item.info}</small></>;
            const [path, hash] = item.href.split("#");
            // Use a native fragment when moving between works on the same page.
            return hash && pathname.replace(/\/$/, "") === path.replace(/\/$/, "")
              ? <a key={item.href} className="tree-row" href={"#" + hash} onClick={() => search.current?.close()}>{row}</a>
              : <Link key={item.href} className="tree-row" href={item.href} onClick={() => search.current?.close()}>{row}</Link>;
          })}
        </div>
      </dialog>
    </>
  );
}
