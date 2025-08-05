'use client'

import { Search, ShoppingCart, User, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const cartItems = 3; // This would typically come from your state/cart context
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  return (
    <nav className="absolute mx-auto top-0 left-0 py-5 right-0 z-50 bg-white/30 dark:bg-black/30 backdrop-blur-[40px] dark:border-gray-800">
      <div className="mx-auto px-4 max-w-[1440px] sm:px-6 lg:px-8">
        {/* Desktop Layout */}
        <div className="hidden md:flex items-center justify-between h-16">
          {/* Logo on the left */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-xl font-bold text-white dark:text-white">
              Your Logo
            </Link>
          </div>

          {/* Search bar in the middle */}
          <div className="w-full">
            <div className="max-w-lg mx-auto w-full">
              <label htmlFor="search" className="sr-only">
                Search
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="search"
                  name="search"
                  className="block w-full pl-10 focus:ring-0 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-full bg-white dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none sm:text-sm"
                  placeholder="Search"
                  type="search"
                />
              </div>
            </div>
          </div>

          {/* Icons on the right */}
          <div className="flex items-center">
            {/* Cart with badge */}
            <div className="ml-4 relative">
              <Link href="/cart" className="flex flex-col items-center text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                <div className="relative">
                  <ShoppingCart className="h-6 w-6 text-white" />
                  {cartItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItems}
                    </span>
                  )}
                </div>
                <span className="text-xs mt-1 text-white">Cart</span>
              </Link>
            </div>

            {/* Login/Account */}
            <div className="ml-4">
              <Link href="/login" className="flex flex-col items-center text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                <User className="h-6 w-6 text-white" />
                <span className="text-xs mt-1 text-white">Login</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          {/* Mobile Header - Normal State */}
          {!isMobileSearchOpen && (
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <div className="flex-shrink-0">
                <Link href="/" className="text-lg font-bold text-white dark:text-white">
                  Your Logo
                </Link>
              </div>

              {/* Mobile Icons */}
              <div className="flex items-center space-x-4">
                {/* Search Icon */}
                <button
                  onClick={() => setIsMobileSearchOpen(true)}
                  className="text-white hover:text-gray-300"
                  aria-label="Open search"
                >
                  <Search className="h-6 w-6" />
                </button>

                {/* Cart with badge */}
                <Link href="/cart" className="relative">
                  <ShoppingCart className="h-6 w-6 text-white" />
                  {cartItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">
                      {cartItems}
                    </span>
                  )}
                </Link>

                {/* Login/Account */}
                <Link href="/login">
                  <User className="h-6 w-6 text-white" />
                </Link>
              </div>
            </div>
          )}

          {/* Mobile Header - Search State */}
          {isMobileSearchOpen && (
            <div className="flex items-center h-16 space-x-3">
              {/* Search Input */}
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="mobile-search"
                  name="mobile-search"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-full bg-white dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none text-sm"
                  placeholder="Search"
                  type="search"
                  autoFocus
                />
              </div>

              {/* Close Search Button */}
              <button
                onClick={() => setIsMobileSearchOpen(false)}
                className="text-white hover:text-gray-300 p-1"
                aria-label="Close search"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}