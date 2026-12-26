import type { Metadata, Viewport } from "next";
import { Geist_Mono, Schibsted_Grotesk, Source_Serif_4 } from "next/font/google";
import { ScrollRefresh } from "@/components/scroll-refresh";
import { KEYWORDS, SITE } from "@/lib/site";
import "./globals.css";

const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"] });
const sourceSerif = Source_Serif_4({ variable: "--font-source-serif", subsets: ["latin"], style: "italic" });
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

export const viewport: Viewport = { themeColor: "#0d1012", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`dark ${schibsted.variable} ${sourceSerif.variable} ${geistMono.variable} antialiased`}>
      <body>
        {children}
        <ScrollRefresh />
      </body>
    </html>
  );
}
