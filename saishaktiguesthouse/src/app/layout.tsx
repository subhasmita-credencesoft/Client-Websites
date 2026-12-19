import type { Metadata } from "next";
import { Gilda_Display, Urbanist } from "next/font/google";
import { SITE_URL } from "@/config/site";
import StoreProvider from "@/components/common/StoreProvider";
import CustomCursor from "@/components/common/CustomCursor";
import ScrollProgress from "@/components/common/ScrollProgress";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileBottomBar from "@/components/layout/MobileBottomBar";
import "./globals.css";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-urbanist",
  display: "swap",
});

const gilda = Gilda_Display({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-gilda",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "IN-OR",
    "geo.placename": "Saheed Nagar, Bhubaneswar, Odisha",
    "geo.position": "20.292575;85.843774",
    ICBM: "20.292575, 85.843774",
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${urbanist.variable} ${gilda.variable}`}
    >
      <body>
        <StoreProvider>
          <div className="grain" aria-hidden="true" />
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <MobileBottomBar />
        </StoreProvider>
      </body>
    </html>
  );
}
