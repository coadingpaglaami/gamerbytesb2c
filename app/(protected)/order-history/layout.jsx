// app/order-history/layout.js
export const metadata = {
  title: "Order History - Gamer Bytes",
  description: "View your complete order history with Gamer Bytes. Track past purchases, reorder your favorite gaming snacks, and manage your account.",
  keywords: "order history, past orders, purchase history, reorder snacks, Gamer Bytes orders",
  openGraph: {
    title: "Order History - Gamer Bytes",
    description: "View your complete order history and reorder your favorite gaming snacks",
    url: "https://gamerbytes.us/order-history",
    siteName: "Gamer Bytes",
    images: [
      {
        url: "/og-order-history.jpg",
        width: 1200,
        height: 630,
        alt: "Gamer Bytes Order History",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Order History - Gamer Bytes",
    description: "View your complete order history and reorder your favorite gaming snacks",
    images: ["/twitter-order-history.jpg"],
  },
  robots: {
    index: false, // Usually order history should not be indexed
    follow: true,
  },
  metadataBase: new URL('https://gamerbytes.us'),
}

export default function OrderHistoryLayout({ children }) {
  return (
    <>
      {children}
    </>
  )
}