// app/forgot-password/layout.js
export const metadata = {
  title: "Forgot Password - Gamer Bytes",
  description: "Reset your Gamer Bytes account password. Get instructions sent to your email to regain access to your gaming snacks account.",
  keywords: "password reset, forgot password, account recovery, Gamer Bytes login",
  openGraph: {
    title: "Forgot Password - Gamer Bytes",
    description: "Reset your Gamer Bytes account password",
    url: "https://gamerbytes.us/forgot-password",
    siteName: "Gamer Bytes",
    locale: "en_US",
    type: "website",
  },
  metadataBase: new URL('https://gamerbytes.us'),
}

export default function ForgotPasswordLayout({ children }) {
  return <>{children}</>
}