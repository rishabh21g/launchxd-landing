import { CLAIMS, IDEAS_AND_LOOKS, PRO_PRICE } from "./pricing";
import { RELEASED, today } from "./release";
import type { Mood } from "./site";

/** When the guides were last read against LaunchXd's own code. */
export const WRITTEN = "2026-12-29";

export type Guide = {
  slug: string;
  /** the heading, and the text of links to it */
  name: string;
  /** for search results: under 60 characters, and under 155 */
  title: string;
  description: string;
  /** the direct answer, in under 50 words */
  answer: string;
  mood: Mood;
  /** the feature whose moving picture is shown */
  demo?: string;
  steps: { do: string; how: string; say?: string }[];
  facts: { name: string; line: string; rows: [string, string][] };
  /** what it does not do */
  not: string[];
  asks: { ask: string; tell: string }[];
  /** features this leans on, by slug */
  features: string[];
  /** about something that is not on npm yet */
  soon?: boolean;
};

/** Pages that answer one search each. Facts come from LaunchXd's README, docs/GUIDE.md and code; keep them in step. */
export const GUIDES = today<Guide>([
  {
    slug: "product-launch-video",
    name: "Make a product launch video",
    title: "How to make a product launch video with AI | LaunchXd",
    description: "Write a short brief, add your product's link, and agents build the film on your own computer. The steps, a 30 second outline, and the limits.",
    answer: "Write down who the product is for and the one thing it changes. Give LaunchXd that brief and your product's link. Agents build an animated film on your computer, using your own Claude subscription. You then click anything in it and say what should change.",
    mood: "rolling",
    demo: "launch-films",
    steps: [
      { do: "Write one sentence first", how: "Say who needs what, and what your product changes for them. If a friend cannot repeat it, the film will not fix it. Leave out every feature that does not support that sentence." },
      { do: "Start LaunchXd", how: "You need Node.js 22 or later, FFmpeg, and Claude Code, signed in. The command installs the agents and opens the start screen in your browser.", say: "npx launchxd" },
      { do: "Describe one connected example", how: "Follow one person through one task from start to finish. That is easier to remember than a list of features.", say: "Make a 20-second launch film for our translator. Show how one invitation changes when you write to a friend instead of a client." },
      { do: "Add what is real", how: "Add your product's link, a logo and screenshots, so the film can use your own words and pictures. A link to a post you like sets the pace and look. Then pick a shape and a length, and press Create film." },
      { do: "Change it by pointing", how: "The film appears scene by scene while it is made. Click a word or a picture and type what should change. Keep the change or undo it." },
      { do: "Export it", how: "Press Export and choose the size, up to 4K, and a folder. Tick more than one shape if the film also goes on a phone screen." },
    ],
    facts: {
      name: "A 30 second outline",
      line: "One way to spend the time. Change it when your product needs something else.",
      rows: [
        ["0 to 4 seconds", "Name the task or the problem in the words of the person who has it. Say what the product is early."],
        ["4 to 10 seconds", "Show the product doing that task, large enough to read on a phone."],
        ["10 to 20 seconds", "Follow the same example to its result. Show what changed on the screen."],
        ["20 to 26 seconds", "Answer one doubt, or show the hardest case."],
        ["26 to 30 seconds", "The name, and where to find it."],
      ],
    },
    not: [
      "It does not film people or places. Without footage of your own, the film is motion graphics, type and your product's pictures.",
      "It does not know your numbers or your customers. Give it the facts, and check each claim before you post.",
      "Making a film from a brief needs Claude Code. Codex can edit videos and films, but does not start one from a brief.",
    ],
    asks: [
      { ask: "How long should a launch video be?", tell: "Long enough for one example and its result. The films on this site run from 15 to 43 seconds. If you are unsure, start with 20 to 30 seconds and add time only when something cannot be understood." },
      { ask: "Do I need to appear on camera?", tell: "No. A film from a brief has no camera in it. If you do want to speak, the talking-head agent edits your take, or writes a script and a shot list before you record." },
      { ask: "What does it cost?", tell: `${CLAIMS.films} Its work counts towards your own Claude plan. Films are drawn with Remotion, which is free for individuals and companies of up to three people, and paid for larger ones.` },
    ],
    features: ["launch-films", "your-pages", "inspiration", "point-and-say", "export"],
  },
  {
    slug: "edit-video-with-claude",
    name: "Edit a video with Claude",
    title: "How to edit a video with Claude Code | LaunchXd",
    description: "Cut pauses, add captions and zooms, and change your video by typing. LaunchXd gives Claude Code a timeline, a transcript and an export button.",
    answer: "Claude cannot open a video file by itself. It needs tools that write down the speech, make the cuts and draw the result. LaunchXd adds those to Claude Code, with a timeline and a transcript beside the chat. Run npx launchxd, drop in your video and say what to do.",
    mood: "cutting",
    demo: "edit-it-for-me",
    steps: [
      { do: "Get the three things it needs", how: "Install Node.js 22 or later, FFmpeg, and Claude Code, and sign in to Claude Code with your own plan. On a Mac, brew install ffmpeg does the second one." },
      { do: "Open the editor", how: "This installs the agents and opens the editor in your browser. Choose to edit a video on the start screen.", say: "npx launchxd" },
      { do: "Add your video", how: `Drop in one MP4, MOV, WebM, M4V or MKV of up to ${RELEASED ? "2 GB and 30 minutes" : "4 GB"}. It is copied, and your own file is never changed. Speech is written down on your computer.` },
      { do: "Ask for the whole edit, or one thing", how: "Press Edit it for me for cuts, captions, titles, zooms and sound in one go. Or type a single change.", say: "Cut the pauses. Zoom in when I say the price." },
      { do: "Correct it by hand", how: "Drag over words in the transcript and press Delete to cut them. Split with S, trim by dragging an edge, and undo with Cmd or Ctrl and Z. This part uses no agent." },
      { do: "Export", how: "Press Export, or type it with a size and a folder.", say: "Export in 4K to ~/Desktop as launch" },
    ],
    facts: {
      name: "What to type",
      line: "Plain sentences work. These are a start.",
      rows: [
        ["To shorten it", "Cut the pauses and the filler words, and leave a short breath between sentences."],
        ["To add captions", "Add captions, two or three words at a time."],
        ["To point at something", "Zoom in on the price when I say it, then come back."],
        ["To fix the sound", "The music drowns my voice. Mix it again."],
        ["To see a plan first", "/plan Make this a 45 second announcement."],
        ["To do it all", "/full-edit"],
      ],
    },
    not: [
      "It edits one video at a time. Joining several clips is not possible yet.",
      "Speech is transcribed in English for now.",
      "It does not run without an agent plan of your own, except for cuts and settings you make by hand.",
      "An edit can be wrong. Every cut can be brought back, so watch the result before you export.",
    ],
    asks: [
      { ask: "Can I use my Claude subscription instead of an API key?", tell: "Yes. LaunchXd starts the Claude Code you are signed in to, so its work counts towards your plan. LaunchXd has no account and no key of its own." },
      { ask: "Does Claude see my video?", tell: "The file stays on your computer. The agent reads the transcript and may look at still frames, so those go to Anthropic under your own account." },
      { ask: "Can I use Codex instead?", tell: "Yes, for edits. Switch at the top of the editor. In a whole edit, Codex does the cut and the look, not the sound." },
      { ask: "Do I have to use the terminal?", tell: "Only to start it. On a Mac, npx launchxd@latest app puts the same editor in Applications, in its own window." },
    ],
    features: ["edit-it-for-me", "cut-by-words", "timeline", "captions-titles-zooms", "chat"],
  },
  {
    slug: "youtube-thumbnails-for-your-brand",
    name: "Make thumbnails that fit your brand",
    title: "YouTube thumbnails that match your brand | LaunchXd",
    description: "Keep the type, colours and layout steady, and change the idea each time. How to do that by hand, and how LaunchXd makes three options from your video.",
    answer: "Keep your type, your colours and the place of your words the same, and change the subject every time. LaunchXd does this from the video itself: it makes three different ideas from its frames and scenes, in the video's own type and colours, and you pick one.",
    mood: "showing",
    demo: "thumbnails",
    steps: [
      { do: "Write the promise", how: "Finish this sentence: someone who wants this clicks, and gets that. If the video does not deliver it, choose another promise." },
      { do: "Save your brand once", how: "Give your website and press Research my brand. It measures your colours and type and collects your logos. Check them, and change what is wrong. New films start from this kit." },
      { do: "Ask for three options", how: "Open the thumbnails from the Export window and press Make 3 options, or type the command in the chat. Each option starts from a different idea, not the same idea in three colours.", say: "/launchxd-thumbnail" },
      { do: "Judge them small", how: "Look at each one as wide as two thumbs. You should see one subject and read the words at once. The agent makes the same check." },
      { do: "Pick one, then the other shapes", how: "Press Make other sizes. The picture is laid out again for wide, tall, square and 4:5, not just cropped. Then save it and upload it yourself." },
    ],
    facts: {
      name: "What stays, what changes",
      line: "A series is recognised by what stays. A single video is chosen for what changes.",
      rows: [
        ["Keep the type", "One font and weight for every cover."],
        ["Keep the colours", "One accent, used for the word or the thing that matters."],
        ["Keep it short", "Five words at most, and not the title again."],
        ["Keep a corner free", "YouTube puts the length of the video at the bottom right."],
        ["Change the subject", "A real thing from this video: a screen, an object, a face that means it."],
        ["Change the layout a little", "If every cover looks the same, people cannot tell a new video from an old one."],
      ],
    },
    not: [
      "It does not promise more clicks. It has no analytics and does not test one cover against another.",
      "It does not change a face, or add people who were not there.",
      "It does not upload anything to YouTube.",
      "Making thumbnails needs an agent with a terminal, such as Claude Code, on your own plan.",
    ],
    asks: [
      { ask: "What size should a YouTube thumbnail be?", tell: "YouTube asks for 1280 by 720 pixels, which is 16:9. LaunchXd makes it at 1920 by 1080, as a JPEG under 2 MB." },
      { ask: "Can I add a thumbnail to a YouTube Short?", tell: "YouTube's help page says a custom thumbnail cannot be uploaded for a Short. Build the cover into the video as a frame, then pick that frame in the YouTube app." },
      { ask: "Does it work with a video I did not make in LaunchXd?", tell: "Yes. Add the video to LaunchXd first. The agent reads its frames, and takes its type and colours from what it sees." },
    ],
    features: ["thumbnails", "brand-research", "brand-themes", "checks"],
  },
  {
    slug: "resize-video-for-social-media",
    name: "Turn one video into every shape",
    title: "Resize one video for YouTube, Reels and LinkedIn | LaunchXd",
    description: "Export one video as 16:9, 9:16, 1:1 and 4:5 in one go. Which shape goes where, how to choose what stays in, and what to check before you post.",
    answer: "Make the video once, then export it in the shape each site shows best: 16:9 for YouTube, 9:16 for Reels, Shorts and TikTok, 4:5 or 1:1 for feeds. In LaunchXd you tick the shapes in the Export window and get one file for each.",
    mood: "ready",
    demo: "export",
    steps: [
      { do: "Finish the video first", how: "Cut it, caption it and watch it once in its own shape. A change you make later means exporting every shape again." },
      { do: "Open Export and tick the shapes", how: "Choose from 16:9, 9:16, 1:1 and 4:5. You can also ask for them in the chat.", say: "Export for YouTube and Instagram" },
      { do: "Choose Fill or Whole picture", how: "Fill makes your own video cover the new shape. Whole picture keeps all of it, on a blurred backdrop." },
      { do: "Move the crop", how: "With Fill, the preview shows what stays in. Move the slider until the face or the product is inside. Titles and captions are laid out again for the new shape." },
      { do: "Export and look at each file", how: "Each file is named after its shape, such as launch-9x16.mp4. Watch the tall one on a phone before you post it." },
    ],
    facts: {
      name: "Which shape goes where",
      line: "Sites accept more than one. These are safe choices.",
      rows: [
        ["16:9, wide", "YouTube, your website, X and LinkedIn when people watch on a computer."],
        ["9:16, tall", "Instagram Reels, YouTube Shorts and TikTok. Keep words away from the bottom and the right side, where buttons sit."],
        ["4:5, a little tall", "The Instagram and LinkedIn feeds. It takes more of a phone's screen than a wide video."],
        ["1:1, square", "The X and LinkedIn feeds."],
      ],
    },
    not: [
      "It does not follow a moving person across the frame by itself. You choose the crop.",
      "A film made from a brief is always exported whole, on a blurred backdrop, in any shape but its own. For a tall film that fills the screen, choose the tall shape before it is made.",
      "Graphics drawn for one shape may need a change for another.",
      "It does not post the files. You upload them yourself.",
    ],
    asks: [
      { ask: "Does resizing lower the quality?", tell: "A filled shape is drawn from the source, not cut from a finished export. Filling a tall shape from a wide recording does use a smaller part of the picture, so start with 4K footage when you can." },
      { ask: "Does each shape take extra time?", tell: "Yes. Each filled shape is drawn by itself and adds its own time. Backdrops add little." },
      ...(RELEASED ? [{ ask: "Can one video also become a text post?", tell: "Yes. In Posts, say what the video is about, and the agent designs images for X or a carousel for LinkedIn, with the text to go with them. It works from what you write, not from the video file." }] : []),
    ],
    features: ["export", "captions-titles-zooms", "cut-by-words", "thumbnails"],
  },
  {
    slug: "linkedin-carousel-pdf",
    soon: true,
    name: "Make a LinkedIn carousel as a PDF",
    title: "How to make a LinkedIn carousel PDF with AI | LaunchXd",
    description: "A LinkedIn carousel is a PDF with one slide on each page. Slide size, a simple outline, and how to make one in your brand's own style.",
    answer: "A LinkedIn carousel is a PDF, posted as a document, with one slide on each page. Make every page the same size: 1080 by 1350 pixels works well on a phone. LaunchXd designs the slides in your brand's style and gives you the PDF and the text to post.",
    mood: "showing",
    demo: "brand-research",
    steps: [
      { do: "Choose one thing to say", how: "Finish this sentence: after this post, the reader knows that. If the sentence needs an \"and\", you have two posts." },
      { do: "Save your brand", how: "Start LaunchXd, add your website and press Research my brand. It measures your colours and type, and collects your logos and pictures.", say: "npx launchxd" },
      { do: "Pick a style, once", how: "In Posts, press Design 3 styles. Each is the cover of a real first post. Pick one, and every later post follows it, so they look like one series." },
      { do: "Say what the post is about", how: "Choose LinkedIn carousel, type the subject and press Make post. An idea from your research can be the start too.", say: "Paste your SQL and see the tables. Show the three steps, and end on what you can do with the diagram." },
      { do: "Read every slide", how: "Rewrite the text, or ask for a change. What only you know, such as a number, is asked for and left open. Fill it in, or take the claim out." },
      { do: "Post it yourself", how: "Press Open LinkedIn. The PDF is saved, the text is copied and the site opens. There, press +, then Document, add the PDF and paste the text." },
    ],
    facts: {
      name: "What you can make",
      line: "The same brand style works for LinkedIn, Instagram and X.",
      rows: [
        ["LinkedIn carousel", "5 to 10 slides, 1080 by 1350 pixels, in one PDF. Each slide is also saved as a picture."],
        ["LinkedIn image", "One picture, 4:5 or square."],
        ["X image", "One wide picture."],
        ["X set", "Two to four pictures in one post. X does not take a PDF."],
        ["First slide", "A situation the reader knows, or a claim they can check. Not only a topic."],
        ["Last slide", "Something useful by itself, such as the whole list on one page."],
      ],
    },
    not: [
      "It never signs in to LinkedIn or X, never asks for your password, and posts nothing without your yes.",
      "It has no analytics. Scheduling is in the calendar, through your own Postiz account, and is part of LaunchXd Pro.",
      "It does not make up numbers, customers or quotes.",
      "Designing styles and posts uses your own Claude or Codex plan.",
    ],
    asks: [
      { ask: "Why a PDF and not images?", tell: "On LinkedIn, a post that people swipe through is a document. Several images in one post are shown as a grid instead." },
      { ask: "Can a carousel have a video in it?", tell: "No. Pages of a PDF are still pictures. Post the video by itself, and use the carousel for the steps or the result." },
      { ask: "Where are my posts kept?", tell: "On your computer only, in a folder of their own for each brand. The agent that designs them sends what it reads to Anthropic or OpenAI, under your own account." },
    ],
    features: ["brand-research", "what-to-post", "your-account"],
  },
  {
    slug: "competitor-content-research",
    name: "See what your competitors post",
    title: "Competitor content research for small teams | LaunchXd",
    description: "Pick a few competitors, look at what they post and how often, and answer it with your own angle. The steps by hand, and what LaunchXd can read for you.",
    answer: "Pick three to six competitors, note what each one posts and how often, and look for questions nobody answers well. LaunchXd can do the reading: it checks their websites and YouTube channels, and suggests posts of your own, each with links to what is behind it.",
    mood: "curious",
    demo: "what-to-post",
    steps: [
      { do: "Start from your own site", how: "Run LaunchXd, add your website and press Research my brand. It reads your site, then searches the web for your customers and for up to six competitors.", say: "npx launchxd" },
      { do: "Choose who counts", how: "Add the competitors that your customers would really compare you with, and turn down the rest. You can add others yourself, with their website and channels." },
      { do: "Look at how they post", how: "How you all post shows how often each of you posts and what does well. Look for a subject they return to, and one they leave out." },
      { do: "Read the ideas", how: `Press Check now, or ${RELEASED ? "with Pro " : ""}let it look once a day when you open LaunchXd. Each idea has an opening line, the text to post, and links to the posts it answers. Open those links before you trust the idea.` },
      { do: "Make the one you believe in", how: "Press Make this to start a film or a post from it. The brief is yours to change. Take the question your competitor raised, and give your own answer." },
    ],
    facts: {
      name: "What it reads",
      line: "Only what is public, or what you can see yourself.",
      rows: [
        ["Websites and blogs", "The feed, or the posts a page links to. No sign-in, and no cost."],
        ["YouTube", "The newest videos and Shorts, with their views where YouTube shows them. No sign-in, and no cost."],
        ["X, LinkedIn, Instagram", "The newest posts, in your own Chrome. Off until you turn it on, and it needs Claude Code with its Chrome extension."],
        ["Your customers", "Searched on the web, with a source for each claim, or a note that it is a guess."],
      ],
    },
    not: [
      "It has no analytics. It cannot see a competitor's reach, ads or sales, only what their pages show.",
      "It does not copy posts. An idea is an angle for your own brand, and the words are yours to rewrite.",
      "X, LinkedIn and Instagram restrict automated reading and could limit your account. That is why it is off, and why you decide.",
      "With Codex, the research goes by your own site and finds no competitors.",
    ],
    asks: [
      { ask: "Is it free?", tell: `${RELEASED ? `Up to a limit. ${IDEAS_AND_LOOKS} It is ${PRO_PRICE}.` : "Yes for now. Competitors and ideas are a preview of LaunchXd Pro, open to everyone. Reading websites and YouTube costs nothing."} The research and the ideas use your own Claude plan.` },
      { ask: "How many competitors should I follow?", tell: "Few enough that you read their posts yourself. Three to six is a good start for a small team." },
      { ask: "Does it run when LaunchXd is closed?", tell: `The look at your competitors does not. It waits until you open LaunchXd${RELEASED ? ". With Pro it then" : ", then"} looks at most once a day by itself. Check now looks at once.` },
    ],
    features: ["what-to-post", "brand-research", "launch-films"],
  },
  {
    slug: "content-calendar-for-small-teams",
    soon: true,
    name: "Keep a content calendar you can finish",
    title: "Content calendar for founders and small teams | LaunchXd",
    description: "Plan one idea for each channel, with its film, text and time in one place. A simple weekly rhythm, and what LaunchXd's calendar does and does not do.",
    answer: "Plan fewer posts, and give each one a date, a channel, a file and its text. LaunchXd's calendar keeps those together and says when it is time. You post by hand, or schedule it with your own Postiz account. It lives on one computer, so in a small team one person keeps it.",
    mood: "ready",
    steps: [
      { do: "Decide what you can keep up", how: "Count the hours you really have, not the posts you wish for. One good film, used on several channels, is a fair week for one person." },
      { do: "Set up your brand and channels", how: "Start LaunchXd, make a workspace for your brand, and choose where you post: YouTube, X, LinkedIn, Instagram or TikTok.", say: "npx launchxd" },
      { do: "Fill it from ideas", how: "Open Calendar. Ideas that have no date yet wait at the side. Drag one to a day, or press New plan to start your own." },
      { do: "Give each channel its own text", how: "One plan can go to several channels. Use the same text and time everywhere, or write each one by itself. It warns you when a text is too long for a channel." },
      { do: "Attach what is finished", how: "Pick the film or the post it belongs to. When the day comes, the calendar hands over the shape that suits the channel, and holds back a video from before your last change." },
      { do: "Post it, then mark it", how: "While LaunchXd is open, it tells you when it is time. Copy the text, open the site, add the file and post. Then press Mark as posted. Or connect Postiz and press Schedule with Postiz: you see the account, time, text and files, and say yes." },
    ],
    facts: {
      name: "A week for one person",
      line: "An example, not a rule. Move the days to suit you.",
      rows: [
        ["Monday", "Choose one idea, and write the one sentence people should remember."],
        ["Tuesday", "Make the film, or record and cut it."],
        ["Wednesday", "Post it on your main channel, with its own thumbnail."],
        ["Thursday", "Post the tall version, and answer the comments from the day before."],
        ["Friday", "Turn the same point into a carousel, and note what to try next."],
      ],
    },
    not: [
      "Nothing goes out by itself. You post it, or say yes to each post that Postiz sends.",
      "It has no shared logins, comments or approvals. For several editors in one calendar, use a shared sheet or a scheduling service.",
      "It has no analytics, so it cannot tell you the best time to post.",
      "Reminders show while LaunchXd is open, not on your phone.",
    ],
    asks: [
      { ask: "Is the calendar free?", tell: `No. It is part of LaunchXd Pro, which is ${PRO_PRICE}. Making the films you plan is free.` },
      { ask: "How far ahead should I plan?", tell: "One or two weeks is enough for most small teams. Keep later ideas without a date, so moving them costs nothing." },
      { ask: "Can it post to Instagram or LinkedIn for me?", tell: "Through Postiz, yes. Connect your own Postiz account, and it posts at the time you planned once you have said yes. Without it, LaunchXd saves the files, copies the text and opens the site, and you press the button there." },
      { ask: "Does the calendar use my Claude plan?", tell: "Planning, moving and marking posts does not. Asking for ideas, films or posts does." },
    ],
    features: ["what-to-post", "export", "thumbnails", "your-account"],
  },
]);

export const guide = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const guidesWith = (feature: string) => GUIDES.filter((g) => g.features.includes(feature));
