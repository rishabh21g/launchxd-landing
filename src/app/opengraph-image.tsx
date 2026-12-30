import { RELEASED } from "@/lib/release";
import { SITE } from "@/lib/site";
import { OG, ogImage } from "@/lib/og";

export const alt = `LaunchXd. ${SITE.promise}. Beside it, one launch of a lamp as a thumbnail, a post${RELEASED ? ", a film on its timeline and a calendar" : " and a film on its timeline"}.`;
export const size = OG.size;
export const contentType = OG.contentType;

export default function Image() {
  return ogImage({ title: `${SITE.promise}.`, line: `AI video editor${RELEASED ? " and content studio" : ""}, on your own Claude plan.` });
}
