import type { MetadataRoute } from "next";
import { FEATURES } from "@/lib/features";
import { GUIDES, WRITTEN } from "@/lib/guides";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/features", "/compare", ...FEATURES.map(({ slug }) => `/features/${slug}`)].map((path) => ({ url: `${SITE.url}${path}` }));
  const guides = ["/guides", ...GUIDES.map(({ slug }) => `/guides/${slug}`)].map((path) => ({ url: `${SITE.url}${path}`, lastModified: WRITTEN }));
  return [...pages, ...guides];
}
