"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { localePrefixFor } from "@/i18n/routing";
import PullCord from "./PullCord";
import { useParams } from "next/navigation";
import { useState } from "react";

const navItems = [
  { key: "research", href: "/research", disabled: false },
  { key: "publications", href: "/publications", disabled: false },
  { key: "artwork", href: "/artwork", disabled: false },
  { key: "news", href: "/news", disabled: false },
  { key: "about", href: "/about", disabled: false },
  { key: "cv", href: "/cv", disabled: false },
] as const;

export default function Nav() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const params = useParams();
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentLocale = (params.locale as string) || "en";
  const otherLocale = currentLocale === "en" ? "zh" : "en";

  const switchLocale = () => {
    if (typeof window === "undefined") return;
    // Read the current path straight from the browser, strip whichever
    // locale prefix it currently carries to get the bare in-locale path,
    // then re-add the target locale's prefix. localePrefixFor encodes the
    // dev-vs-production rule (see routing.ts), so this stays correct in both
    // the dev server and the static-export build.
    let barePath = window.location.pathname.replace(/^\/(en|zh)(?=\/|$)/, "");
    if (!barePath) barePath = "/";
    const prefix = localePrefixFor(otherLocale);
    window.location.href =
      barePath === "/" ? `${prefix}/` : `${prefix}${barePath}`;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-bg-primary/80 border-b border-border-light">
      <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-[1.25rem] font-semibold tracking-tight text-text-primary hover:text-accent transition-colors"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={
              currentLocale === "zh"
                ? "/favicons/zh/icon-192.png"
                : "/favicons/en/icon.svg"
            }
            alt=""
            width={24}
            height={24}
            className="w-6 h-6 rounded-sm"
          />
          T. LIU
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            const className = item.disabled
              ? "text-base line-through decoration-1 text-text-tertiary hover:text-text-secondary transition-colors"
              : `text-base transition-colors ${
                  isActive
                    ? "text-accent font-medium"
                    : "text-text-secondary hover:text-text-primary"
                }`;
            return (
              <Link
                key={item.key}
                href={item.href}
                title={item.disabled ? "Under maintenance" : undefined}
                className={className}
              >
                {t(item.key)}
              </Link>
            );
          })}

          {/* Language switch */}
          <button
            onClick={switchLocale}
            className="text-[13px] px-2 py-1 border border-border rounded-md text-text-secondary hover:text-text-primary hover:border-text-tertiary transition-colors"
          >
            {currentLocale === "en" ? "\u4e2d" : "EN"}
          </button>

          {/* Theme toggle */}
          <PullCord isZh={currentLocale === "zh"} />
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-text-secondary hover:text-text-primary"
          aria-label="Menu"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {mobileOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border-light bg-bg-primary/95 backdrop-blur-md">
          <div className="px-6 py-4 space-y-3">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const className = item.disabled
                ? "block text-base line-through decoration-1 text-text-tertiary"
                : `block text-base ${
                    isActive ? "text-accent font-medium" : "text-text-secondary"
                  }`;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={className}
                >
                  {t(item.key)}
                </Link>
              );
            })}
            <div className="flex gap-3 pt-2 border-t border-border-light">
              <button
                onClick={switchLocale}
                className="text-[13px] px-2 py-1 border border-border rounded-md text-text-secondary"
              >
                {currentLocale === "en" ? "\u4e2d" : "EN"}
              </button>
              <PullCord isZh={currentLocale === "zh"} />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
