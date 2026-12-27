"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Old homepage section anchors (/#contact, /#portfolio, ...) now live on
// their own pages. Hash fragments never reach the server, so next.config
// redirects can't see them — this client-side check on the homepage is
// the approach that actually works. It runs once on mount and replaces
// the URL so the back button doesn't bounce.
const LEGACY_ANCHORS: Record<string, string> = {
  "#contact": "/write-with-us#contact",
  "#portfolio": "/write-with-us#portfolio",
  "#samples": "/write-with-us#samples",
  "#bio": "/about#bio",
  "#about": "/about",
  "#insights": "/insights",
};

export function LegacyAnchorRedirect() {
  const router = useRouter();

  useEffect(() => {
    const target = LEGACY_ANCHORS[window.location.hash];
    if (target) router.replace(target);
  }, [router]);

  return null;
}
