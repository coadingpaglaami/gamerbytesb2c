import Sidebar from "@/components/admin/Layout/Sidebar";
import React from "react";
import "../../globals.css";
import Header from "@/components/admin/Layout/Header";
import { checkAuthAdmin } from "@/utils/cookie-server";
import { redirect } from "next/navigation";

export default async function Layout({ children }) {
  const auth = await checkAuthAdmin();

  if (!auth) redirect('/')
  return (
    <html>
      <body>
        <div className="flex h-screen relative">
          {/* Sidebar - increased z-index to ensure it stays above header */}
          <div className="block sticky top-0 h-screen z-50">
            <Sidebar />
          </div>

          {/* Main content area */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header - added z-index below sidebar but above content */}
            <Header />

            {/* Content */}
            <main className="flex-1 overflow-y-auto p-4 md:p-6 admin">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
