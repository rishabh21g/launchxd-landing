import { SITE } from "./site";

const X = "https://x.com/rishabh21g/status/";
const RELEASES = `${SITE.repo}/releases/download/`;

export type Film = { slug: string; name: string; kind: string; seconds: number; link: string; square?: boolean };

/** Films made with LaunchXd. Stills are in public/films, videos on the launchxd repo's site-media release. */
export const FILMS: Film[] = [
  { slug: "traxy", name: "Traxy", kind: "Launch film", seconds: 38, link: `${X}2136117767912960255` },
  { slug: "onehand", name: "One Hand", kind: "Podcast edit", seconds: 28, link: `${RELEASES}site-media/OneHand-1080p50.mp4` },
  { slug: "deepline", name: "Deepline", kind: "Video edit", seconds: 30, link: `${X}2136033642040398189`, square: true },
  { slug: "homy", name: "Homy", kind: "Launch film", seconds: 43, link: `${X}2135747442385826157` },
  { slug: "skydive", name: "OpenAI Skydive", kind: "Concept, unofficial", seconds: 24, link: `${X}2133844501919936577` },
  { slug: "jellykit", name: "Jellykit", kind: "Launch film", seconds: 30, link: `${X}2133903329713627438` },
  { slug: "escape", name: "Logo escape", kind: "Motion piece", seconds: 15, link: `${X}2135623552095432861` },
  { slug: "contextdev", name: "Context.dev", kind: "Launch film", seconds: 20, link: `${X}2133878245045236195` },
  { slug: "claude56", name: "Claude 5.6", kind: "Fan-made trailer", seconds: 30, link: `${X}2135252750921580709` },
  { slug: "godraw", name: "GoDraw", kind: "Launch film", seconds: 18, link: `${RELEASES}v0.1.0/GoDraw-OneSentence.mp4` },
];

export const still = (slug: string) => `/films/${slug}.webp`;
export const video = (slug: string) => `${RELEASES}site-media/${slug}.mp4`;
