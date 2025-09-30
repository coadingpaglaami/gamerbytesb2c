// components/Sidebar.jsx
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GitGraph, Grid, Handbag, ShoppingCart, User, ChevronLeft, ChevronRight, X, Bot, TicketPercent, Home } from 'lucide-react';
import { Logo } from '@/utils/image';
import Image from 'next/image';
import { getTokenData, getUser } from '@/utils/cookies';

const Sidebar = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const pathname = usePathname();
    const [userData, setUserData] = useState({})

    useEffect(()=>{
        setUserData((JSON.parse(getUser()?.user)))
    }, [])

    console.log(userData)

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
        { name: 'Overview', href: '/admin/dashboard', icon: <Grid size={20} /> },
        { name: 'Products', href: '/admin/dashboard/products', icon: <Handbag size={20} /> },
        { name: 'Customers', href: '/admin/dashboard/customers', icon: <User size={20} /> },
        { name: 'Orders', href: '/admin/dashboard/orders', icon: <ShoppingCart size={20} /> },
        { name: 'Analytics', href: '/admin/dashboard/analytics', icon: <GitGraph size={20} /> },
        { name: 'Chatbot', href: '/admin/dashboard/chatbot', icon: <Bot size={20} /> },
        { name: 'Coupon', href: '/admin/dashboard/coupon', icon: <TicketPercent size={20} /> },
        { name: 'Home', href: '/', icon: <Home size={20} /> },
    ];

    return (
        <>
            {/* Backdrop for mobile */}
            {isMobile && !isCollapsed && (
                <div
                    className="fixed inset-0 bg-[black]/70 z-[55]"
                    onClick={closeSidebar}
                />
            )}

            {/* Sidebar */}
            <div className={`sticky top-0 h-screen z-[60]`}> {/* Changed to z-40 */}
                <aside className={`h-screen border-r border-gray-700 text-white transition-all duration-300 ease-in-out bg-gray-900 ${isCollapsed ? 'w-20' : 'w-64'} ${isMobile && !isCollapsed ? "fixed inset-y-0 left-0 z-[60]" : ""}`}>                    <div className="flex flex-col h-full p-4">
                    {/* Logo/Collapse Button */}
                    <div className={`flex items-center h-16 mb-8 border-b border-gray-700 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
                        {!isCollapsed && (
                            <div className="flex-shrink-0">
                                <Link href="/" className="flex items-center space-x-4">
                                    {/* Existing Logo Image */}
                                    <Image
                                        src={Logo}
                                        alt="Game Bytes Logo"
                                        className="w-10 h-10 rounded-2xl object-cover shadow-md"
                                    />

                                    {/* Text beside the logo */}
                                    <span className="text-md font-bold tracking-wide text-gray-100 dark:text-white">
                                        Gamer <span className="text-indigo-600">Bytes</span>
                                    </span>
                                </Link>
                            </div>
                        )}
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
                    <Link href={'/admin/dashboard/profile'} className="mt-auto pt-4 border-t border-gray-700">
                        <div className={`flex items-center p-2 rounded-lg hover:bg-gray-800 transition-colors ${isCollapsed ? 'justify-center' : ''}`}>
                            <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
                                <User size={20} className="text-gray-300" />
                            </div>
                            {!isCollapsed && (
                                <div className="ml-3">
                                    <p className="text-sm font-medium">{userData.name}</p>
                                    <p className="text-xs text-gray-400">{userData.email}</p>
                                </div>
                            )}
                        </div>
                    </Link>
                </div>
                </aside>
            </div>
        </>
    );
};

export default Sidebar;