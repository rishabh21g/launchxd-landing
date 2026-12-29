import { notFound } from "next/navigation";
import { feature as find, FEATURES } from "@/lib/features";
import { type Art, OG, ogImage } from "@/lib/og";

export const alt = "A feature of LaunchXd, the AI video editor and content studio, beside a picture of what it makes";
export const size = OG.size;
export const contentType = OG.contentType;

/** What stands beside the words. A film, unless the feature is about something else. */
const ART: Record<string, Art> = {
  thumbnails: "thumbnail",
  "brand-themes": "thumbnail",
  assets: "thumbnail",
  "brand-research": "post",
  "what-to-post": "post",
  inspiration: "post",
  "video-from-a-post": "post",
  chat: "fan",
  "your-account": "fan",
  "any-agent": "fan",
};

export function generateStaticParams() {
  return FEATURES.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const feature = find(slug);
  if (!feature) notFound();
  return ogImage({ title: feature.name, line: feature.line, art: ART[slug] ?? "film" });
}
