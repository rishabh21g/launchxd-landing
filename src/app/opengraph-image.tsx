import { RELEASED } from "@/lib/release";
import { OG, ogImage } from "@/lib/og";

export const alt = `LaunchXd, from idea to finished post. Beside it, one launch of a lamp as a thumbnail, a post${RELEASED ? ", a film on its timeline and a calendar" : " and a film on its timeline"}.`;
export const size = OG.size;
export const contentType = OG.contentType;

export default function Image() {
  return ogImage({ title: "From idea to finished post.", line: "AI video editor and content studio, on your own Claude plan." });
}
