import { AudioLines, Clapperboard, Download, Palette, Sparkles, WandSparkles } from "lucide-react";
import Image from "next/image";
import { Accent } from "@/components/brand";
import { GooeyTextReveal } from "@/components/ui/gooey-text-reveal";

const ROOMS = [
  { icon: Clapperboard, name: "Launch trailers", text: "Describe the product, add its link, and watch the film appear scene by scene." },
  { icon: Sparkles, name: "Inspiration", text: "Paste a post from X, YouTube, LinkedIn or Instagram. Its pace and layout carry over, never its frames." },
  { icon: WandSparkles, name: "Edit it for me", text: "One press cuts your video and adds captions, titles, zooms, music and sound. One undo takes it back." },
  { icon: Palette, name: "Your style", text: "Save the colours, captions and cutting habits of one video, and use them on the next." },
  { icon: AudioLines, name: "Sound", text: "Effects land on the cut, music stays under the voice, and loudness is checked." },
  { icon: Download, name: "Export", text: "Up to 4K and 120 fps, with motion blur, saved to any folder on your computer." },
];

/** The real editor, and what there is in it. */
export function Studio() {
  return (
    <section id="studio" className="gutter py-28 sm:py-40">
      <div className="mx-auto max-w-7xl">
        <GooeyTextReveal mode="scroll">
          <h2 className="max-w-[16ch] text-title font-medium">
            A whole studio in one <Accent>window</Accent>
          </h2>
        </GooeyTextReveal>
        <p className="mt-6 max-w-[52ch] text-lede text-muted-foreground">
          The chat is on the left, your film in the middle, and the controls on the right. It opens in your browser and runs on your computer.
        </p>
        <Image
          src="/editor.webp"
          alt="The LaunchXd editor. The chat lists past changes; in the film, a headline is picked and a change is being typed under it."
          width={1545}
          height={784}
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="mt-14 w-full rounded-xl border"
        />
        <dl className="mt-16 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {ROOMS.map(({ icon: Icon, name, text }) => (
            <div key={name}>
              <dt className="flex items-center gap-2.5 text-lg font-medium">
                <Icon aria-hidden className="size-5 text-flare" />
                {name}
              </dt>
              <dd className="mt-2 max-w-[42ch] text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
