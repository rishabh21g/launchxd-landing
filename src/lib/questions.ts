import { BUYING, CLAIMS, IN_PRO, LICENCE, OWN_PLAN, PLANNED, PRO_PRICE, STAYS_FREE } from "./pricing";
import { RELEASED } from "./release";
import { SITE } from "./site";

/** Asked on the page, and given to search engines and AI answers word for word. */
export const QUESTIONS = [
  {
    ask: "What is LaunchXd?",
    tell: `LaunchXd is an open-source AI video editor. It makes launch films from a brief, edits videos you recorded, and designs thumbnails for them. AI agents do the work on your computer, and you say what should change. It runs on the Claude subscription you already have.${RELEASED ? " LaunchXd Pro is an app of its own that adds the content studio: posts, competitors, ideas and a calendar." : ""}`,
  },
  {
    ask: "Does it really run on my Claude subscription?",
    tell: "Yes. LaunchXd starts the Claude Code you already have and are signed in to, so its usage counts towards your own plan. LaunchXd itself has no account and no server. Codex can also edit videos and films; making a film from a brief needs Claude Code.",
  },
  {
    ask: "What does it cost?",
    tell: `${CLAIMS.films} You pay only for your own Claude or Codex plan. ${RELEASED ? `LaunchXd Pro, which adds the content studio, is ${PRO_PRICE}. ` : ""}Films are drawn with Remotion, which is free for individuals and companies of up to three people, and paid for larger ones.`,
  },
  ...(RELEASED
    ? [
        { ask: "How do I get Pro?", tell: `${BUYING} ${OWN_PLAN} The free app needs no key.` },
        { ask: "Is LaunchXd open source?", tell: LICENCE },
      ]
    : [{ ask: "Will LaunchXd stay free?", tell: `${STAYS_FREE} ${PLANNED} ${LICENCE}` }]),
  {
    ask: "How is it different from Descript or CapCut?",
    tell: "All three can cut a video by its transcript. LaunchXd also designs and animates a launch film from a brief, is open source, and runs on your own Claude plan. Descript and CapCut are finished apps that join several clips, which LaunchXd cannot do yet.",
  },
  {
    ask: "Can I edit a video I already have?",
    tell: "Yes. Drop in one MP4, MOV, WebM or MKV of up to 4 GB. Your file is copied and never changed. Speech is written down on your computer, in English for now. Joining several clips is not possible yet.",
  },
  {
    ask: "Does it edit every video the same way?",
    tell: "No. The agent first works out what your video is and who it is for, from what is said and from the caption you paste. It measures your own pace and pauses, then writes a plan with a reason for each edit. You can read that plan beside the film and ask for changes to it.",
  },
  {
    ask: "Can it match my brand?",
    tell: "Yes. Give your website, and it measures your colours, type and borders, and finds your logo and pictures. New films start from that. For a video you recorded, pick one of your brand's themes and its captions, titles, colours and grade change in one click. Reading your website uses your Claude plan and takes a minute or two.",
  },
  {
    ask: "Can it tell me what to post?",
    tell: RELEASED
      ? `Yes. ${IN_PRO} It reads the websites and YouTube channels of the competitors you choose, and suggests what you could post next, with an opening line, the text to post and links to what is behind each idea. X, LinkedIn and Instagram are read only if you turn that on, in your own Chrome, and those sites could limit your account for it.`
      : "Not yet. Ideas for what to post, competitors, carousels and a calendar are coming in LaunchXd Pro, an app of its own. LaunchXd makes and edits the videos.",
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
    tell: `Yes. Run ${SITE.macCommand} in a terminal and the same editor is put in Applications, in its own window. It is a download of about 160 MB for macOS 13 or newer, on Apple silicon or Intel. It is free and open source, and is not checked by Apple; the command checks that the download is the one that was published. Run it again to update.`,
  },
  {
    ask: "How long does an export take?",
    tell: "Often many minutes. A film is drawn at 60 frames a second, with several more for each picture that moves, to blur it as a camera does. Your own video is quicker, as no blur is added to it.",
  },
];
