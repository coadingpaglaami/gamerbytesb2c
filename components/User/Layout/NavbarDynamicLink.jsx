'use client'

import { Logo } from '@/utils/image';
import { Search, ShoppingCart, User, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Navbar() {
  const cartItems = 3; // This would typically come from your state/cart context
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter()

   const handleSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    // Always redirect to /search?q=query regardless of current page
    router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <nav className="fixed mx-auto top-0 left-0 right-0 z-50 py-5 bg-[#963EC8]">
      <div className="mx-auto px-4 max-w-[1440px] sm:px-6 lg:px-8">
        {/* Desktop Layout */}
        <div className="hidden md:flex items-center justify-between h-16">
          {/* Logo on the left */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-xl font-bold text-white dark:text-white">
              <Image src={Logo} className='rounded-lg w-15'/>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}