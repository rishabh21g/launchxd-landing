import type { MetadataRoute } from "next";
import { FEATURES } from "@/lib/features";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE.url }, { url: `${SITE.url}/features` }, { url: `${SITE.url}/compare` }, ...FEATURES.map(({ slug }) => ({ url: `${SITE.url}/features/${slug}` }))];
}
