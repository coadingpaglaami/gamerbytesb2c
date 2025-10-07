'use client'

import React, { useState, useEffect } from 'react';
import { Star, Clock, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { ProductCard } from '../Reuseable/ProductCard';
import { motion } from 'framer-motion'
import Loader from '@/components/Loader';
import { BASE_API_URL } from '@/utils/static';
import { ProductGridSkeleton } from '@/components/ProductSkeleton';
import { getTokens } from '@/utils/cookies';

const Countdown = ({ dealEnd }) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const endTime = new Date(dealEnd).getTime();
      const difference = endTime - now;

      if (difference > 0) {
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

        setTimeLeft({ hours, minutes });
      } else {
        setTimeLeft({ hours: 0, minutes: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 60000); // Update every minute

    return () => clearInterval(timer);
  }, [dealEnd]);

  return (
    <div className="flex items-center gap-2 text-sm bg-whitesmoke px-3 py-1 rounded-md">
      <div className="flex items-center gap-1">
        <span className="font-medium bg-[#D9D9D9] text-[black] p-2 rounded">
          {String(timeLeft.hours).padStart(2, '0').split("")[0]}
        </span>
        <span className="font-medium bg-[#D9D9D9] text-[black] p-2 rounded">
          {String(timeLeft.hours).padStart(2, '0').split("")[1]}
        </span>
      </div>
      <div className="flex items-center gap-1">
        <span className="font-medium"></span>
        <span className="font-medium bg-[#D9D9D9] text-[black] p-2 rounded">
          {String(timeLeft.minutes).padStart(2, '0').split("")[0]}
        </span>
        <span className="font-medium bg-[#D9D9D9] text-[black] p-2 rounded">
          {String(timeLeft.minutes).padStart(2, '0').split("")[1]}
        </span>
      </div>
    </div>
  );
};

export default function LimitedDeals() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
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

        const response = await fetch(BASE_API_URL + `api/products/limited-deals/?page=${currentPage}`, {
          headers: token ? {
            "Authorization": `Bearer ${token}`
          } : {}
        }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Check if there are no more products
        if (!data.results || data.results.length === 0) {
          setHasMore(false);
          return;
        }

        // Transform API data to match the component's expected format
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

        // Prevent duplicates by checking if product ID already exists
        setProducts(prev => {
          if (currentPage === 1) {
            return transformedProducts;
          } else {
            const existingIds = new Set(prev.map(p => p.id));
            const newProducts = transformedProducts.filter(product => !existingIds.has(product.id));
            return [...prev, ...newProducts];
          }
        });

        // Check if there's a next page
        if (!data.next) {
          setHasMore(false);
        }

        // Scroll into view after loading more products (not on initial load)
        if (currentPage > 1 && loadMoreRef.current) {
          setTimeout(() => {
            loadMoreRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        }

      } catch (err) {
        console.error('Error fetching limited deals:', err);
        setError('Failed to load limited deals');
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    };

    fetchLimitedDeals();
  }, [currentPage]);

  const handleLoadMore = () => {
    if (!loadingMore && hasMore) {
      setCurrentPage(prev => prev + 1);
    }
  };

  if (error) {
    return (
      <div className="max-w-[1920px] mx-auto py-8 px-4">
        <div className="text-center">
          <p className="text-red-600 text-lg">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Get the first deal's end time for the countdown (assuming all deals have the same end time)
  const dealEndTime = products.length > 0 ? products[0].dealEnd : null;

  return (
    <motion.div
      className="max-w-[1920px] mx-auto py-8 px-4"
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
          <h3 className="text-2xl font-bold">Limited Time Deals</h3>
          {dealEndTime && <Countdown dealEnd={dealEndTime} />}
        </div>
      </motion.div>

      {/* Initial loading state */}
      {loading && products.length === 0 && (
        <div className='mb-5'>
          <ProductGridSkeleton />
        </div>
      )}

      {/* Products grid */}
      <div className="grid grid-cols-1 justify-start sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}
      >
        {products.length === 0 && !loading && (
          <p className="text-center col-span-full text-gray-500">
            No limited deals available at the moment.
          </p>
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

      {/* Load More Button */}
      {products.length > 0 && hasMore && (
        <motion.div
          className="text-center"
          ref={loadMoreRef}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <button
            onClick={handleLoadMore}
            disabled={loadingMore}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loadingMore ? 'Loading...' : 'Load More'}
          </button>
        </motion.div>
      )}

      {/* Loading more indicator */}
      {loadingMore && (
        <div className='mt-5'>
          <Loader />
        </div>
      )}

      {/* No more products message */}
      {!hasMore && products.length > 0 && (
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-gray-500">No more deals to load</p>
        </motion.div>
      )}
    </motion.div>
  );
}