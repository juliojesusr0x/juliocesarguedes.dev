import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Space_Grotesk } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const title = `${site.name} | ${site.role}`;
const description =
  "Senior Full Stack Engineer building commercial web applications: frontend architecture, backend systems and AI features (React, TypeScript, Node.js, PostgreSQL). 17+ years of experience. Selected work: Blueticket, Potássio do Brasil, Terço App.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(site.url),
  openGraph: {
    title,
    description,
    url: site.url,
    siteName: "Julio Cesar Guedes",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08132a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
      >
        {children}
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="e34808e6-890e-4a10-94bd-ee6181627bb0"
          data-domains={new URL(site.url).hostname}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
