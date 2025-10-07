// app/login/layout.js
export const metadata = {
  title: "Login - Gamer Bytes",
  description: "Sign in to your Gamer Bytes account to order gaming snacks, energy drinks, and track your orders. Fast delivery for gamers.",
  keywords: "login, sign in, Gamer Bytes account, gaming snacks login",
  openGraph: {
    title: "Login - Gamer Bytes",
    description: "Sign in to your Gamer Bytes account",
    url: "https://gamerbytes.us/login",
    siteName: "Gamer Bytes",
    locale: "en_US",
    type: "website",
  },
  metadataBase: new URL('https://gamerbytes.us'),
}

export default function LoginLayout({ children }) {
  return <>{children}</>
}