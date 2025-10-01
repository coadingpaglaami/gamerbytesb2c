'use client'

import { ProductGridSkeleton } from '@/components/ProductSkeleton';
import { ProductCard } from '@/components/User/Reuseable/ProductCard';
import { getTokens } from '@/utils/cookies';
import { BASE_API_URL } from '@/utils/static';
import React, { useState, useEffect } from 'react'

export default function WishlistPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch wishlist data from API
    const fetchWishlist = async (page = 1) => {
        try {
            setLoading(true);
            const response = await fetch(BASE_API_URL + `api/wishlist/?page=${page}`, {
                headers: {
                    "Authorization": `Bearer ${getTokens().access_token}`
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to fetch wishlist');
            }
            
            const data = await response.json();
            
            // Transform the API data to match ProductCard component expectations
            const transformedProducts = data.results.map((product, index) => ({
                id: product.id,
                name: product.product_details.title,
                image: product.product_details.image || `https://picsum.photos/300/200?text=${encodeURIComponent(product.product_details.title)}`,
                rating: product.average_rating || 4.5,
                totalRatings: Math.floor(Math.random() * 100) + 50,
                description: product.product_details.description,
                price: product.product_details.limited_deal_start ? 
                    parseFloat(product.product_details.limited_deal_price) : 
                    product.product_details.discounted_price,
                discount: product.product_details.discount,
                originalPrice: parseFloat(product.product_details.price),
                availableStock: product.product_details.available_stock,
                productCode: product.product_details.product_code,
                category: product.product_details.category_detail,
                colors: product.product_details.colors,
                dealStart: product.product_details.limited_deal_start,
                dealEnd: product.product_details.limited_deal_end,
                inWishlist: true,
                addedAt: product.added_at
            }));

            setProducts(transformedProducts);
            setTotalPages(Math.ceil(data.count / 10)); // Assuming 10 items per page
            setCurrentPage(page);
        } catch (err) {
            setError(err.message);
            console.error('Error fetching wishlist:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWishlist(1);
    }, []);

    // Handle page change
    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            fetchWishlist(page);
        }
    };

    // Generate page numbers to display
    const getPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5;
        
        if (totalPages <= maxVisiblePages) {
            // Show all pages if total pages is less than max visible
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Always show first page
            pages.push(1);
            
            // Calculate start and end of page range
            let startPage = Math.max(2, currentPage - 1);
            let endPage = Math.min(totalPages - 1, currentPage + 1);
            
            // Adjust if we're at the beginning
            if (currentPage <= 3) {
                endPage = 4;
            }
            // Adjust if we're at the end
            else if (currentPage >= totalPages - 2) {
                startPage = totalPages - 3;
            }
            
            // Add ellipsis after first page if needed
            if (startPage > 2) {
                pages.push('...');
            }
            
            // Add middle pages
            for (let i = startPage; i <= endPage; i++) {
                pages.push(i);
            }
            
            // Add ellipsis before last page if needed
            if (endPage < totalPages - 1) {
                pages.push('...');
            }
            
            // Always show last page
            if (totalPages > 1) {
                pages.push(totalPages);
            }
        }
        
        return pages;
    };

    if (loading) {
        return (
            <div className='py-10 px-4'>
                <h3 className='mb-5'>My Wishlist</h3>
                <ProductGridSkeleton />
            </div>
        );
    }

    if (error) {
        return (
            <div className='py-10 px-4'>
                <h3 className='mb-5'>My Wishlist</h3>
                <div className="text-center py-20 text-red-500">
                    Error: {error}
                </div>
            </div>
        );
    }

    return (
        <div className='pb-10 px-4'>
            <h3 className='mb-5'>My Wishlist</h3>
            
            {products.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-gray-500 text-lg">Your wishlist is empty</p>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8"
                        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}
                    >
                        {products.map((product, index) => (
                            <ProductCard 
                                key={product.id} 
                                imageId={(index % 15) + 1} 
                                product={product} 
                            />
                        ))}
                    </div>
                    
                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex justify-end items-center gap-2 mt-8 mb-10">
                            {/* Previous button */}
                            <button 
                                className={`p-2 border rounded ${currentPage === 1 ? 'border-gray-300 text-gray-300 cursor-not-allowed' : 'border-ash text-ash hover:bg-gray-50'}`}
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            </button>

                            {/* Page numbers */}
                            {getPageNumbers().map((page, index) => (
                                page === '...' ? (
                                    <span key={`ellipsis-${index}`} className="px-2 text-ash">...</span>
                                ) : (
                                    <button
                                        key={page}
                                        className={`w-10 h-10 flex items-center justify-center border rounded ${
                                            currentPage === page 
                                                ? 'bg-green/20 border-green text-green' 
                                                : 'border-ash text-ash hover:bg-gray-50'
                                        }`}
                                        onClick={() => handlePageChange(page)}
                                    >
                                        {page}
                                    </button>
                                )
                            ))}

                            {/* Next button */}
                            <button 
                                className={`p-2 border rounded ${currentPage === totalPages ? 'border-gray-300 text-gray-300 cursor-not-allowed' : 'border-ash text-ash hover:bg-gray-50'}`}
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                </svg>
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}