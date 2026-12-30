import { RELEASED } from "./release";

/** What the version after 0.15.0 costs, in US dollars, and what is in it. Until it is out, the site gives these as planned. Prices, limits and the licence are said here and nowhere else. */
const MONTH = 15;
const YEAR = 99;
const FOUNDING = 149;
const FOUNDERS = "first 100 buyers";
const FREE_IDEAS = "5 ideas a month";
const FREE_LOOKS = "3 looks at competitors a week";
const FREE_FINDS = "2 searches for clips a month";
const FREE_EDITS = "1 fully edited clip a month";
const FILMS = "without a limit or a watermark";

export const FREE = { price: 0, has: [`Films, video edits and export, ${FILMS}`, "Posts, carousels and banners, with your own photos", "1 workspace", FREE_IDEAS, FREE_LOOKS, `${FREE_FINDS}, and ${FREE_EDITS}`] };
export const PRO = ["A workspace for each brand", "Ideas without a limit", "Clips from long videos, found and edited without a limit", "A look at competitors every day", "Trends, creators and patterns, on a schedule", "Posts in your own voice", "The content calendar, and scheduling with Postiz"];

/** What people have today, in 0.15.0. Its ideas have no limit yet, so the limits above are not said before the release. */
export const FREE_TODAY = [`Films, video edits and export, ${FILMS}`, "Thumbnails from your film", "Your brand's look, taken from your website", "Post ideas and a look at your competitors, a preview of Pro that is open to everyone for now", "The source code, under the MIT licence"];
export const STAYS_FREE = `Making and editing films stays free, ${FILMS}.`;

/** The first is the one to lead with. `every` is how often it is paid, as schema.org's unit code. */
export const PLANS: readonly { name: string; price: number; per: string; note?: string; every?: "ANN" | "MON" }[] = [
  { name: "Yearly", price: YEAR, per: "a year", note: `$${(YEAR / 12).toFixed(2)} a month`, every: "ANN" },
  { name: "Monthly", price: MONTH, per: "a month", every: "MON" },
  { name: "Founding", price: FOUNDING, per: "once", note: FOUNDERS },
];

export const PRO_PRICE = `$${MONTH} a month or $${YEAR} a year`;
export const PLANNED = `LaunchXd Pro is coming with the next version, for planning what to make. The planned prices are $${YEAR} a year, $${MONTH} a month, or $${FOUNDING} once for the ${FOUNDERS}. You cannot buy it yet.`;
export const BUYING = "You buy Pro inside the app, and Dodo Payments mails you a licence key for 2 computers.";
export const OWN_PLAN = "There is no account and there are no credits to buy. You need your own Claude or Codex plan.";
export const LICENCE = "The app is under the LaunchXd licence, which is not open source. Its agents are open source under the MIT licence, and so is every version up to 0.15.0.";
export const LICENCE_NEXT = "Every version up to 0.15.0 stays open source under the MIT licence. The app in the next version comes under its own licence, which is not open source, and its agents stay under MIT.";
export const IDEAS_AND_LOOKS = `Free gives you ${FREE_IDEAS} and ${FREE_LOOKS}. LaunchXd Pro has no limit on ideas, and looks every day.`;
export const FREE_CLIPS = `Free gives you ${FREE_FINDS} and ${FREE_EDITS}.`;
export const IN_PRO = "Part of LaunchXd Pro.";

/** What is said in more than one place, or as the whole claim, for the version that is out. */
export const CLAIMS = RELEASED
  ? {
      summary: "Free to use, with a Pro plan.",
      films: `Making and editing films is free, ${FILMS}.`,
      footer: "The app is under the LaunchXd licence, and its agents are MIT licensed. Made by",
    }
  : {
      summary: "Free and open source.",
      films: "LaunchXd is free and open source.",
      footer: "MIT licensed, made by",
    };
