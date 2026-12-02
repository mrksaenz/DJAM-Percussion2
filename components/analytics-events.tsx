"use client";

import { useEffect } from "react";

const SCROLL_STEPS = [25, 50, 75, 100] as const;

export function AnalyticsEvents() {
  useEffect(() => {
    const posthog = () => (window as any).posthog;

    const fired = new Set<number>();
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const pct = Math.min(100, Math.round((window.scrollY / max) * 100));
      for (const step of SCROLL_STEPS) {
        if (pct >= step && !fired.has(step)) {
          fired.add(step);
          posthog()?.capture("scroll-depth", { depth_percent: step });
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const seen = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = (entry.target as HTMLElement).id;
          if (!id || seen.has(id)) continue;
          seen.add(id);
          posthog()?.capture("section-viewed", { section: id });
        }
      },
      { threshold: 0.35 }
    );
    document
      .querySelectorAll("section[id]")
      .forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return null;
}
