import Sidebar from '@/components/admin/Layout/Sidebar'
import React from 'react'
import '../../globals.css'
import Header from '@/components/admin/Layout/Header'

export default function Layout({ children }) {
    return (
        <div className='flex h-screen'>
            {/* Sidebar - sticky on large screens */}
            <div className='block sticky top-0 h-screen'>
                <Sidebar />
            </div>

            {/* Main content area with scroll */}
            <div className='flex-1 flex flex-col overflow-hidden'>
                {/* Header - sticky at top */}
                <header className='sticky top-0 z-[-10] shadow-sm'>
                    <Header />
                </header>

                {/* Scrollable content area */}
                <main className='flex-1 overflow-y-auto p-4 md:p-6'>
                    {children}
                </main>
            </div>
        </div>
    )
}