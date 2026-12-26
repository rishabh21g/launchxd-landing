import { Accent } from "@/components/brand";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SITE } from "@/lib/site";

const QUESTIONS = [
  {
    ask: "Does it really run on my Claude subscription?",
    tell: "Yes. LaunchXd starts the Claude Code you already have and are signed in to, so its usage counts towards your own plan. LaunchXd itself has no account and no server. Codex can also edit videos and films; making a film from a brief needs Claude Code.",
  },
  {
    ask: "What does it cost?",
    tell: "LaunchXd is free and open source under the MIT licence. You pay only for your own Claude or Codex plan. Films are drawn with Remotion, which is free for individuals and companies of up to three people, and paid for larger ones.",
  },
  {
    ask: "Can I edit a video I already have?",
    tell: "Yes. Drop in one MP4, MOV, WebM or MKV of up to 4 GB. Your file is copied and never changed. Speech is written down on your computer, in English for now. Joining several clips is not possible yet.",
  },
  {
    ask: "Is my video uploaded anywhere?",
    tell: "The video file stays on your computer. To make an edit, the agent reads the transcript and may look at still frames, so those go to Anthropic or OpenAI under your own account.",
  },
  {
    ask: "How does inspiration from a post work?",
    tell: "Paste a link to a post whose style you like. The Inspire agent measures its pace, layout and type, and your film follows them with your own words and pictures. It needs Python 3.10 or later.",
  },
  {
    ask: "Is there a Mac app?",
    tell: `Not yet. Today it opens in your browser with ${SITE.command}. The same editor in its own window is coming.`,
  },
  {
    ask: "How long does an export take?",
    tell: "Often many minutes. A film is drawn at 60 frames a second, with several more for each picture that moves, to blur it as a camera does. Your own video is quicker, as no blur is added to it.",
  },
];

export function Questions() {
  return (
    <section id="questions" className="gutter py-28 sm:py-40">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div>
          <h2 className="text-title font-medium">
            Before you <Accent>roll</Accent>
          </h2>
          <p className="mt-6 text-muted-foreground">
            Something else?{" "}
            <a href={`${SITE.repo}/issues`} className="text-foreground underline decoration-foreground/40 underline-offset-4 hover:decoration-flare">
              Ask on GitHub
            </a>
          </p>
        </div>
        <Accordion>
          {QUESTIONS.map(({ ask, tell }) => (
            <AccordionItem key={ask}>
              <AccordionTrigger>{ask}</AccordionTrigger>
              <AccordionContent>{tell}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
