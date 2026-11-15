"use client";

import { useEffect, useEffectEvent, useRef } from "react";
import { mountPullCord } from "@/lib/pull-cord";
import { useTheme } from "./ThemeProvider";
import "./PullCord.css";

export default function PullCord({ isZh }: { isZh: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const scene = useRef<HTMLDivElement>(null);
  const toggle = useEffectEvent(() => toggleTheme());

  useEffect(() => {
    if (!scene.current) return;
    return mountPullCord(scene.current, toggle, document.documentElement.dataset.theme !== "dark");
  }, []);

  const label = isZh ? "阅读灯" : "Reading light";
  const hint = isZh ? "点击或下拉，切换明暗主题" : "Click or pull to change the reading theme";

  return (
    <div className="pull-cord" title={hint}>
      <div className="cord-scene" ref={scene}>
        <div className="room cord-dark" aria-hidden="true" />
        <div className="room cord-light" aria-hidden="true" />
        <button type="button" role="switch" aria-checked={theme === "light"} aria-label={label} aria-description={hint} />
      </div>
    </div>
  );
}
