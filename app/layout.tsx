import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/data";
import { themeScript } from "@/lib/theme";
import Providers from "@/components/motion/providers";
import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import CursorLabel from "@/components/ui/cursor-label";
import Toaster from "@/components/ui/toaster";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});
// Partycide's display face, used on its card and case study.
const bebas = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--font-bebas" });

const description =
  "Kristoff Borrell is a software engineer in New York City who designs and ships mobile and web products with React Native, Expo, Next.js and Firebase. Creator of Partycide.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kristoff Borrell — Software Engineer, NYC",
    template: "%s — Kristoff Borrell",
  },
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: "Kristoff Borrell — Software Engineer, NYC",
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { media: "(prefers-color-scheme: light)", url: "/images/icon-light.png" },
      { media: "(prefers-color-scheme: dark)", url: "/images/icon-dark.png" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#efa862" },
    { media: "(prefers-color-scheme: dark)", color: "#3c1012" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${instrument.variable} ${bebas.variable}`}
    >
      <head>
        {/* Sets the theme before first paint so there's no flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
        <CursorLabel />
        <Toaster />
        <div aria-hidden className="grain" />
      </body>
    </html>
  );
}
