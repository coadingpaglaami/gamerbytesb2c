import Header from "@/components/admin/profile/Header";
import Sidebar from "@/components/admin/profile/Sidebar";

import "../../../../globals.css";

// app/admin/dashboard/profile/layout.js
export default function ProfileLayout({ children }) {
  // This will completely replace the parent dashboard layout
  return (
    <div className='flex h-screen'>
      {/* Profile-specific sidebar */}
      <div className='block sticky top-0 h-screen z-50'>
        <Sidebar />
      </div>

      <div className='flex-1 flex flex-col overflow-hidden'>
        <header className='sticky top-0 z-[-10] shadow-sm'>
          <Header />
        </header>
        <main className='flex-1 overflow-y-auto p-4 md:p-6 admin'>
          {children}
        </main>
      </div>
    </div>
  )
}