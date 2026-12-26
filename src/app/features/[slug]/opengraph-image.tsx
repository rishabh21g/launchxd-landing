import { notFound } from "next/navigation";
import { feature as find, FEATURES } from "@/lib/features";
import { OG, ogImage } from "@/lib/og";

export const alt = "A feature of LaunchXd, the agentic AI video editor";
export const size = OG.size;
export const contentType = OG.contentType;

export function generateStaticParams() {
  return FEATURES.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const feature = find((await params).slug);
  if (!feature) notFound();
  return ogImage({ title: feature.name, line: feature.line });
}
