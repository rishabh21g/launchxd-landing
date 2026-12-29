import { notFound } from "next/navigation";
import { guide as find, GUIDES } from "@/lib/guides";
import { type Art, OG, ogImage } from "@/lib/og";

export const alt = "A LaunchXd guide";
export const size = OG.size;
export const contentType = OG.contentType;

/** What stands beside the words. A film, unless the guide is about something else. */
const ART: Record<string, Art> = {
  "youtube-thumbnails-for-your-brand": "thumbnail",
  "linkedin-carousel-pdf": "post",
  "competitor-content-research": "post",
  "content-calendar-for-small-teams": "calendar",
};

export function generateStaticParams() {
  return GUIDES.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = find(slug);
  if (!guide) notFound();
  return ogImage({ title: guide.name, line: guide.facts.name, art: ART[slug] ?? "film" });
}
