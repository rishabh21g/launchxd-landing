import { OG, ogImage } from "@/lib/og";

export const alt = "LaunchXd: your agentic AI video editor for launch trailers, motion graphics, sound design and inspiration";
export const size = OG.size;
export const contentType = OG.contentType;

export default function Image() {
  return ogImage({ title: "Your agentic AI video editor", chips: ["Launch trailers", "Motion graphics", "Sound design", "Inspiration"] });
}
