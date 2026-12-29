import { OG, ogImage } from "@/lib/og";

export const alt = "LaunchXd guides: launch videos, edits, thumbnails, posts and planning";
export const size = OG.size;
export const contentType = OG.contentType;

export default function Image() {
  return ogImage({ title: "Guides", line: "Launch videos, edits, thumbnails, posts and planning, step by step." });
}
