import { RELEASED } from "./release";

/** What LaunchXd Pro costs, in US dollars, and what is in it and in the free app. Until Pro is out, the site gives its prices as planned. Prices and licences are said here and nowhere else. */
const MONTH = 59;
const YEAR = 599;
const FOUNDING = 149;
const FOUNDERS = "first 100 buyers";
const FILMS = "without a limit or a watermark";

export const FREE = { price: 0, has: [`Films, video edits and export, ${FILMS}`, "Captions, titles, zooms, sound and colour", "Thumbnails from your film", "Your brand's look, taken from your website", "The source code, under the MIT licence"] };
export const PRO = ["All of the free app", "Posts, carousels and banners, with your own photos", "Posts in your own voice", "Competitors, and ideas for what to post", "Creators, trends and patterns, on a schedule", "The content calendar, and scheduling with Postiz", "Clips from long videos, found and edited", "A workspace for each brand"];

export const STAYS_FREE = `Making and editing films stays free, ${FILMS}.`;

/** The first is the one to lead with. `every` is how often it is paid, as schema.org's unit code. */
export const PLANS: readonly { name: string; price: number; per: string; note?: string; every?: "ANN" | "MON" }[] = [
  { name: "Yearly", price: YEAR, per: "a year", note: `$${(YEAR / 12).toFixed(2)} a month`, every: "ANN" },
  { name: "Monthly", price: MONTH, per: "a month", every: "MON" },
  { name: "Founding", price: FOUNDING, per: "once", note: FOUNDERS },
];

export const PRO_PRICE = `$${MONTH} a month or $${YEAR} a year`;
export const PLANNED = `LaunchXd Pro is coming as an app of its own, for planning and making posts. The planned prices are $${YEAR} a year, $${MONTH} a month, or $${FOUNDING} once for the ${FOUNDERS}. You cannot buy it yet.`;
export const BUYING = "You buy Pro inside the app, and Dodo Payments mails you a licence key for 2 computers.";
export const OWN_PLAN = "There is no account and there are no credits to buy. You need your own Claude or Codex plan.";
export const LICENCE = "LaunchXd is open source under the MIT licence, and so are its agents. LaunchXd Pro is a separate app under its own licence, which is not open source.";
export const IN_PRO = "Part of LaunchXd Pro.";

/** What is said in more than one place, or as the whole claim. */
export const CLAIMS = {
  summary: RELEASED ? "Free and open source, with a Pro app." : "Free and open source.",
  films: "LaunchXd is free and open source.",
  footer: "MIT licensed, made by",
};
