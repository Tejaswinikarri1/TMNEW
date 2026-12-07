"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

export function InsightViewTracker({ slug, category, market }: { slug: string; category: string; market?: string }) {
  useEffect(() => {
    track("insight_article_view", { slug, category, market });
  }, [slug, category, market]);
  return null;
}
