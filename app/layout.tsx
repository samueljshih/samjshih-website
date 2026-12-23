import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const newsreader = localFont({
  src: "./fonts/Newsreader-Medium.ttf",
  weight: "500",
  variable: "--font-newsreader",
  display: "swap",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

const title = "Sam Shih - Turn Your Idea Into a Product";
const description =
  "Product engineer helping founders turn ideas into MVPs, web apps and AI-powered tools, designed and built end to end.";

export const metadata: Metadata = {
  metadataBase: new URL("https://samjshih.com"),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "Sam Shih", type: "website" },
  twitter: { card: "summary_large_image", title, description },
  keywords:
    "MVP development, product engineer, web app development, startup MVP, AI tools, website design, founders",
  authors: [{ name: "Sam Shih" }],
  creator: "Sam Shih",
  icons: {
    icon: [{ url: "/assets/samjshih_logo.jpeg", type: "image/jpeg" }],
    shortcut: "/assets/samjshih_logo.jpeg",
    apple: "/assets/samjshih_logo.jpeg",
  },
};

export const viewport: Viewport = { themeColor: "#1a677b" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${newsreader.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
