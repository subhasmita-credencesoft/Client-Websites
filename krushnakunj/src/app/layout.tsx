import type { Metadata, Viewport } from "next";
import "@fontsource/syncopate/700.css";
import "@fontsource/krona-one/400.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "lenis/dist/lenis.css";
import "@/styles/globals.scss";
import ScrollChoreography from "@/components/layout/ScrollChoreography";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import Providers from "./providers";

export const viewport: Viewport = { themeColor: "#4a3020", colorScheme: "dark" };

export const metadata: Metadata = {
  metadataBase: new URL("https://krushnakunj.netlify.app"),
  title: { default: "Krushnakunj Resort | Nagaon Beach, Alibaug", template: "%s | Krushnakunj, Nagaon" },
  description:
    "Farmhouse stay near Nagaon Beach, Alibaug with pool, garden, rain dance, bonfire and home-style food. Enquire on WhatsApp.",
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "Krushnakunj Resort",
    title: "Krushnakunj Resort | Nagaon Beach, Alibaug",
    description:
      "Farmhouse stay near Nagaon Beach, Alibaug with pool, garden, rain dance, bonfire and home-style food. Enquire on WhatsApp.",
    images: [{ url: "/photos/resort-exterior-night.webp", width: 1248, height: 831, alt: "Krushnakunj Resort exterior illuminated at night near Nagaon Beach, Alibaug" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Krushnakunj Resort | Nagaon Beach, Alibaug",
    description:
      "Farmhouse stay near Nagaon Beach, Alibaug with pool, garden, rain dance, bonfire and home-style food. Enquire on WhatsApp.",
    images: ["/photos/resort-exterior-night.webp"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Lora:wght@500;600&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body id="top" suppressHydrationWarning>
        <Providers>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <ScrollChoreography />
        </Providers>
      </body>
    </html>
  );
}
