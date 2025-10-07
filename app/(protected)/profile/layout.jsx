// app/profile/layout.js
export const metadata = {
  title: "My Profile - Gamer Bytes",
  description: "Manage your Gamer Bytes profile, update personal information, view order history, and manage your gaming snack preferences.",
  keywords: "user profile, account settings, personal information, Gamer Bytes account",
  openGraph: {
    title: "My Profile - Gamer Bytes",
    description: "Manage your Gamer Bytes profile and account settings",
    url: "https://gamerbytes.us/profile",
    siteName: "Gamer Bytes",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: false,
    follow: true,
  },
  metadataBase: new URL('https://gamerbytes.us'),
}

export default function ProfileLayout({ children }) {
  return (
    <>
      {children}
    </>
  )
}