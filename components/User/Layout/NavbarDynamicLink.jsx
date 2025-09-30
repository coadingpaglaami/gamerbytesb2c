"use client";

import { clearTokens } from "@/utils/cookies";
import { Logo } from "@/utils/image";
import {
  User,
  LogOut,
  Package,
  User as UserIcon,
  Settings,
  Layers,
  Heart,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);

    if (loggedIn) {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      setUserData(user);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    setUserData(null);
    clearTokens()
    setShowDropdown(false);
    router.push("/");
  };

  return (
    <nav className="fixed mx-auto top-0 left-0 right-0 z-50 py-2 bg-[#963EC8]">
      <div className="mx-auto px-4 max-w-[1920px] sm:px-6 lg:px-8">
        {/* Desktop Layout */}
        <div className="hidden md:flex items-center justify-between h-16 gap-5">
          {/* Logo on the left */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center space-x-4">
              {/* Existing Logo Image */}
              <Image
                src={Logo}
                alt="Game Bytes Logo"
                className="w-14 h-14 rounded-2xl object-cover shadow-md"
              />

              {/* Text beside the logo */}
              <span className="text-2xl font-bold tracking-wide text-gray-100 dark:text-white">
                Gamer <span className="text-indigo-600">Bytes</span>
              </span>
            </Link>
          </div>

          {/* Avatar on the right (only if logged in) */}
          {isLoggedIn && (
            <div className="ml-4 relative">
              <div className="flex flex-col items-center">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex flex-col items-center"
                >
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                    {userData?.avatar ? (
                      <Image
                        src={userData.avatar}
                        alt="User Avatar"
                        width={32}
                        height={32}
                        className="rounded-full"
                      />
                    ) : (
                      <UserIcon className="h-5 w-5 text-purple-600" />
                    )}
                  </div>
                  <span className="text-xs mt-1 text-white">Account</span>
                </button>

                {/* Dropdown menu */}
                {showDropdown && (
                  <div className="absolute top-full min-w-[12rem] right-0 mt-2 bg-white rounded-md shadow-lg py-1 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">
                        {userData?.name || "User"}
                      </p>
                      <p className="text-xs text-gray-500">{userData?.email}</p>
                    </div>
                    <Link
                      href="/profile"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowDropdown(false)}
                    >
                      <UserIcon className="h-4 w-4 mr-2" />
                      Profile
                    </Link>
                    <Link
                        href="/wishlist"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setShowDropdown(false)}
                      >
                        <Heart className="h-4 w-4 mr-2" />
                        Wishlist
                      </Link>
                    {userData.role == 'admin' && (
                      <Link
                        href="/admin/dashboard"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setShowDropdown(false)}
                      >
                        <Layers className="h-4 w-4 mr-2" />
                        Dashboard
                      </Link>
                    )}
                    <Link
                      href="/order-history"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Package className="h-4 w-4 mr-2" />
                      Order History
                    </Link>
                    <Link
                      href="/order-tracking"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      Order Tracking
                    </Link>
                 
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          <div className="flex items-center justify-between h-16 gap-5">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center space-x-4">
                {/* Existing Logo Image */}
                <Image
                  src={Logo}
                  alt="Game Bytes Logo"
                  className="w-14 h-14 rounded-2xl object-cover shadow-md"
                />

                {/* Text beside the logo */}
                <span className="text-2xl font-bold tracking-wide text-gray-100 dark:text-white">
                  Gamer <span className="text-indigo-600">Bytes</span>
                </span>
              </Link>
            </div>

            {/* Avatar (only if logged in) */}
            {isLoggedIn && (
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="text-white"
                >
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                    {userData?.avatar ? (
                      <Image
                        src={userData.avatar}
                        alt="User Avatar"
                        width={32}
                        height={32}
                        className="rounded-full"
                      />
                    ) : (
                      <UserIcon className="h-5 w-5 text-purple-600" />
                    )}
                  </div>
                </button>

                {/* Dropdown menu */}
                {showDropdown && (
                  <div className="absolute top-full right-0 mt-2 bg-white rounded-md shadow-lg py-1 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">
                        {userData?.name || "User"}
                      </p>
                      <p className="text-xs text-gray-500">{userData?.email}</p>
                    </div>
                    <Link
                      href="/profile"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowDropdown(false)}
                    >
                      <UserIcon className="h-4 w-4 mr-2" />
                      Profile
                    </Link>
                    <Link
                      href="/order-history"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Package className="h-4 w-4 mr-2" />
                      Order History
                    </Link>
                    <Link
                      href="/order-tracking"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      Order Tracking
                    </Link>
                  
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
