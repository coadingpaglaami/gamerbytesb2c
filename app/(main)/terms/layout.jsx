// app/terms/layout.js
export const metadata = {
  title: "Terms of Service - Gamer Bytes",
  description: "Read Gamer Bytes Terms of Service and conditions for ordering gaming snacks, energy drinks, and using our services.",
  keywords: "terms of service, Gamer Bytes terms, conditions, legal, gaming snacks terms",
  openGraph: {
    title: "Terms of Service - Gamer Bytes",
    description: "Gamer Bytes Terms of Service and conditions",
    url: "https://gamerbytes.us/terms",
    siteName: "Gamer Bytes",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service - Gamer Bytes",
    description: "Gamer Bytes Terms of Service and conditions",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL('https://gamerbytes.us'),
}

export default function TermsLayout({ children }) {
  return <>{children}</>
}