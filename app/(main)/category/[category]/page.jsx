'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCard } from '@/components/User/Reuseable/ProductCard';
import React, { useState, useEffect } from 'react';
import { BASE_API_URL } from '@/utils/static';
import Loader from '@/components/Loader';
import { useSearchParams } from 'next/navigation';
import { useUserNotification } from '@/context/UserNotificationContext';
import { ProductGridSkeleton } from '@/components/ProductSkeleton';

export default function Page({ params }) {
    const { category } = params;
    const searchParams = useSearchParams();
    const categoryID = searchParams.get('category');
    const { showMessage } = useUserNotification();

    const [products, setProducts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch products when categoryID or currentPage changes
    useEffect(() => {
        if (categoryID) {
            fetchProducts();
        }
    }, [categoryID, currentPage]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await fetch(
                `${BASE_API_URL}api/products/filter/?category=${categoryID}&page=${currentPage}`
            );

            if (!response.ok) {
                throw new Error("Can't get products");
            }

            const data = await response.json();
            setProducts(data.results || []);

            // Calculate total pages (assuming 10 items per page)
            const calculatedPages = Math.ceil(data.count / 10);
            setTotalPages(calculatedPages > 0 ? calculatedPages : 1);

        } catch (err) {
            setError(err.message);
            console.error('Error fetching products:', err);
        } finally {
            setLoading(false);
        }
    };

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    if (loading) {
        return (
            <div className='p-4'>
                <div className='h-10 w-48 bg-gray-700/60 rounded mb-6 animate-pulse'></div>
                <ProductGridSkeleton />
            </div>
        );
    }

    if (error) {
        return (
            <div className="py-10 px-4">
                <motion.h3
                    className="mb-5"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    {decodeURIComponent(category)}
                </motion.h3>
                <div className="text-center py-10">
                    <p className="text-red-500">Error: {error}</p>
                    <button
                        onClick={fetchProducts}
                        className="mt-4 px-4 py-2 bg-green text-white rounded hover:bg-green-dark transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="py-10 px-4">
            <motion.h3
                className="mb-5"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                {decodeURIComponent(category)}
            </motion.h3>

            {products.length === 0 ? (
                <div className="text-center py-10">
                    <p className="text-gray-500">No products found in this category.</p>
                </div>
            ) : (
                <>
                    <motion.div className="grid grid-cols-1 justify-start sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8"
                        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}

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
                                <ProductCard
                                    product={{
                                        id: product.id,
                                        name: product.title,
                                        image: product.images && product.images.length > 0
                                            ? product.images[0]
                                            : `https://picsum.photos/300/200?text=${encodeURIComponent(product.title)}`,
                                        rating: 4.5, // You might want to add rating to your API response
                                        totalRatings: 87, // You might want to add totalRatings to your API response
                                        description: product.description,
                                        price: product.limited_deal_start ? parseFloat(product.limited_deal_price) : parseFloat(product.discounted_price),
                                        discount: product.discount,
                                        originalPrice: parseFloat(product.price)
                                    }}
                                />
                            </motion.div>
                        ))}
                    </motion.div>

                    {totalPages > 1 && (
                        <motion.div
                            className="flex justify-end items-center gap-2 mt-8 mb-10"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                        >
                            {/* Previous button */}
                            <motion.button
                                className="p-2 text-ash border border-ash rounded"
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                whileHover={{ scale: currentPage !== 1 ? 1.05 : 1, backgroundColor: currentPage !== 1 ? "rgba(0,0,0,0.05)" : "transparent" }}
                                whileTap={{ scale: currentPage !== 1 ? 0.95 : 1 }}
                                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            >
                                <motion.svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    whileHover={{ x: currentPage !== 1 ? -2 : 0 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                >
                                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                                </motion.svg>
                            </motion.button>

                            {/* Always show first page */}
                            <motion.button
                                className={`w-10 h-10 flex items-center justify-center border rounded ${currentPage === 1 ? 'bg-green/20 border-green text-green' : 'border-ash text-ash'}`}
                                onClick={() => handlePageChange(1)}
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
                                {currentPage < 4 && totalPages >= 2 && (
                                    <motion.button
                                        className={`w-10 h-10 flex items-center justify-center border rounded ${currentPage === 2 ? 'bg-green/20 border-green text-green' : 'border-ash text-ash'}`}
                                        onClick={() => handlePageChange(2)}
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
                                {currentPage < 4 && totalPages >= 3 && (
                                    <motion.button
                                        className={`w-10 h-10 flex items-center justify-center border rounded ${currentPage === 3 ? 'bg-green/20 border-green text-green' : 'border-ash text-ash'}`}
                                        onClick={() => handlePageChange(3)}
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
                                        onClick={() => handlePageChange(currentPage)}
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
                                {currentPage < totalPages - 2 && totalPages > 5 && (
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
                                {totalPages > 3 && (
                                    <motion.button
                                        className={`w-10 h-10 flex items-center justify-center border rounded ${currentPage === totalPages ? 'bg-green/20 border-green text-green' : 'border-ash text-ash'}`}
                                        onClick={() => handlePageChange(totalPages)}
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
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                whileHover={{ scale: currentPage !== totalPages ? 1.05 : 1, backgroundColor: currentPage !== totalPages ? "rgba(0,0,0,0.05)" : "transparent" }}
                                whileTap={{ scale: currentPage !== totalPages ? 0.95 : 1 }}
                                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            >
                                <motion.svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    whileHover={{ x: currentPage !== totalPages ? 2 : 0 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                >
                                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                </motion.svg>
                            </motion.button>
                        </motion.div>
                    )}
                </>
            )}
        </div>
    );
}