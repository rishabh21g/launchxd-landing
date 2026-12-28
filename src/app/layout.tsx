import type { Metadata, Viewport } from "next";
import { Geist_Mono, Instrument_Sans, Schibsted_Grotesk, Source_Serif_4 } from "next/font/google";
import { ScrollRefresh } from "@/components/scroll-refresh";
import { KEYWORDS, SITE } from "@/lib/site";
import "./globals.css";

const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"] });
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });
// only for the film whose words can be set in a serif
const sourceSerif = Source_Serif_4({ variable: "--font-source-serif", subsets: ["latin"], axes: ["opsz"], preload: false });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const card = { title: SITE.title, description: SITE.description };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  keywords: KEYWORDS,
  applicationName: SITE.name,
  authors: [{ name: "rishabh21g", url: "https://github.com/rishabh21g" }],
  category: "technology",
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: { type: "website", siteName: SITE.name, url: "/", ...card },
  twitter: { card: "summary_large_image", creator: "@rishabh21g", ...card },
};

export const viewport: Viewport = { themeColor: "#141414", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`dark ${schibsted.variable} ${instrument.variable} ${sourceSerif.variable} ${geistMono.variable} antialiased`}>
      <body>
        {children}
        <ScrollRefresh />
      </body>
    </html>
  );
}
