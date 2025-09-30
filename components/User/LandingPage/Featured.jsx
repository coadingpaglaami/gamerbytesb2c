'use client'

import React, { useEffect, useState } from 'react';
import { Star, Clock, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { ProductCard } from '../Reuseable/ProductCard';
import { motion } from 'framer-motion'
import { BASE_API_URL } from '@/utils/static';
import Loader from '@/components/Loader';



export default function Featured() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchLimitedDeals = async () => {
      try {
        setLoading(true);
        const response = await fetch(BASE_API_URL + `api/top/products/?page=${currentPage}`);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        // Transform API data to match the component's expected format
        const transformedProducts = data.map((product, index) => ({
          id: product.id,
          name: product.title,
          image: product.image || `https://picsum.photos/300/200?text=${encodeURIComponent(product.title)}`,
          rating: 4.5, // Default rating since API doesn't provide this
          totalRatings: Math.floor(Math.random() * 100) + 50, // Random rating count
          description: product.description,
          price: product.limited_deal_start ? parseFloat(product.limited_deal_price) : product.discounted_price,
          discount: product.discount,
          originalPrice: parseFloat(product.price),
          availableStock: product.available_stock,
          productCode: product.product_code,
          category: product.category_detail,
          colors: product.colors,
          dealStart: product.limited_deal_start,
          dealEnd: product.limited_deal_end
        }));

        setProducts(transformedProducts);
      } catch (err) {
        console.error('Error fetching limited deals:', err);
        setError('Failed to load featured products');
      } finally {
        setLoading(false);
      }
    };

    fetchLimitedDeals();
  }, [currentPage]);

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
        </div>
      </motion.div>

      {/* Products grid */}
      {/* Products grid */}
      {loading && (
        <div className='mb-5'>
          <Loader />
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {!loading && products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <ProductCard imageId={(index % 15) + 1} product={product} />
          </motion.div>
        ))}
      </div>

      {/* Load more button */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <button onClick={()=> setCurrentPage((prev)=> prev++)} className="btn-secondary">
          Load More
        </button>
      </motion.div>
    </motion.div>
  );
}