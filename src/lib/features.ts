import { AGENTS } from "./agents";
import { FREE_CLIPS, IDEAS_AND_LOOKS, IN_PRO } from "./pricing";
import { coming, RELEASED, today } from "./release";

const ALL_GROUPS = [
  { id: "make", name: "Make", line: "Start from a sentence, a link or a post." },
  { id: "edit", name: "Edit", line: "Bring your own video." },
  { id: "change", name: "Change", line: "Nothing is final until you say so." },
  { id: "finish", name: "Finish", line: "Sound, checks and the file you post." },
  { id: "plan", name: "Plan", line: "What to make next, and when it goes out." },
  { id: "run", name: "Run", line: "Your computer, your account, your agent." },
] as const;
export type Group = (typeof ALL_GROUPS)[number]["id"];

export type Feature = {
  slug: string;
  group: Group;
  name: string;
  /** one line, for the list and the search result */
  line: string;
  /** what it does, in full */
  points: string[];
  /** something to type into the chat, or a command to run */
  say?: string;
  /** what it needs, or cannot do */
  note?: string;
  /** not in the published version yet: see lib/release.ts */
  soon?: boolean;
  /** a film in lib/films.ts of this kind */
  film?: string;
};

/** Everything LaunchXd can do. Facts come from its README, docs/GUIDE.md and cli/README.md; keep them in step. */
const ALL: Feature[] = [
  {
    slug: "launch-films",
    group: "make",
    name: "Launch films from a brief",
    line: "Describe your launch and watch the film appear, scene by scene.",
    points: ["Add your product's link, a logo and screenshots, then pick a shape and a length.", "Agents make several scenes at a time, and the film appears in the same window while they work.", "You get the film and its source, so any line, colour or move can be changed later."],
    say: "Make a 20-second launch film for our translator. Show how one invitation changes when you write to a friend instead of a client.",
    note: "Making a film from a brief needs Claude Code.",
    film: "traxy",
  },
  {
    slug: "inspiration",
    group: "make",
    name: "Start from a post you love",
    line: "Paste a link. Its pace and look carry over, never its frames.",
    points: ["Works with posts from YouTube, X, LinkedIn and Instagram, or a clip of your own.", "It measures the cuts, pace, colours, layout and sound, and writes them down as a style.", "The finished film is compared with the post row by row, and fails the check if a frame is a near-copy."],
    say: "Make a launch film for our CLI in the style of this post.",
    note: "Needs Python 3.10 or later. It never gets around a paywall, a private account or DRM.",
    film: "homy",
  },
  {
    slug: "your-pages",
    group: "make",
    name: "It reads your product's page",
    line: "Put a link in the brief and the film uses your real words and pictures.",
    points: ["The editor opens the page and gives its words, look and pictures to the agent.", "A few sites, such as X, only open in a real browser. The editor asks once before using your Chrome.", "In your Chrome it can only look and scroll. Every click and key is refused."],
    say: "Make a film for the product on this page. Use its own screenshots.",
    note: "Opening links in your Chrome needs the Claude extension.",
    film: "contextdev",
  },
  {
    slug: "brand-research",
    group: "make",
    name: "It learns your brand",
    line: "Give your website. It finds your look, your customers and your competitors.",
    points: ["It measures your colours, borders, corners and type, and collects your logos, pictures and share card.", "Then it searches the web for the problem you solve, your ideal customers, and whom you compete with.", "Every claim shows its source or says it is a guess. Change anything, and it stays changed.", "New films start with your brand in them."],
    note: "Takes a few minutes and uses your Claude plan. With Codex it goes by your site alone.",
    film: "godraw",
  },
  {
    slug: "what-to-post",
    group: "make",
    name: "Know what to post next",
    line: "It looks at what your competitors post, and brings you ideas of your own.",
    points: ["Each idea has an opening line, the text to post, and links to what is behind it.", "Press Make this, and the brief for the film is written for you to change.", RELEASED ? "It looks at their websites and YouTube when you ask. With Pro it also looks by itself, once a day when you open LaunchXd." : "It looks at their websites and YouTube once a day when you open LaunchXd, or when you ask."],
    note: `X, LinkedIn and Instagram are read in your own Chrome, only if you turn that on. These sites restrict automated reading and could limit your account. ${RELEASED ? IDEAS_AND_LOOKS : "A preview of LaunchXd Pro, open to everyone for now."}`,
  },
  {
    slug: "motion-and-type",
    group: "make",
    name: "Motion and kinetic type",
    line: "A library of motion pieces, real 3D models and measured lettering.",
    points: ["Watch the library's pieces move, pick one, and click where it goes.", "Add a 3D model of your product as a GLB file. Turn it, take it apart, or pin labels to it.", "Words are set with measured baselines and spacing, so they hold still through a cut.", "Films are built in React with Remotion, or in Python for effects-heavy work."],
    say: "Bring the headline in word by word, on the beat.",
    film: "escape",
  },
  {
    slug: "talking-head",
    group: "make",
    name: "Talking-head films",
    line: "From raw footage, a finished video, or nothing but an idea.",
    points: ["With raw footage, it finds the story and cuts the fillers, retakes and dead air.", "With a finished video, it adds captions, words beside the speaker, number cards and cutaways.", "With nothing yet, it writes the script, a teleprompter and a shot list."],
    say: "Turn this take into a 45-second announcement. Stay on my face for the personal lines.",
    film: "onehand",
  },
  {
    slug: "edit-it-for-me",
    group: "edit",
    name: "Edit it for me",
    line: "One press for the whole edit. One undo takes it back.",
    points: ["Paste your post's caption. The agent works out who the video is for, and paces the edit to the way you speak.", "It cuts, then adds captions, titles, zooms and sound where they help, with a reason for each.", "Read those reasons in the Plan tab, change the plan, and the edit follows."],
    say: "/full-edit",
    note: "Codex does the cut and the look, not the sound.",
    film: "deepline",
  },
  {
    slug: "cut-by-words",
    group: "edit",
    name: "Cut by the words",
    line: "Delete a sentence and it leaves the video.",
    points: ["Drag over words and press Delete. What is cut stays, struck through, and can come back.", "Find cuts lists every pause and filler word. Listen to any of them, then cut them together.", "Speech is written down on your computer."],
    say: "Cut the pauses.",
    note: "Speech is transcribed in English for now.",
  },
  {
    slug: "timeline",
    group: "edit",
    name: "A real timeline",
    line: "Split, trim, move and delete by hand, beside the chat.",
    points: ["S splits at the playhead. Q and W cut off what is before or after it.", "Drag an edge back out to bring something back.", "Go on cutting while an edit runs. It waits only for an export."],
  },
  {
    slug: "captions-titles-zooms",
    group: "edit",
    name: "Captions, titles, zooms and graphics",
    line: "Each title, zoom and graphic is a block you can drag.",
    points: ["Move it, trim it, and set its words, place, size and colours.", "Click a title in the film, on the timeline or in the list.", "Add a title or a zoom by hand, or ask for a graphic in the chat."],
    say: "Zoom in when I say the price.",
  },
  {
    slug: "video-from-a-post",
    group: "edit",
    name: "Edit the video in a post",
    line: "Paste its link and it becomes your footage.",
    points: ["The video is downloaded with its sound and what is said in it.", "Then edit it like any other: by asking, by its words or on the timeline."],
    say: "Edit the video in this post.",
    note: "Use only videos you have the right to use.",
  },
  {
    slug: "point-and-say",
    group: "change",
    name: "Point at it, say it",
    line: "Click anything in the film and type what should change.",
    points: ["Click one thing, or drag a box round several.", "The agent edits the source and the picture updates. Keep the change or undo it.", "Add up to six pictures and one clip to a change, and say what they are for."],
    say: "Drop it in like it has weight.",
  },
  {
    slug: "controls",
    group: "change",
    name: "Controls for your own hands",
    line: "Set colours, captions, zoom, grade and music level yourself.",
    points: ["The film changes as you do.", "Undo takes back these changes too.", "You can work while the agent does. If you both change the same thing, yours is kept."],
    note: "These controls are for your own videos. Films made by agents are changed by asking.",
  },
  {
    slug: "brand-themes",
    group: "change",
    name: "Your brand in one click",
    line: "Put your brand's look on a video you recorded.",
    points: ["Up to four themes are made from your colours and fonts. One click changes the captions, titles, colours and grade.", "Your cuts, zooms and music stay as they are.", "One undo takes it back, and you can change any part of it by hand."],
    note: "Themes are for your own videos. A film made from a brief takes your brand from the start.",
  },
  {
    slug: "styles-and-taste",
    group: "change",
    name: "Styles and taste",
    line: "Save how a video looks and is cut, and use it on the next one.",
    points: ["A style keeps colours, grade, captions, titles, zooms, music level and the fillers you cut.", "What you keep and undo turns into suggested rules, such as \"slower entrances\".", "Nothing is saved until you approve it, and it stays on your computer."],
  },
  {
    slug: "sound",
    group: "finish",
    name: "Sound and mix",
    line: "It decides what gets a sound, and what stays silent.",
    points: ["Effects land on the cut and music stays under the voice.", "Loudness and peaks are set for where the film will be shown.", "It finds clipping, dead silence and clicks at cuts, in any video file."],
    say: "The music drowns my voice. Mix it again.",
  },
  {
    slug: "colour",
    group: "finish",
    name: "Colour, only when it helps",
    line: "Fixes a dark, flat or yellow picture. Leaves a good one alone.",
    points: ["It measures exposure, contrast and colour casts, then looks at the picture before it changes anything.", "Shots from different cameras can be matched, and you can bring your own LUT.", "It works on any video file, and always writes a new one."],
    say: "/launchxd-color",
  },
  {
    slug: "assets",
    group: "finish",
    name: "Music, fonts and photos",
    line: "Scout finds open-licence material and keeps the credits.",
    points: ["Fonts, icons, brand marks, photos, sound effects, music, textures and 3D models.", "They come from open-source and public-domain collections.", "Every download is written into a licence record with its credits."],
    say: "/launchxd-assets",
  },
  {
    slug: "checks",
    group: "finish",
    name: "Checked before you see it",
    line: "A finished edit says what was checked and what to listen for.",
    points: ["It says whether the film builds and has type errors.", "With a reference, pace, colour, layout and sound are measured side by side.", "There is no overall score, only what matched and what did not."],
  },
  {
    slug: "thumbnails",
    group: "finish",
    name: "Thumbnails from the film",
    line: "Three ideas to choose from, then your pick in every size.",
    points: ["They are built from your real footage, your product and real type.", "Pick one, and it is laid out again for wide, tall, square and 4:5.", "Each is checked at the size people see it on a phone."],
    say: "/launchxd-thumbnail",
  },
  {
    slug: "export",
    group: "finish",
    name: "Export up to 4K and 120 fps",
    line: "Drawn sharp at full size, with motion blur.",
    points: ["Choose the size, frame rate, quality and motion blur. Your choices are kept.", "Save it to any folder. It never replaces a video that is already there.", "Or type it, and it starts at once. You see how far it is and about how long is left."],
    say: "Export in 4K to ~/Desktop as launch",
    note: "A long film can take many minutes.",
  },
  {
    slug: "chat",
    group: "run",
    name: "The chat is Claude Code",
    line: "Your skills, commands, models and web access, beside the film.",
    points: ["Type / for every skill and command you have. Pick the mode, model and effort.", "It can run commands, search the web and use your MCP servers.", "Each film keeps one conversation, also after you close the editor."],
    note: "It starts in Auto mode. Pick Ask first to approve its actions yourself.",
  },
  {
    slug: "your-account",
    group: "run",
    name: "Your computer, your plan",
    line: "No LaunchXd account and no LaunchXd server.",
    points: ["It runs on your machine and uses the Claude plan you already have.", "More than one Claude account? Pick it at the top right.", "Codex can edit videos and films too. Switch at the top of the editor."],
    say: "npx launchxd",
    note: "The agent reads transcripts and may look at still frames, so those go to Anthropic or OpenAI under your own account.",
  },
  {
    slug: "any-agent",
    group: "run",
    name: `${RELEASED ? "Twelve" : "Eight"} agents, wherever you work`,
    line: "Call them from Claude Code, Codex, Cursor and others.",
    points: [`${new Intl.ListFormat("en-GB").format(today(AGENTS).map(({ name }) => name))}.`, "Call one by name, or just ask and the right one is found.", "Changes made from another terminal show up in the editor too."],
    say: "Use $launchxd-studio to make a launch film for this app.",
    film: "godraw",
  },
  {
    slug: "clips-from-long-videos",
    group: "edit",
    soon: true,
    name: "Clips from a long video",
    line: "Give it a talk or a podcast, and get short clips that stand by themselves.",
    points: ["Say how many, how long and in which shape. Each clip starts and ends on a whole sentence.", "The crop looks for the people, and captions keep clear of faces.", "Play them, move their edges, tick the ones you want, and export them together.", "Edit clips gives each one a full edit in your brand, with its own chat and timeline."],
    note: `From a video of up to 30 minutes. ${FREE_CLIPS} LaunchXd Pro has no limit.`,
  },
  {
    slug: "carousels",
    group: "make",
    soon: true,
    name: "Posts and carousels",
    line: "Images for LinkedIn, Instagram and X, in one style made from your brand.",
    points: ["Pick one of three styles, and every later post follows it.", "Say what it is about, or let it search the web for what is worth a post now, with the source beside each fact.", "Click any part of a slide and change it, as in a film.", "Save PNG or JPG images, or the PDF for a LinkedIn carousel, with the text to post."],
    note: "Finding topics needs Claude Code.",
  },
  {
    slug: "your-photos",
    group: "make",
    soon: true,
    name: "Put yourself in it",
    line: "Your own photos, clips and screenshots, in posts and in videos.",
    points: ["Drop or paste photos of you, your team or your product. People are never redrawn or retouched.", "Give a screenshot or a link of a post you like. Yours follows its layout, never its words or pictures.", "Keep the photos you use often, and save a whole setup as a preset."],
  },
  {
    slug: "banners",
    group: "make",
    soon: true,
    name: "Banners for your profiles",
    line: "For LinkedIn, X and YouTube, or in a size of your own.",
    points: ["Each file has the exact size the site asks for.", "Words stay clear of where your profile picture sits.", "They follow the same brand style as your posts."],
  },
  {
    slug: "your-voice",
    group: "plan",
    soon: true,
    name: "Posts that sound like you",
    line: "It learns how you write from your own posts, or from a voice guide.",
    points: ["Upload PDF, Markdown or text files, paste your posts, or answer five questions.", "Read what it learned and change any of it. Nothing is used until you say so.", "Then new posts, topics and ideas follow your voice."],
    note: IN_PRO,
  },
  {
    slug: "3d-web-pages",
    group: "make",
    soon: true,
    name: "Web pages in 3D",
    line: "A product that turns as people scroll, built in your own web project.",
    points: ["Made with three.js, GSAP or plain CSS, whichever suits the page.", "The words stay in the page, and a still picture stands in where 3D cannot run.", "People who turn motion off get a layout without it, and a script checks size and clean-up."],
    say: "/launchxd-web",
  },
  {
    slug: "workspaces",
    group: "plan",
    soon: true,
    name: "A workspace for each brand",
    line: "Its look, audience, competitors, ideas and posts, kept in one place.",
    points: ["Give a name and a website, and the rest is researched. Every other step can be skipped.", "It can measure the look of your own videos. Nothing is used until you approve it.", "It is kept on your computer."],
    note: "One workspace is free. More are part of LaunchXd Pro.",
  },
  {
    slug: "creators-and-trends",
    group: "plan",
    soon: true,
    name: "Creators and trends",
    line: "People worth following, and the posts that did better than is usual for them.",
    points: ["Creators are found on public pages, from the words of your field.", "A post is compared with what its own maker usually gets, not with everyone.", "It looks by itself on the days and at the time you choose, while LaunchXd is open, and tells you when a post goes viral.", "Add a post yourself by its link."],
    note: `${IN_PRO} X, LinkedIn, Instagram and TikTok are read in your own Chrome, only if you turn that on. These sites restrict automated reading and could limit your account.`,
  },
  {
    slug: "patterns",
    group: "plan",
    soon: true,
    name: "See why a post works",
    line: "Its hook, beats, pace and sound, written down as a pattern to use again.",
    points: ["The post is measured first, then described.", "Its words, pictures and music are never taken.", "Save a pattern, and start a film of your own from it."],
    say: "/launchxd-decode",
    note: IN_PRO,
  },
  {
    slug: "ideas-from-patterns",
    group: "plan",
    soon: true,
    name: "Ideas from what works",
    line: "Turn a pattern or a trend into an idea about your own product.",
    points: ["Each idea has an opening line, and says what it came from.", "Put it in the calendar, or make the film."],
    note: "Trends, patterns and the calendar are part of LaunchXd Pro.",
  },
  {
    slug: "calendar",
    group: "plan",
    soon: true,
    name: "A calendar for every channel",
    line: "One plan for each idea, with its film or post, its text and its time.",
    points: ["For YouTube, X, LinkedIn, Instagram and TikTok, by month or week.", "Move a plan by dragging it, or with the keyboard.", "When it is time, copy the text and open the site, or let Postiz post it."],
    note: `${IN_PRO} It reminds you while it is open.`,
  },
  {
    slug: "schedule-posts",
    group: "plan",
    soon: true,
    name: "Schedule it with Postiz",
    line: "Connect your Postiz account, and a plan goes out at its time.",
    points: ["You see the account, the time, the text and the files first. Nothing goes out until you say yes.", "Change your mind before its time, and take it back.", "The calendar shows what was posted, with its link, and says why when a post failed."],
    note: `${IN_PRO} Needs your own Postiz account, in its cloud or on your server.`,
  },
  {
    slug: "library-and-sounds",
    group: "finish",
    soon: true,
    name: "A library with sounds",
    line: "Pictures, 3D models and recorded sounds whose licence allows a film.",
    points: ["Listen before you keep one. Sounds come from Freesound and Wikimedia Commons.", "Each keeps its licence and the credit to copy.", "The Sound agent searches by what is seen, compares several recordings and cuts to the moment of contact."],
    note: "Searching for videos needs your own free Pexels key.",
  },
];

/** What is out today, and what comes with the next version. Pages, search data and counts use only the first. */
export const FEATURES = today(ALL);
export const COMING = coming(ALL);
/** The groups that have something in them today. */
export const GROUPS = ALL_GROUPS.filter(({ id }) => FEATURES.some(({ group }) => group === id));

export const feature = (slug: string) => FEATURES.find((f) => f.slug === slug);
