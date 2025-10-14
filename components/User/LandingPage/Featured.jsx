'use client'

import React, { useEffect, useState } from 'react';
import { Star, Clock, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { ProductCard } from '../Reuseable/ProductCard';
import { motion } from 'framer-motion'
import { BASE_API_URL } from '@/utils/static';
import Loader from '@/components/Loader';
import { ProductGridSkeleton } from '@/components/ProductSkeleton';
import { getTokens } from '@/utils/cookies';

export default function Featured() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const loadMoreRef = React.useRef(null);
  const token = getTokens().access_token;

  useEffect(() => {
    const fetchLimitedDeals = async () => {
      try {
        // Use different loading state for initial load vs pagination
        if (currentPage === 1) {
          setLoading(true);
        } else {
          setLoadingMore(true);
        }
        
        const response = await fetch(BASE_API_URL + `api/top/products/?page=${currentPage}`, {
          headers: token ? {
            "Authorization": `Bearer ${token}`
          } : {}
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        // Check if there are no more products or if we've reached the last page
        if (!data || !data.results || data.results.length === 0) {
          setHasMore(false);
          // If it's the first page and no products, clear any existing products
          if (currentPage === 1) {
            setProducts([]);
          }
          return;
        }

        // Calculate total pages based on count and page size
        // Assuming default page size is 10, adjust if your API uses different page size
        const pageSize = 10; // Adjust this based on your API's page size
        const calculatedTotalPages = Math.ceil(data.count / pageSize);
        setTotalPages(calculatedTotalPages);

        // Check if current page is the last page
        if (currentPage >= calculatedTotalPages) {
          setHasMore(false);
        }

        const transformedProducts = data.results.map((product, index) => ({
          id: product.id,
          name: product.title,
          image: product.image || `https://picsum.photos/300/200?text=${encodeURIComponent(product.title)}`,
          rating: 4.5,
          totalRatings: Math.floor(Math.random() * 100) + 50,
          description: product.description,
          price: product.limited_deal_start ? parseFloat(product.limited_deal_price) : product.discounted_price,
          discount: product.discount,
          originalPrice: parseFloat(product.price),
          availableStock: product.available_stock,
          productCode: product.product_code,
          category: product.category_detail,
          colors: product.colors,
          dealStart: product.limited_deal_start,
          dealEnd: product.limited_deal_end,
          in_wishlist: product.in_wishlist
        }));

        // For first page, replace products; for subsequent pages, append products
        if (currentPage === 1) {
          setProducts(transformedProducts);
        } else {
          // Prevent duplicates by checking if product ID already exists
          setProducts(prev => {
            const existingIds = new Set(prev.map(p => p.id));
            const newProducts = transformedProducts.filter(product => !existingIds.has(product.id));
            return [...prev, ...newProducts];
          });
        }

      } catch (err) {
        console.error('Error fetching limited deals:', err);
        setError('Failed to load featured products');
        // If it's the first page and there's an error, ensure loading state is reset
        if (currentPage === 1) {
          setProducts([]);
        }
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    };

    fetchLimitedDeals();
  }, [currentPage]);

  const handleLoadMore = () => {
    if (!loadingMore && hasMore && currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  };

  // Reset pagination when component mounts or when filters change
  const resetPagination = () => {
    setCurrentPage(1);
    setHasMore(true);
    setProducts([]);
  };

  // Optional: Add infinite scroll with intersection observer
  useEffect(() => {
    if (!loadMoreRef.current || !hasMore || loadingMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          handleLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(loadMoreRef.current);

    return () => {
      if (loadMoreRef.current) {
        observer.unobserve(loadMoreRef.current);
      }
    };
  }, [hasMore, loadingMore]);

  if (error && products.length === 0) {
    return (
      <div className="max-w-[1920px] mx-auto py-8 px-4">
        <div className="text-center">
          <p className="text-red-600 text-lg">{error}</p>
          <button
            onClick={resetPagination}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="max-w-[1920px] mx-auto py-8 pb-16 px-4"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
    >
      {/* Header with countdown and view all button */}
      <motion.div
        className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="flex items-center gap-4">
          <h3 className="text-2xl font-bold">Featured Products</h3>
          {products.length > 0 && (
            <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {products.length}+ products
            </span>
          )}
        </div>
      </motion.div>

      {/* Initial loading state */}
      {loading && products.length === 0 && (
        <div className='mb-5'>
          <ProductGridSkeleton />
        </div>
      )}

      {/* Products grid */}
      <div 
        className="grid grid-cols-1 justify-start sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}
      >
        {products.length === 0 && !loading && (
          <div className="text-center col-span-full py-12">
            <p className="text-gray-500 text-lg mb-4">
              No featured products available at the moment.
            </p>
            <button
              onClick={resetPagination}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Refresh
            </button>
          </div>
        )}
        {products.map((product, index) => (
          <motion.div
            key={`${product.id}-${index}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (index % 8) * 0.1 }}
          >
            <ProductCard imageId={(index % 15) + 1} product={product} />
          </motion.div>
        ))}
      </div>

      {/* Load More Button - Only show if there are products and more to load */}
      {products.length > 0 && hasMore && (
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <button 
            onClick={handleLoadMore} 
            disabled={loadingMore}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px]"
          >
            {loadingMore ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Loading...
              </div>
            ) : (
              'Load More'
            )}
          </button>
        </motion.div>
      )}

      {/* Loading more indicator with skeleton */}
      {loadingMore && (
        <div className='mt-5'>
          <ProductGridSkeleton count={4} />
        </div>
      )}


      {/* Invisible element for intersection observer */}
      {hasMore && <div ref={loadMoreRef} className="h-10" />}
    </motion.div>
  );
}