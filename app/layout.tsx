import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kenji Ratanaputra | Data Scientist & AI/ML Engineer Portfolio",
    template: "%s | Kenji Ratanaputra",
  },
  description: site.description,
  keywords: [
    "Kenji Ratanaputra",
    "data scientist",
    "AI engineer",
    "machine learning engineer",
    "portfolio",
    "Universitas Gadjah Mada",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    title: "Kenji Ratanaputra | Data Scientist & AI/ML Engineer Portfolio",
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kenji Ratanaputra | Data Scientist & AI/ML Engineer Portfolio",
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#FBF8F2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${inter.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
