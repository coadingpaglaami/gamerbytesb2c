'use client'

import { ProductCard } from '@/components/User/Reuseable/ProductCard';
import { CardSim, Linkedin } from 'lucide-react';
import { notFound, useSearchParams } from 'next/navigation';
import React from 'react'
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';


export default function SearchPage() {
  const searchQuery = useSearchParams().get('q') || '';
  const currentPage = 1;
  const totalPages = 20;

  // Sample product data - replace with your actual data
  const products = [
    {
      id: 1,
      name: 'Egg Poached Delight',
      image: 'https://picsum.photos/300/200?text=Egg+Poached',
      rating: 4.5,
      totalRatings: 87,
      description: 'Perfectly poached eggs served with a buttery toast.',
      price: 5.99,
      discount: 10,
      originalPrice: 6.66
    },
    {
      id: 2,
      name: 'Strawberry Cake Slice',
      image: 'https://picsum.photos/300/200?text=Strawberry+Cake',
      rating: 4.7,
      totalRatings: 102,
      description: 'Moist sponge cake layered with fresh strawberries and cream.',
      price: 4.99,
      discount: 15,
      originalPrice: 5.88
    },
    {
      id: 3,
      name: 'Fresh Strawberries Box',
      image: 'https://picsum.photos/300/200?text=Strawberries',
      rating: 4.6,
      totalRatings: 140,
      description: 'Juicy and sweet organic strawberries picked fresh.',
      price: 3.49,
      discount: 12,
      originalPrice: 3.97
    },
    {
      id: 4,
      name: 'Seedless Grapes Pack',
      image: 'https://picsum.photos/300/200?text=Grapes',
      rating: 4.4,
      totalRatings: 75,
      description: 'Crisp, sweet, and ready-to-eat green seedless grapes.',
      price: 2.99,
      discount: 8,
      originalPrice: 3.25
    },
    {
      id: 5,
      name: 'Homemade Veg Soup Bowl',
      image: 'https://picsum.photos/300/200?text=Veg+Soup',
      rating: 4.3,
      totalRatings: 63,
      description: 'Warm and hearty vegetable soup made with fresh ingredients.',
      price: 6.99,
      discount: 20,
      originalPrice: 8.74
    },
    {
      id: 6,
      name: 'Fresh Vegetable Mix',
      image: 'https://picsum.photos/300/200?text=Vegetables',
      rating: 4.5,
      totalRatings: 88,
      description: 'A healthy mix of seasonal vegetables, washed and ready to cook.',
      price: 7.99,
      discount: 18,
      originalPrice: 9.74
    },
    {
      id: 7,
      name: 'Glazed Donuts 6-Pack',
      image: 'https://picsum.photos/300/200?text=Donuts',
      rating: 4.8,
      totalRatings: 132,
      description: 'Soft and fluffy donuts glazed with a sweet sugar coating.',
      price: 5.49,
      discount: 10,
      originalPrice: 6.10
    },
    {
      id: 8,
      name: 'Waffle Ice Cream Delight',
      image: 'https://picsum.photos/300/200?text=Waffle+Ice+Cream',
      rating: 4.9,
      totalRatings: 151,
      description: 'Crispy waffle topped with a scoop of creamy vanilla ice cream.',
      price: 6.49,
      discount: 14,
      originalPrice: 7.55
    }
  ];

  if (!searchQuery) {
    return notFound();
  }

  return (
<motion.div 
  className="max-w-[1920px] mx-auto px-4 py-8 min-h-screen"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
>
  {/* Breadcrumbs */}
  <motion.nav 
    className="mb-6"
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.1 }}
  >
    <ol className="flex items-center space-x-2 text-gray-400">
      <motion.li
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Link href="/" className="hover:text-primary transition-colors duration-300">
          Home
        </Link>
      </motion.li>
      <motion.li 
        className="text-gray-600"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2, delay: 0.3 }}
      >
        {">"}
      </motion.li>
      <motion.li
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.4 }}
      >
        Search
      </motion.li>
      <motion.li 
        className="text-gray-600"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2, delay: 0.5 }}
      >
        {">"}
      </motion.li>
      <motion.li 
        className="font-medium text-primary"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.6 }}
      >
        {searchQuery}
      </motion.li>
    </ol>
  </motion.nav>

  <div className="flex flex-col md:flex-row gap-8">
    {/* Filters Section - Left */}
    <motion.section 
      className="w-full md:w-1/4"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <motion.div 
        className="p-6 rounded-xl bg-gray-800 border border-gray-700 shadow-lg sticky top-32 transition-all duration-300 hover:shadow-primary/10"
        whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <motion.h4 
          className="text-xl font-bold mb-6 flex items-center gap-2 text-white"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <motion.svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="w-5 h-5 text-primary"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          >
            <line x1="4" y1="21" x2="4" y2="14"></line>
            <line x1="4" y1="10" x2="4" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12" y2="3"></line>
            <line x1="20" y1="21" x2="20" y2="16"></line>
            <line x1="20" y1="12" x2="20" y2="3"></line>
            <line x1="1" y1="14" x2="7" y2="14"></line>
            <line x1="9" y1="8" x2="15" y2="8"></line>
            <line x1="17" y1="16" x2="23" y2="16"></line>
          </motion.svg>
          Filters
        </motion.h4>
        
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <motion.h5 
            className="font-semibold mb-4 text-gray-300 flex items-center justify-between"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.7 }}
          >
            Category
            <motion.span 
              className="text-xs text-gray-500"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, delay: 0.8 }}
            >
              3 selected
            </motion.span>
          </motion.h5>
          <ul className="space-y-3">
            {['Sugary Snacks', 'Salty & Crunchy Bites', 'Energy Drinks'].map((category, index) => (
              <motion.li 
                key={category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
              >
                <motion.label 
                  className="flex items-center gap-3 group cursor-pointer"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <div className="relative">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      defaultChecked={Math.random() > 0.5}
                    />
                    <motion.div 
                      className="w-5 h-5 rounded bg-gray-700 peer-checked:bg-primary transition-all duration-200 flex items-center justify-center border border-gray-600 peer-checked:border-primary"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                  </div>
                  <span className="text-gray-400 group-hover:text-gray-200 transition-colors duration-200">{category}</span>
                </motion.label>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.1 }}
        >
          <motion.h3 
            className="font-semibold mb-4 text-gray-300"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 1.2 }}
          >
            Customer ratings
          </motion.h3>
          <ul className="space-y-3">
            {[5, 4, 3, 2, 1].map((rating, index) => (
              <motion.li 
                key={rating}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 1.3 + index * 0.1 }}
              >
                <motion.label 
                  className="flex items-center gap-3 group cursor-pointer"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <div className="relative">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      defaultChecked={rating === 5 || rating === 4}
                    />
                    <motion.div 
                      className="w-5 h-5 rounded bg-gray-700 peer-checked:bg-primary transition-all duration-200 flex items-center justify-center border border-gray-600 peer-checked:border-primary"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                  </div>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <motion.svg 
                        key={i}
                        className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-600'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ 
                          duration: 0.2, 
                          delay: 1.4 + index * 0.1 + i * 0.05,
                          type: "spring",
                          stiffness: 500 
                        }}
                        whileHover={{ scale: 1.2 }}
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </motion.svg>
                    ))}
                    <span className="ml-1 text-xs text-gray-500">& Up</span>
                  </div>
                </motion.label>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.button 
          className="mt-2 w-full bg-primary hover:bg-primary/90 text-white py-3 px-4 rounded-lg transition-all duration-300 font-medium flex items-center justify-center gap-2 shadow-lg hover:shadow-primary/20 active:scale-95"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.8 }}
          whileHover={{ 
            scale: 1.05,
            boxShadow: "0 10px 30px rgba(139, 69, 19, 0.3)" 
          }}
          whileTap={{ scale: 0.95 }}
        >
          Apply Filters
          <motion.svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="w-4 h-4"
            animate={{ x: [0, 2, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 2 }}
          >
            <line x1="8" y1="6" x2="21" y2="6"></line>
            <line x1="8" y1="12" x2="21" y2="12"></line>
            <line x1="8" y1="18" x2="21" y2="18"></line>
            <line x1="3" y1="6" x2="3.01" y2="6"></line>
            <line x1="3" y1="12" x2="3.01" y2="12"></line>
            <line x1="3" y1="18" x2="3.01" y2="18"></line>
          </motion.svg>
        </motion.button>
      </motion.div>
    </motion.section>

    {/* Results Section - Right */}
    <motion.section 
      className="w-full md:w-3/4"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      <motion.div 
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <motion.h3 
          className="text-3xl font-bold text-white mb-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          Results for <motion.span 
            className="text-primary"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, delay: 0.8 }}
          >
            "{searchQuery}"
          </motion.span>
        </motion.h3>
        <motion.p 
          className="text-gray-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
        >
          <motion.span 
            className="font-medium text-gray-300"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 500, delay: 1 }}
          >
            214
          </motion.span> products found
        </motion.p>
      </motion.div>

      <AnimatePresence mode="wait">
        {products.length === 0 ? (
          <motion.div 
            className="text-center py-16 rounded-xl bg-gray-800/50 border border-gray-700 backdrop-blur-sm"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5, delay: 1.1 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              <CardSim className="mx-auto w-14 h-14 text-gray-500 mb-4" />
            </motion.div>
            <motion.h4 
              className="text-xl font-medium text-gray-300 mb-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.3 }}
            >
              No products found
            </motion.h4>
            <motion.p 
              className="text-gray-500 max-w-md mx-auto"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.4 }}
            >
              Try adjusting your search or filters to find what you're looking for.
            </motion.p>
            <motion.button 
              className="mt-6 bg-gray-700 hover:bg-gray-600 text-white py-2 px-6 rounded-lg transition-colors duration-300 border border-gray-600"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.5 }}
              whileHover={{ scale: 1.05, boxShadow: "0 5px 15px rgba(0,0,0,0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              Reset Filters
            </motion.button>
          </motion.div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.1 }}
          >
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.5, 
                  delay: 1.2 + index * 0.1,
                  type: "spring",
                  stiffness: 300 
                }}
                whileHover={{ 
                  y: -8,
                  transition: { type: "spring", stiffness: 400 }
                }}
              >
                <ProductCard 
                  imageId={(index % 15) + 1}
                  product={product}
                  className="hover:scale-[1.02] transition-transform duration-300 hover:shadow-lg"
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        className="flex justify-end items-center gap-2 mt-8 mb-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.8 }}
      >
        {/* Previous button */}
        <motion.button 
          className="p-2 text-ash border border-ash rounded"
          whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 1.9 }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </motion.button>

        {/* Always show first page */}
        <motion.button
          className={`w-10 h-10 flex items-center justify-center border rounded ${currentPage === 1 ? 'bg-green/20 border-green text-green' : 'border-ash text-ash'}`}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 2 }}
        >
          1
        </motion.button>

        {/* Show second page if not too far */}
        {currentPage < 4 && (
          <motion.button
            className={`w-10 h-10 flex items-center justify-center border rounded ${currentPage === 2 ? 'bg-green/20 border-green text-green' : 'border-ash text-ash'}`}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 2.1 }}
          >
            2
          </motion.button>
        )}

        {/* Show third page if not too far */}
        {currentPage < 4 && (
          <motion.button
            className={`w-10 h-10 flex items-center justify-center border rounded ${currentPage === 3 ? 'bg-green/20 border-green text-green' : 'border-ash text-ash'}`}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 2.2 }}
          >
            3
          </motion.button>
        )}

        {/* Show ellipsis if needed */}
        {currentPage > 3 && currentPage < totalPages - 2 && (
          <motion.span 
            className="px-2 text-ash"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 2.3 }}
          >
            ...
          </motion.span>
        )}

        {/* Show current page if in middle range */}
        {currentPage > 3 && currentPage < totalPages - 2 && (
          <motion.button 
            className="w-10 h-10 flex items-center justify-center border border-green bg-green/20 text-green rounded"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 500, delay: 2.3 }}
          >
            {currentPage}
          </motion.button>
        )}

        {/* Show ellipsis if needed */}
        {currentPage < totalPages - 2 && (
          <motion.span 
            className="px-2 text-ash"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 2.4 }}
          >
            ...
          </motion.span>
        )}

        {/* Show last few pages */}
        {totalPages > 1 && (
          <motion.button
            className={`w-10 h-10 flex items-center justify-center border rounded ${currentPage === totalPages ? 'bg-green/20 border-green text-green' : 'border-ash text-ash'}`}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 2.5 }}
          >
            {totalPages}
          </motion.button>
        )}

        {/* Next button */}
        <motion.button 
          className="p-2 text-ash border border-ash rounded"
          whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 2.6 }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </motion.button>
      </motion.div>
    </motion.section>
  </div>
</motion.div>
  )
}