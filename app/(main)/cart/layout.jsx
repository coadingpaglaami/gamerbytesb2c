// app/cart/layout.js
export const metadata = {
  title: "Shopping Cart - Gamer Bytes",
  description: "Review your gaming snacks and energy drinks in the cart. Modify quantities, apply promo codes, and proceed to checkout for fast delivery.",
  keywords: "shopping cart, gaming snacks cart, energy drinks, checkout, Gamer Bytes cart",
  openGraph: {
    title: "Shopping Cart - Gamer Bytes",
    description: "Review your gaming snacks and proceed to checkout",
    url: "https://gamerbytes.us/cart",
    siteName: "Gamer Bytes",
  
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopping Cart - Gamer Bytes",
    description: "Review your gaming snacks and proceed to checkout",
  },
  robots: {
    index: false,
    follow: true,
  },
  metadataBase: new URL('https://gamerbytes.us'),
}

export default function CartLayout({ children }) {
  return <>{children}</>
}