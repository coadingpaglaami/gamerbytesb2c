// components/Sidebar.jsx
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GitGraph, Grid, Handbag, ShoppingCart, User, ChevronLeft, ChevronRight, X, Bell, User2, MessageSquare, LogOut, Home } from 'lucide-react';
import { Logo } from '@/utils/image';
import Image from 'next/image';
import { clearTokens } from '@/utils/cookies';

const Sidebar = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
            // On mobile, we want the sidebar to be fully collapsible
            if (window.innerWidth < 768) {
                setIsCollapsed(true);
            } else {
                setIsCollapsed(false);
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const toggleSidebar = () => {
        setIsCollapsed(!isCollapsed);
    };

    const closeSidebar = () => {
        if (isMobile) {
            setIsCollapsed(true);
        }
    };

    const navItems = [
        { name: 'Profile Info', href: '/admin/dashboard/profile', icon: <User2 size={20} /> },
        { name: 'Company Details', href: '/admin/dashboard/profile/company-details', icon: <Handbag size={20} /> },
        { name: 'Notification', href: '/admin/dashboard/profile/notification', icon: <Bell size={20} /> },
        { name: 'Email & Security', href: '/admin/dashboard/profile/email-security', icon: <MessageSquare size={20} /> },
        { name: 'Back to home', href: '/admin/dashboard/', icon: <Home size={20} /> },
    ];

    return (
        <>
            {/* Backdrop for mobile */}
            {isMobile && !isCollapsed && (
                <div 
                    className="fixed inset-0 bg-[black]/50 z-50"
                    onClick={closeSidebar}
                />
            )}

            {/* Sidebar */}
            <div className={`sticky top-0 h-screen z-50`}>
                <aside
                    className={`h-screen border-r border-gray-700 text-white transition-all duration-300 ease-in-out bg-gray-900 ${isCollapsed ? 'w-20' : 'w-64'} ${isMobile && !isCollapsed && "fixed"}
                    `}
                >
                    <div className="flex flex-col h-full p-4">
                        {/* Logo/Collapse Button */}
                        <div className={`flex items-center h-16 mb-8 border-b border-gray-700 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
                            {!isCollapsed && <Image src={Logo} className='rounded-lg w-15'/>}
                            <button
                                onClick={toggleSidebar}
                                className="p-2 rounded-md hover:bg-gray-800 text-white"
                                aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                            >
                                {isMobile && !isCollapsed ? (
                                    <X size={20} /> // Show X icon when expanded on mobile
                                ) : isCollapsed ? (
                                    <ChevronRight size={20} />
                                ) : (
                                    <ChevronLeft size={20} />
                                )}
                            </button>
                        </div>

                        {/* Navigation Links */}
                        <nav className="flex-1">
                            <ul className="space-y-2">
                                {navItems.map((item) => (
                                    <li key={item.name}>
                                        <Link
                                            href={item.href}
                                            className={`
                                                flex items-center p-3 rounded-lg 
                                                hover:bg-gray-800 transition-colors
                                                ${pathname === item.href ? 
                                                    'bg-gray-800 text-white font-medium' : 
                                                    'text-gray-300'
                                                }
                                            `}
                                            title={isCollapsed ? item.name : ''}
                                            onClick={isMobile ? closeSidebar : undefined}
                                        >
                                            <span className="mr-3">{item.icon}</span>
                                            {!isCollapsed && <span>{item.name}</span>}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        {/* Admin Profile */}
                        <div onClick={()=>{
                            clearTokens()
                            window.location.href = '/'
                        }} className={`mt-auto cursor-pointer pt-4 border-t border-gray-700 flex items-center gap-4 ${isCollapsed ? 'justify-center ' : 'justify-start  pl-3'}`}>
                            <LogOut />
                           {!isCollapsed && (
                             <span>Logout</span>
                           )}
                        </div>
                    </div>
                </aside>
            </div>
        </>
    );
};

export default Sidebar;