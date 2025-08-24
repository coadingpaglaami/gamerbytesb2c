'use client'

import { ProductCard } from '@/components/User/Reuseable/ProductCard';
import React from 'react'

export default function page() {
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
            <h3 className='mb-5'>My Wishlist</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                {products.map((product, index) => (
                    <ProductCard key={product.id} imageId={(index % 15) + 1} product={product} />
                ))}
            </div>
            <div className="flex justify-end items-center gap-2 mt-8 mb-10">
                {/* Previous button */}
                <button className="p-2 text-ash border border-ash rounded">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                </button>

                {/* Always show first page */}
                <button
                    className={`w-10 h-10 flex items-center justify-center border rounded ${currentPage === 1 ? 'bg-green/20 border-green text-green' : 'border-ash text-ash'}`}
                >
                    1
                </button>

                {/* Show second page if not too far */}
                {currentPage < 4 && (
                    <button
                        className={`w-10 h-10 flex items-center justify-center border rounded ${currentPage === 2 ? 'bg-green/20 border-green text-green' : 'border-ash text-ash'}`}
                    >
                        2
                    </button>
                )}

                {/* Show third page if not too far */}
                {currentPage < 4 && (
                    <button
                        className={`w-10 h-10 flex items-center justify-center border rounded ${currentPage === 3 ? 'bg-green/20 border-green text-green' : 'border-ash text-ash'}`}
                    >
                        3
                    </button>
                )}

                {/* Show ellipsis if needed */}
                {currentPage > 3 && currentPage < totalPages - 2 && (
                    <span className="px-2 text-ash">...</span>
                )}

                {/* Show current page if in middle range */}
                {currentPage > 3 && currentPage < totalPages - 2 && (
                    <button className="w-10 h-10 flex items-center justify-center border border-green bg-green/20 text-green rounded">
                        {currentPage}
                    </button>
                )}

                {/* Show ellipsis if needed */}
                {currentPage < totalPages - 2 && (
                    <span className="px-2 text-ash">...</span>
                )}

                {/* Show last few pages */}
                {totalPages > 1 && (
                    <button
                        className={`w-10 h-10 flex items-center justify-center border rounded ${currentPage === totalPages ? 'bg-green/20 border-green text-green' : 'border-ash text-ash'}`}
                    >
                        {totalPages}
                    </button>
                )}

                {/* Next button */}
                <button className="p-2 text-ash border border-ash rounded">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                </button>
            </div>
        </div>
    )
}