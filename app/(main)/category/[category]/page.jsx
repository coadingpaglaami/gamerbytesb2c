'use client';
import { motion, AnimatePresence } from 'framer-motion';

import { ProductCard } from '@/components/User/Reuseable/ProductCard';
import React from 'react'

export default function page({ params }) {
    const { category } = params;
    const currentPage = 1; 
    const totalPages = 20; 

    // Dummy product data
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


    return (
        <div className='py-10 px-4'>
    <motion.h3 
        className='mb-5'
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
    >
        {decodeURIComponent(category)}
    </motion.h3>
    
    <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
    >
        {products.map((product, index) => (
            <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                    duration: 0.5, 
                    delay: index * 0.1,
                    ease: "easeOut"
                }}
                whileHover={{ scale: 1.02 }}
            >
                <ProductCard imageId={(index % 15) + 1} product={product} />
            </motion.div>
        ))}
    </motion.div>
    
    <motion.div 
        className="flex justify-end items-center gap-2 mt-8 mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
    >
        {/* Previous button */}
        <motion.button 
            className="p-2 text-ash border border-ash rounded"
            whileHover={{ scale: 1.05, backgroundColor: "rgba(0,0,0,0.05)" }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
            <motion.svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5" 
                viewBox="0 0 20 20" 
                fill="currentColor"
                whileHover={{ x: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </motion.svg>
        </motion.button>

        {/* Always show first page */}
        <motion.button
            className={`w-10 h-10 flex items-center justify-center border rounded ${currentPage === 1 ? 'bg-green/20 border-green text-green' : 'border-ash text-ash'}`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            layout
        >
            <motion.span
                key="page-1"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
            >
                1
            </motion.span>
        </motion.button>

        {/* Show second page if not too far */}
        <AnimatePresence>
            {currentPage < 4 && (
                <motion.button
                    className={`w-10 h-10 flex items-center justify-center border rounded ${currentPage === 2 ? 'bg-green/20 border-green text-green' : 'border-ash text-ash'}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    layout
                >
                    <motion.span
                        key="page-2"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                    >
                        2
                    </motion.span>
                </motion.button>
            )}
        </AnimatePresence>

        {/* Show third page if not too far */}
        <AnimatePresence>
            {currentPage < 4 && (
                <motion.button
                    className={`w-10 h-10 flex items-center justify-center border rounded ${currentPage === 3 ? 'bg-green/20 border-green text-green' : 'border-ash text-ash'}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    layout
                >
                    <motion.span
                        key="page-3"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                    >
                        3
                    </motion.span>
                </motion.button>
            )}
        </AnimatePresence>

        {/* Show ellipsis if needed */}
        <AnimatePresence>
            {currentPage > 3 && currentPage < totalPages - 2 && (
                <motion.span 
                    className="px-2 text-ash"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    ...
                </motion.span>
            )}
        </AnimatePresence>

        {/* Show current page if in middle range */}
        <AnimatePresence>
            {currentPage > 3 && currentPage < totalPages - 2 && (
                <motion.button 
                    className="w-10 h-10 flex items-center justify-center border border-green bg-green/20 text-green rounded"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    layout
                >
                    <motion.span
                        key={`page-${currentPage}`}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                    >
                        {currentPage}
                    </motion.span>
                </motion.button>
            )}
        </AnimatePresence>

        {/* Show ellipsis if needed */}
        <AnimatePresence>
            {currentPage < totalPages - 2 && (
                <motion.span 
                    className="px-2 text-ash"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    ...
                </motion.span>
            )}
        </AnimatePresence>

        {/* Show last few pages */}
        <AnimatePresence>
            {totalPages > 1 && (
                <motion.button
                    className={`w-10 h-10 flex items-center justify-center border rounded ${currentPage === totalPages ? 'bg-green/20 border-green text-green' : 'border-ash text-ash'}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    layout
                >
                    <motion.span
                        key={`page-${totalPages}`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                    >
                        {totalPages}
                    </motion.span>
                </motion.button>
            )}
        </AnimatePresence>

        {/* Next button */}
        <motion.button 
            className="p-2 text-ash border border-ash rounded"
            whileHover={{ scale: 1.05, backgroundColor: "rgba(0,0,0,0.05)" }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
            <motion.svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5" 
                viewBox="0 0 20 20" 
                fill="currentColor"
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </motion.svg>
        </motion.button>
    </motion.div>
</div>
    )
}