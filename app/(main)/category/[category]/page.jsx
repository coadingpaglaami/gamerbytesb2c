'use client'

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
            name: 'Noise-Canceling Over-Ear Headphones',
            image: 'https://picsum.photos/300/200?text=Over-Ear+Headphones',
            rating: 4.6,
            totalRatings: 142,
            description: 'Premium sound with hybrid active noise cancellation and 40-hour battery life.',
            price: 149.99,
            discount: 25,
            originalPrice: 199.99
        },
        {
            id: 2,
            name: 'Smart Fitness Tracker Band 6',
            image: 'https://picsum.photos/300/200?text=Fitness+Tracker',
            rating: 4.3,
            totalRatings: 98,
            description: 'Track steps, heart rate, and sleep with a full-color AMOLED display.',
            price: 59.99,
            discount: 20,
            originalPrice: 74.99
        },
        {
            id: 3,
            name: 'Rugged Outdoor Bluetooth Speaker',
            image: 'https://picsum.photos/300/200?text=Outdoor+Speaker',
            rating: 4.1,
            totalRatings: 73,
            description: 'Waterproof, dustproof speaker with 24-hour battery life and deep bass.',
            price: 89.99,
            discount: 28,
            originalPrice: 124.99
        },
        {
            id: 4,
            name: 'Wireless Ergonomic Mouse Pro',
            image: 'https://picsum.photos/300/200?text=Ergonomic+Mouse',
            rating: 4.8,
            totalRatings: 215,
            description: 'Designed for productivity with adjustable DPI and silent clicks.',
            price: 39.99,
            discount: 10,
            originalPrice: 44.99
        },
        {
            id: 5,
            name: 'Ultra Slim 15W Wireless Charger Pad',
            image: 'https://picsum.photos/300/200?text=Wireless+Charger',
            rating: 4.4,
            totalRatings: 64,
            description: 'Fast-charging pad compatible with iPhone, Android, and earbuds.',
            price: 24.99,
            discount: 17,
            originalPrice: 29.99
        },
        {
            id: 6,
            name: '1080p Compact Home Security Camera',
            image: 'https://picsum.photos/300/200?text=Security+Camera',
            rating: 4.2,
            totalRatings: 133,
            description: 'Motion detection, night vision, and app alerts with cloud storage support.',
            price: 69.99,
            discount: 22,
            originalPrice: 89.99
        },
        {
            id: 7,
            name: 'Mechanical Gaming Keyboard RGB X10',
            image: 'https://picsum.photos/300/200?text=Gaming+Keyboard',
            rating: 4.7,
            totalRatings: 290,
            description: 'Tactile keys, RGB backlight, and anti-ghosting for fast-paced gaming.',
            price: 119.99,
            discount: 30,
            originalPrice: 169.99
        },
        {
            id: 8,
            name: '4K Ultra HD Streaming Stick',
            image: 'https://picsum.photos/300/200?text=Streaming+Stick',
            rating: 4.5,
            totalRatings: 176,
            description: 'Stream your favorite shows with voice control and smart home integration.',
            price: 49.99,
            discount: 16,
            originalPrice: 59.99
        }
    ];

    return (
        <div className='py-10 px-4'>
            <h3 className='mb-5'>{decodeURIComponent(category)}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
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