//font config
import { JetBrains_Mono } from "next/font/google";

const jetbrains_mono = JetBrains_Mono({
  subsets: ['latin'], // Add subsets
  variable: "--font-jetbrains-mono",
});

//global css import
import "../globals.css";

// components import
import Navbar from "@/components/User/Layout/Navbar";
import Footer from "@/components/User/Layout/Footer";
import { getUserData, getUserTokens } from "@/utils/cookie-server";

//meta info
// app/layout.js
export const metadata = {
  title: "Gamer Bytes - Premium Gaming Snacks & Energy Drinks",
  description: "Fuel your gaming sessions with premium snacks, energy drinks, and gaming supplements. Fast delivery for gamers by gamers.",
  keywords: "gaming snacks, energy drinks, gamer food, esports nutrition, gaming supplements, gaming fuel",
  authors: [{ name: "Gamer Bytes" }],
  creator: "Gamer Bytes",
  publisher: "Gamer Bytes",
  metadataBase: new URL('https://gamerbytes.us'),
  openGraph: {
    title: "Gamer Bytes - Premium Gaming Snacks",
    description: "Fuel your gaming sessions with premium snacks and energy drinks",
    url: "https://gamerbytes.us",
    siteName: "Gamer Bytes",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gamer Bytes - Premium Gaming Snacks",
    description: "Fuel your gaming sessions with premium snacks and energy drinks",
    creator: "@gamerbytes",
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default async function RootLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
