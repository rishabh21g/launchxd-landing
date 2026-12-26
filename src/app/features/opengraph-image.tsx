import { FEATURES } from "@/lib/features";
import { OG, ogImage } from "@/lib/og";

export const alt = "Everything LaunchXd can do";
export const size = OG.size;
export const contentType = OG.contentType;

export default function Image() {
  return ogImage({ title: "Everything it can do", line: `${FEATURES.length} things, from the first sentence to the file you post.` });
}
