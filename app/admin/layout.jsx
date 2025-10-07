import AdminWrapper from "./AdminWrapper"

// app/admin/layout.js
export const metadata = {
  title: "Admin Dashboard - Gamer Bytes",
  description: "Gamer Bytes Admin Dashboard",
  robots: {
    index: false,
    follow: false,
    noindex: true,
    nofollow: true,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
  },
}

export default function AdminLayout({ children }) {
  return (
    <AdminWrapper>
      {children}
    </AdminWrapper>
  )
}