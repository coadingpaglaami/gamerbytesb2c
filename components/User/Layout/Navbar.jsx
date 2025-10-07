"use client";

import { useUserNotification } from "@/context/UserNotificationContext";
import { clearTokens } from "@/utils/cookies";
import { Logo } from "@/utils/image";
import {
  Search,
  ShoppingCart,
  User,
  X,
  LogOut,
  Package,
  User as UserIcon,
  Settings,
  Menu,
  Layers,
  Heart,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const cartItems = 3;
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const router = useRouter();

  const {cartBadgeCount} = useUserNotification()

  useEffect(() => {
    // Check if user is logged in
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);

    if (loggedIn) {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      setUserData(user);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    setIsMobileMenuOpen(false);
  };

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
    localStorage.removeItem("isLoggedIn");
    clearTokens()
    setIsLoggedIn(false);
    setUserData(null);
    setShowDropdown(false);
    setIsMobileMenuOpen(false);
    router.push("/")
  };

  const [cartData, setCartData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get all cart items
  const getCartItems = async () => {
    setLoading(true);
    setError(null);

    try {
      const { access_token } = getTokens();
      const response = await fetch(`${BASE_API_URL}api/cart/`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${access_token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error("Can't get cart items");
      }

      const data = await response.json();
      setCartData(Array.isArray(data) ? data : []);
      return data;
    } catch (err) {
      setError(err.message);
      console.error('Error fetching cart items:', err);
      setCartData([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <nav className="fixed mx-auto top-0 left-0 py-5 right-0 z-50 bg-[black]/10 dark:bg-black/10 backdrop-blur-[40px] dark:border-gray-800">
      <div className="mx-auto px-4 max-w-[1920px] sm:px-6 lg:px-8">
        {/* Desktop Layout */}
        <div className="flex items-center justify-between h-16 gap-5">
          {/* Logo on the left */}
          <div className="flex-shrink-0 flex items-center space-x-2">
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

          {/* Search bar in the middle */}
          <form onSubmit={handleSubmit} className="w-full hidden md:block">
            <div className="max-w-lg mx-auto w-full">
              <label htmlFor="search" className="sr-only">
                Search
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 right-5 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-ash" />
                </div>
                <input
                  id="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  name="search"
                  className="block w-full pl-10 focus:ring-0 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-full !bg-white dark:bg-gray-800/50  dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none sm:text-sm"
                  placeholder="Search"
                  type="text"
                />
              </div>
            </div>
          </form>

          {/* Hamburger menu for mobile */}
          <div className="md:hidden flex items-center">
            {/* Search Icon for Mobile */}
            <button
              onClick={() => setIsMobileSearchOpen(true)}
              className="text-white mr-4"
              aria-label="Open search"
            >
              <Search className="h-6 w-6" />
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white focus:outline-none"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5">
            {/* Icons on the right */}
            <div className="flex items-center gap-2">
              {/* Cart with badge */}
              <div className="ml-4 relative">
                <Link
                  href="/cart"
                  className="flex flex-col items-center  dark:text-gray-300 hover: dark:hover:text-white"
                >
                  <div className="relative">
                    <ShoppingCart className="h-6 w-6 text-white" />
                    {cartBadgeCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                        {cartBadgeCount}
                      </span>
                    )}
                  </div>
                  <span className="text-xs mt-1 text-white">Cart</span>
                </Link>
              </div>

              {/* Login/Account */}
              <div className="ml-4 relative">
                {isLoggedIn ? (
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
                      <div className="absolute top-full right-0 mt-2 bg-white rounded-md shadow-lg py-1 z-50 min-w-[12rem]">
                        <div className="px-4 py-2 border-b border-gray-100">
                          <p className="text-sm font-medium text-gray-900">
                            {userData?.name || "User"}
                          </p>
                          <p className="text-xs text-gray-500">
                            {userData?.email}
                          </p>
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
                ) : (
                  <Link
                    href="/login"
                    className="flex flex-col items-center  dark:text-gray-300 hover: dark:hover:text-white"
                  >
                    <User className="h-6 w-6 text-white" />
                    <span className="text-xs mt-1 text-white">Login</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden backdrop-blur-md rounded-lg p-4 mt-4">
            <div className="flex flex-col space-y-4">
              {/* Mobile Search */}
              <form onSubmit={handleSubmit} className="w-full">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-ash" />
                  </div>
                  <input
                    id="mobile-search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    name="mobile-search"
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-full bg-white dark:bg-gray-800/50 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none text-sm"
                    placeholder="Search"
                    type="text"
                  />
                </div>
              </form>

              {/* Cart Link */}
              <Link
                href="/cart"
                className="flex items-center text-white hover:underline"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <ShoppingCart className="h-5 w-5 mr-2" /> CART
                {cartBadgeCount > 0 && (
                  <span className="ml-2 bg-green-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartBadgeCount}
                  </span>
                )}
              </Link>

              {/* Mobile Login/Account Section */}
              {isLoggedIn ? (
                <>
                  <div className="px-4 py-2 border-t border-white/20 mt-2">
                    <p className="text-sm text-white font-medium">
                      {userData?.name || "User"}
                    </p>
                    <p className="text-xs text-white/70">{userData?.email}</p>
                  </div>
                  <Link
                    href="/profile"
                    className="flex items-center text-white hover:underline"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <UserIcon className="h-5 w-5 mr-2" /> PROFILE
                  </Link>
                  <Link
                    href="/order-history"
                    className="flex items-center text-white hover:underline"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Package className="h-5 w-5 mr-2" /> ORDER HISTORY
                  </Link>
                  <Link
                    href="/order-tracking"
                    className="flex items-center text-white hover:underline"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Settings className="h-5 w-5 mr-2" /> ORDER TRACKING
                  </Link>
                  <Link
                    href="/wishlist"
                    className="flex items-center text-white hover:underline"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Heart className="h-5 w-5 mr-2" /> Wishlist
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center text-white hover:underline w-full bg-red-600 p-2 rounded-lg justify-center mt-2"
                  >
                    <LogOut className="h-5 w-5 mr-2" /> LOGOUT
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center text-white hover:underline w-full bg-primary p-2 rounded-lg justify-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <User className="h-5 w-5 mr-2" /> LOGIN
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Mobile Search State (replaces menu when active) */}
        {isMobileSearchOpen && (
          <form
            onSubmit={handleSubmit}
            className="md:hidden flex items-center h-16 space-x-3"
          >
            {/* Search Input */}
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5" />
              </div>
              <input
                id="mobile-search"
                name="mobile-search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-full bg-white dark:bg-gray-800/50  dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none text-sm"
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
          </form>
        )}
      </div>
    </nav>
  );
}
