import type { Metadata, Viewport } from "next";
import { Geist_Mono, Schibsted_Grotesk, Source_Serif_4 } from "next/font/google";
import { KEYWORDS, SITE } from "@/lib/site";
import "./globals.css";

const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"] });
const sourceSerif = Source_Serif_4({ variable: "--font-source-serif", subsets: ["latin"], style: "italic" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const card = { title: SITE.title, description: SITE.description, images: [{ url: "/og.png", width: 1200, height: 630, alt: "LaunchXd: launch films made by agents, changed by you" }] };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  keywords: KEYWORDS,
  applicationName: SITE.name,
  authors: [{ name: "rishabh21g", url: "https://github.com/rishabh21g" }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: SITE.name, url: "/", ...card },
  twitter: { card: "summary_large_image", creator: "@rishabh21g", ...card },
};

export const viewport: Viewport = { themeColor: "#0d1012", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`dark ${schibsted.variable} ${sourceSerif.variable} ${geistMono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
