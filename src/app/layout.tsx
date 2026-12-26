import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import Link from "next/link";
import { site } from "@/lib/site";
import "./globals.css";

const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, software engineer`, template: `%s, ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name },
  twitter: { card: "summary_large_image", creator: "@YakubSiyam" },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mona.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="site-header wrap">
          <Link href="/" className="brand">
            {site.name}
          </Link>
          <nav aria-label="Main">
            <Link href="/#work">Work</Link>
            <Link href="/#about">About</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
