// app/wishlist/layout.js
export const metadata = {
  title: "My Wishlist - Gamer Bytes",
  description: "Manage your gaming snacks wishlist at Gamer Bytes. Save your favorite energy drinks and gaming nutrition products for later.",
  keywords: "wishlist, favorite snacks, save for later, gaming snacks list, Gamer Bytes wishlist",
  openGraph: {
    title: "My Wishlist - Gamer Bytes",
    description: "Manage your gaming snacks wishlist and favorite products",
    url: "https://gamerbytes.us/wishlist",
    siteName: "Gamer Bytes",
    images: [
      {
        url: "/og-wishlist.jpg",
        width: 1200,
        height: 630,
        alt: "Gamer Bytes Wishlist",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "My Wishlist - Gamer Bytes",
    description: "Manage your gaming snacks wishlist and favorite products",
    images: ["/twitter-wishlist.jpg"],
  },
  robots: {
    index: false,
    follow: true,
  },
  metadataBase: new URL('https://gamerbytes.us'),
}

export default function WishlistLayout({ children }) {
  return <>{children}</>
}