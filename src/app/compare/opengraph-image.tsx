import { OG, ogImage } from "@/lib/og";

export const alt = "LaunchXd next to other video editors, agent skills and tools by small creators";
export const size = OG.size;
export const contentType = OG.contentType;

export default function Image() {
  return ogImage({ title: "LaunchXd, side by side", line: "Next to Descript, CapCut, Premiere, HyperFrames, OrionEdits, OpenVibeCut and more." });
}
