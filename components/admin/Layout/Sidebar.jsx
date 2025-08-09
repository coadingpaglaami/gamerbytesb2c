// components/Sidebar.jsx
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GitGraph, Grid, Handbag, ShoppingCart, User } from 'lucide-react';

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    const navItems = [
        { name: 'Overview', href: '/admin/dashboard', icon: <Grid /> },
        { name: 'Manage Products', href: '/admin/dashboard/products', icon: <Handbag /> },
        { name: 'Manage Customer', href: '/admin/dashboard/customers', icon: <User /> },
        { name: 'Orders', href: '/admin/dashboard/orders', icon: <ShoppingCart /> },
        { name: 'Analytics', href: '/admin/dashboard/analytics', icon: <GitGraph /> },
    ];

    return (
        <>

            {/* Backdrop */}
            {isMobile && isOpen && (
                <div
                    className="fixed inset-0 bg-[black]/60 z-40"
                    onClick={toggleSidebar}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed top-0 left-0 h-full overflow-y-scroll hide-scrollbar bg-gray-800 text-white transition-all duration-300 z-50 ${isMobile
                        ? `${isOpen ? 'w-64' : 'w-16'}`
                        : 'w-64'
                    }`}
            >
                <div className="flex flex-col h-full p-4">
                    {/* Logo */}
                    <div className="flex items-center justify-center h-16">
                        {(!isMobile || isOpen) ? (
                            <h4 className="text-xl font-bold">YourLogo</h4>
                        ) : (
                            <button
                                onClick={toggleSidebar}
                                className="fixed top-4 left-4 z-50 p-2 rounded-md bg-gray-800 text-white md:hidden"
                            >
                                {isOpen ? '✕' : '☰'}
                            </button>
                        )}
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex-1 ">
                        <ul className="space-y-2">
                            {navItems.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className={`flex items-center ${(!isMobile || isOpen) ? "py-3 px-3" : "my-10 p-1"} rounded-lg hover:bg-gray-700 text-ash ${pathname === item.href ? 'bg-gray-700 text-white' : ''
                                            }`}
                                    >
                                        <span className="text-xl mr-3">{item.icon}</span>
                                        {(!isMobile || isOpen) && (
                                            <span>{item.name}</span>
                                        )}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Admin Profile */}
                    <div className="mt-10 pb-2 pt-4 border-t border-gray-700">
                        <div className="flex items-center">
                            <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center">
                                <span>👤</span>
                            </div>
                            {(!isMobile || isOpen) && (
                                <div className="ml-3">
                                    <p className="text-sm font-medium">Admin Name</p>
                                    <p className="text-xs text-gray-400">admin@example.com</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </aside>

            {/* Spacer for desktop sidebar (to prevent content from being hidden) */}
            {!isMobile && <div className="w-64" />}
        </>
    );
};

export default Sidebar;