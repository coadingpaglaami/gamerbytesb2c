// app/signup/layout.js
export const metadata = {
  title: "Sign Up - Gamer Bytes",
  description: "Create a Gamer Bytes account to order premium gaming snacks, energy drinks, and get exclusive deals. Join the gaming nutrition community.",
  keywords: "sign up, register, create account, Gamer Bytes registration, gaming snacks account",
  openGraph: {
    title: "Sign Up - Gamer Bytes",
    description: "Create your Gamer Bytes account",
    url: "https://gamerbytes.us/signup",
    siteName: "Gamer Bytes",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sign Up - Gamer Bytes",
    description: "Create your Gamer Bytes account",
    images: ["/twitter-signup.jpg"],
  },
  metadataBase: new URL('https://gamerbytes.us'),
}

export default function SignupLayout({ children }) {
  return <>{children}</>
}