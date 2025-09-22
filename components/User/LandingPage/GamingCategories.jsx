"use client";

import { useState, useRef, useEffect } from "react";
import {
  Zap,
  Candy,
  Cookie,
  Soup,
  Coffee,
  Gamepad2,
  Package,
  Apple,
  Sparkles,
  Wind,
  ChefHat,
  ShoppingBag,
  Gift,
  Globe,
  Headphones,
  ChevronLeft,
  ChevronRight,
  Home,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { BASE_API_URL } from "@/utils/static";

export default function GamingCategories() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const scrollContainerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  // Fallback icons mapping for API categories
  const iconMap = {
    "T-Shirt": ShoppingBag,
    "Jeans": ShoppingBag,
    "test": Package,
    "Jakets": ShoppingBag,
    // Add more mappings as needed based on your API categories
  };

  // Default categories (fallback if API fails)
  const defaultCategories = [
    { id: 1, name: "Energy Snacks", icon: Zap },
    { id: 2, name: "Sugary Snacks", icon: Candy },
    { id: 3, name: "Salty & Crunchy Bites", icon: Cookie },
    { id: 4, name: "Instant Noodles & Soups", icon: Soup },
    { id: 5, name: "Energy Drinks", icon: Zap },
    { id: 6, name: "Coffee & Hot Beverages", icon: Coffee },
    { id: 7, name: "Gaming Gear Bundle", icon: Gamepad2 },
    { id: 8, name: "Healthy Gamer Bites", icon: Apple },
    { id: 9, name: "Novelty Candies", icon: Sparkles },
    { id: 10, name: "Mouth Fresheners", icon: Wind },
    { id: 11, name: "Mini Meals", icon: ChefHat },
    { id: 12, name: "Merch & Collectibles", icon: ShoppingBag },
    { id: 13, name: "Snack Boxes", icon: Gift },
    { id: 14, name: "International Snacks", icon: Globe },
    { id: 15, name: "Gaming Add-ons", icon: Headphones },
  ];

  // Fetch categories from API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${BASE_API_URL}api/user/categories/`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch categories: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Transform API data to match the expected format
        const apiCategories = data.results.map(category => ({
          id: category.id,
          name: category.name,
          icon: category.icon, // This will be a URL string
          // Use fallback icon if we have a mapping, otherwise use Package
          fallbackIcon: iconMap[category.name] || Package
        }));
        
        setCategories(apiCategories);
      } catch (err) {
        console.error("Error fetching categories, using defaults:", err);
        // Use default categories if API fails
        setCategories(defaultCategories);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const checkScrollPosition = () => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;

    setShowLeftArrow(container.scrollLeft > 0);
    setShowRightArrow(
      container.scrollLeft + container.clientWidth < container.scrollWidth - 1
    );
  };

  const scroll = (direction) => {
    if (!scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    const scrollAmount = direction === "left" ? -320 : 320;

    container.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    checkScrollPosition();
    const container = scrollContainerRef.current;
    container?.addEventListener("scroll", checkScrollPosition);
    return () => container?.removeEventListener("scroll", checkScrollPosition);
  }, [categories]); // Re-check when categories change

  // Loading skeleton component that matches the design
  const CategorySkeleton = () => (
    <div className="flex-shrink-0 w-36 px-4 py-3 rounded-xl bg-gray-100 animate-pulse">
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="p-3 rounded-lg bg-gray-200">
          <div className="w-5 h-5 bg-gray-300 rounded"></div>
        </div>
        <div className="h-4 w-20 bg-gray-300 rounded"></div>
      </div>
    </div>
  );

  return (
    <section className="pt-8 relative">
      <div className="px-4 sm:px-6">
        <motion.div
          className="max-w-[1920px] mx-auto relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="flex items-center">
            {/* Left Arrow Button */}
            <motion.button
              onClick={() => scroll("left")}
              className={`mr-2 p-2 rounded-full transition-all ${
                showLeftArrow ? "opacity-100" : "opacity-50 pointer-events-none"
              }`}
              aria-label="Scroll left"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: showLeftArrow ? 1 : 0.5, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronLeft
                size={24}
                className="text-gray-400 transition-colors"
              />
            </motion.button>

            {/* Categories Container */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-hidden py-4 scroll-smooth touch-none select-none"
            >
              <motion.div
                className="flex space-x-4 w-max"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                {isLoading ? (
                  // Show skeleton loaders while loading
                  Array.from({ length: 8 }).map((_, index) => (
                    <CategorySkeleton key={index} />
                  ))
                ) : (
                  // Render categories
                  categories.map((category, index) => {
                    // For API categories with icon URLs, we need to handle them differently
                    const isApiCategory = typeof category.icon === 'string';
                    
                    return (
                      <motion.div
                        key={category.id}
                        initial={{ opacity: 0, y: 30, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }} 
                        transition={{
                          duration: 0.5,
                          delay: index * 0.1,
                          ease: "easeOut",
                        }}
                        whileHover={{
                          y: -8,
                          scale: 1.05,
                          transition: { duration: 0.2, ease: "easeOut" },
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Link
                          href={`/category/${category.name}?category=${category.id}`}
                          className="flex-shrink-0 w-36 px-4 py-3 rounded-xl hover:shadow-md transition-all cursor-pointer block"
                        >
                          <div className="flex flex-col items-center text-center space-y-3">
                            <motion.div
                              className="p-3 rounded-lg"
                              whileHover={{
                                scale: 1.2,
                                rotate: [0, -5, 5, 0],
                                transition: { duration: 0.3 },
                              }}
                            >
                              {isApiCategory && category.icon ? (
                                // For API categories with icon URLs
                                <img
                                  src={category.icon}
                                  alt={category.name}
                                  width={20}
                                  height={20}
                                  className="object-contain"
                                  onError={(e) => {
                                    // If image fails to load, show fallback icon
                                    e.target.style.display = 'none';
                                  }}
                                />
                              ) : (
                                // For default categories with Lucide icons
                                <Home size={20} />
                              )}
                              
                              {/* Fallback icon for API categories (hidden by default) */}
                              {isApiCategory && (
                                <category.fallbackIcon 
                                  size={20} 
                                  className={category.icon ? "hidden" : ""} 
                                />
                              )}
                            </motion.div>
                            <motion.span
                              className="font-medium text-sm"
                              whileHover={{
                                scale: 1.05,
                                transition: { duration: 0.2 },
                              }}
                            >
                              {category.name}
                            </motion.span>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })
                )}
              </motion.div>
            </div>

            {/* Right Arrow Button */}
            <motion.button
              onClick={() => scroll("right")}
              className={`ml-2 p-2 rounded-full transition-all ${
                showRightArrow
                  ? "opacity-100"
                  : "opacity-50 pointer-events-none"
              }`}
              aria-label="Scroll right"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: showRightArrow ? 1 : 0.5, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronRight
                size={24}
                className="text-gray-400 transition-colors"
              />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}