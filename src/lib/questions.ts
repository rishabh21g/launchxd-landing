import { BUYING, CLAIMS, IDEAS_AND_LOOKS, LICENCE, LICENCE_NEXT, OWN_PLAN, PLANNED, PRO_PRICE, STAYS_FREE } from "./pricing";
import { RELEASED } from "./release";
import { SITE } from "./site";

/** Asked on the page, and given to search engines and AI answers word for word. */
export const QUESTIONS = [
  {
    ask: "What is LaunchXd?",
    tell: `LaunchXd is an ${RELEASED ? "" : "open-source "}AI video editor and content studio that takes you from an idea to a finished post. It learns your brand, suggests what to post, and makes launch films, video edits, ${RELEASED ? "thumbnails, and carousels for LinkedIn, Instagram and X" : "and thumbnails"}. AI agents do the work on your computer, and you say what should change. ${RELEASED ? "You post it yourself, or schedule it with Postiz." : "You publish the post yourself."} It runs on the Claude subscription you already have.`,
  },
  {
    ask: "Does it really run on my Claude subscription?",
    tell: "Yes. LaunchXd starts the Claude Code you already have and are signed in to, so its usage counts towards your own plan. LaunchXd itself has no account and no server. Codex can also edit videos and films; making a film from a brief needs Claude Code.",
  },
  {
    ask: "What does it cost?",
    tell: `${RELEASED ? `${CLAIMS.films} LaunchXd Pro is ${PRO_PRICE}, and is for planning what to make: more workspaces, ideas and clips without a limit, posts in your voice, trends and the calendar. ${OWN_PLAN}` : "LaunchXd is free and open source under the MIT licence. You pay only for your own Claude or Codex plan."} Films are drawn with Remotion, which is free for individuals and companies of up to three people, and paid for larger ones.`,
  },
  ...(RELEASED
    ? [
        { ask: "How do I get Pro?", tell: `${BUYING} Making and editing films needs no key.` },
        { ask: "Is LaunchXd open source?", tell: LICENCE },
      ]
    : [{ ask: "Will LaunchXd stay free?", tell: `${STAYS_FREE} ${PLANNED} ${LICENCE_NEXT}` }]),
  {
    ask: "How is it different from Descript or CapCut?",
    tell: `All three can cut a video by its transcript. LaunchXd also designs and animates a launch film from a brief${RELEASED ? "" : ", is open source,"} and runs on your own Claude plan. Descript and CapCut are finished apps that join several clips, which LaunchXd cannot do yet.`,
  },
  {
    ask: "Can I edit a video I already have?",
    tell: `Yes. Drop in one MP4, MOV, WebM or MKV of up to ${RELEASED ? "2 GB and 30 minutes" : "4 GB"}. Your file is copied and never changed. Speech is written down on your computer, in English for now. Joining several clips is not possible yet.`,
  },
  {
    ask: "Does it edit every video the same way?",
    tell: "No. The agent first works out what your video is and who it is for, from what is said and from the caption you paste. It measures your own pace and pauses, then writes a plan with a reason for each edit. You can read that plan beside the film and ask for changes to it.",
  },
  {
    ask: "Can it match my brand?",
    tell: "Yes. Give your website, and it measures your colours, type, borders and logo, and looks up your customers and competitors on the web. New films start from that. For a video you recorded, pick one of your brand's themes and its captions, titles, colours and grade change in one click. The research uses your Claude plan and takes a few minutes.",
  },
  {
    ask: "Can it tell me what to post?",
    tell: `Yes. It reads the websites and YouTube channels of the competitors you choose, and suggests what you could post next, with an opening line, the text to post and links to what is behind each idea. X, LinkedIn and Instagram are read only if you turn that on, in your own Chrome, and those sites could limit your account for it.${RELEASED ? ` ${IDEAS_AND_LOOKS}` : ""}`,
  },
  {
    ask: "Can it use 3D models?",
    tell: "Yes. Add a GLB file from the start screen or in the chat, or let the agent look for a free one. It can turn the model, take it apart, light it and pin labels to it. Files compressed with Draco are not read yet.",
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
    tell: `Yes. Run ${SITE.macCommand} in a terminal and the same editor is put in Applications, in its own window. It is a download of about 160 MB for macOS 13 or newer, on Apple silicon or Intel. It is free ${RELEASED ? "to install" : "and open source"}, and is not checked by Apple; the command checks that the download is the one that was published. Run it again to update.`,
  },
  {
    ask: "How long does an export take?",
    tell: "Often many minutes. A film is drawn at 60 frames a second, with several more for each picture that moves, to blur it as a camera does. Your own video is quicker, as no blur is added to it.",
  },
];
