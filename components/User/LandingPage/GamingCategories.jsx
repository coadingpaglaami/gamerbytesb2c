'use client'

import { useState, useRef, useEffect } from 'react';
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
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';

export default function GamingCategories() {
  const categories = [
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
    { id: 15, name: "Gaming Add-ons", icon: Headphones }
  ];

  const scrollContainerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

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
    const scrollAmount = direction === 'left' ? -320 : 320;
    
    container.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    checkScrollPosition();
    const container = scrollContainerRef.current;
    container?.addEventListener('scroll', checkScrollPosition);
    return () => container?.removeEventListener('scroll', checkScrollPosition);
  }, []);

  return (
    <section className="pt-8 relative">
      <div className="px-4 sm:px-6">
        <div className="max-w-[1440px] mx-auto relative">
          <div className="flex items-center">
            {/* Left Arrow Button - positioned outside content */}
            <button 
              onClick={() => scroll('left')}
              className={`mr-2 p-2 rounded-full transition-all ${showLeftArrow ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}
              aria-label="Scroll left"
            >
              <ChevronLeft 
                size={24} 
                className="text-gray-400 transition-colors" 
              />
            </button>

            {/* Categories Container */}
            <div 
              ref={scrollContainerRef}
              className="flex-1 overflow-x-hidden py-4 scroll-smooth touch-none select-none"
            >
              <div className="flex space-x-4 w-max">
                {categories.map((category) => {
                  const IconComponent = category.icon;
                  return (
                    <Link
                      href={`/category/${category.name}`} 
                      key={category.id}
                      className="flex-shrink-0 w-36 px-4 py-3 rounded-xl hover:shadow-md transition-all cursor-pointer"
                    >
                      <div className="flex flex-col items-center text-center space-y-3">
                        <div className="p-3 rounded-lg">
                          <IconComponent size={20} />
                        </div>
                        <span className="font-medium text-sm">
                          {category.name}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Right Arrow Button - positioned outside content */}
            <button 
              onClick={() => scroll('right')}
              className={`ml-2 p-2 rounded-full transition-all ${showRightArrow ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}
              aria-label="Scroll right"
            >
              <ChevronRight 
                size={24} 
                className="text-gray-400 transition-colors" 
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}