export const metadata = {
  title: "Order Tracking - Gamer Bytes",
  description: "Track your Gamer Bytes order in real-time. Check order status, delivery updates, and estimated arrival time for your gaming snacks.",
  keywords: "order tracking, order status, delivery tracking, gaming snacks delivery, Gamer Bytes tracking",
  openGraph: {
    title: "Order Tracking - Gamer Bytes",
    description: "Track your Gamer Bytes order in real-time",
    url: "https://gamerbytes.us/order-tracking",
    siteName: "Gamer Bytes",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Order Tracking - Gamer Bytes",
    description: "Track your Gamer Bytes order in real-time",
  },
  metadataBase: new URL('https://gamerbytes.us'),
}

export default function OrderTrackingLayout({ children }) {
  return (
    <>
      {children}
    </>
  )
}