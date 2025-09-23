'use client'

import { ProductCard } from '@/components/User/Reuseable/ProductCard';
import { CardSim } from 'lucide-react';
import { notFound, useSearchParams } from 'next/navigation';
import React, { useState, useEffect } from 'react'
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import CustomCheckbox from '@/components/CustomCheckbox';
import { BASE_API_URL } from '@/utils/static';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q') || '';
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const currentPage = 1;
  const totalPages = 20;

  // Fetch all categories from API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${BASE_API_URL}api/user/categories/`);
        if (response.ok) {
          const categoriesData = await response.json();
          setAllCategories(categoriesData);
        }
      } catch (err) {
        console.error('Failed to fetch categories:', err);
      }
    };

    fetchCategories();
  }, []);

  // Fetch products from API with filters
  useEffect(() => {
    const fetchProducts = async () => {
      if (!searchQuery) return;

      try {
        setLoading(true);
        // Build search parameters
        const params = { q: searchQuery };

        // Add category filter if selected - as comma-separated string
        if (selectedCategories.length > 0) {
          // Get category IDs from selected category names
          const categoryIds = selectedCategories.map(catName => {
            const category = allCategories.find(cat => cat.name === catName);
            return category ? category.id : null;
          }).filter(id => id !== null);

          if (categoryIds.length > 0) {
            params.category = categoryIds.join(',');
          }
        }

        // Add rating filter if selected - as comma-separated string
        if (selectedRatings.length > 0) {
          // Sort ratings in descending order and join with commas
          const sortedRatings = [...selectedRatings].sort((a, b) => b - a);
          params.rating = sortedRatings.join(',');
        }

        // Add other optional parameters if they exist
        if (searchParams.get('price_sort')) params.price_sort = searchParams.get('price_sort');
        if (searchParams.get('name_sort')) params.name_sort = searchParams.get('name_sort');
        if (searchParams.get('min_price')) params.min_price = searchParams.get('min_price');
        if (searchParams.get('max_price')) params.max_price = searchParams.get('max_price');

        const queryString = new URLSearchParams(params).toString();
        const response = await fetch(`${BASE_API_URL}api/products/search/?${queryString}`);

        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }

        const data = await response.json();

        // Transform the API response to match ProductCard expectations
        const transformedProducts = data?.map((product, index) => ({
          id: product.id,
          name: product.title,
          image: product.image || `https://picsum.photos/300/200?text=${encodeURIComponent(product.title)}`,
          rating: product.average_rating ? parseFloat(product.average_rating) : 4.5,
          totalRatings: Math.floor(Math.random() * 100) + 50,
          description: product.description || 'No description available',
          price: parseFloat(product.limited_deal_price) || parseFloat(product.discounted_price) || parseFloat(product.price) || 0,
          discount: product.discount || 0,
          originalPrice: parseFloat(product.price) || 0,
          availableStock: product.available_stock,
          productCode: product.product_code,
          category: product.category_detail?.name || 'Uncategorized',
          categoryId: product.category,
          colors: product.colors,
          dealStart: product.limited_deal_start,
          dealEnd: product.limited_deal_end
        })) || [];

        setProducts(transformedProducts);
        setFilteredProducts(transformedProducts);

        // Extract unique categories from transformed products
        const uniqueCategories = Array.from(new Set(transformedProducts
          .map((product) => product.category)
          .filter(Boolean)
        ));
        setCategories(uniqueCategories);

      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        // No fallback to dummy products - just show empty state
        setProducts([]);
        setFilteredProducts([]);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchQuery, searchParams, selectedCategories, selectedRatings, allCategories]);

  // Handle category selection
  const handleCategoryChange = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  // Handle rating selection
  const handleRatingChange = (rating) => {
    setSelectedRatings(prev =>
      prev.includes(rating)
        ? prev.filter(r => r !== rating)
        : [...prev, rating]
    );
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedRatings([]);
  };

  if (!searchQuery) {
    return notFound();
  }

  if (loading) {
    return (
      <motion.div
        className="max-w-[1920px] mx-auto px-4 py-8 min-h-screen flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <p className="text-gray-400">Searching for "{searchQuery}"...</p>
        </motion.div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div
        className="max-w-[1920px] mx-auto px-4 py-8 min-h-screen flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="text-center text-red-400"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p>Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 bg-primary hover:bg-primary/90 text-white py-2 px-4 rounded-lg transition-colors"
          >
            Try Again
          </button>
        </motion.div>
      </motion.div>
    );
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

      <div className="flex flex-col xl:flex-row gap-8">
        {/* Filters Section */}
        <motion.section
          className="w-full xl:w-1/4"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.div
            className="p-6 rounded-xl border min-w-[300px] border-gray-700 shadow-lg sticky top-32 transition-all duration-300 hover:shadow-primary/10"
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

            {/* Category Filter */}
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
                  {selectedCategories.length} selected
                </motion.span>
              </motion.h5>
              <ul className="space-y-3 max-h-60 overflow-y-auto">
                {categories.map((category, index) => (
                  <motion.li
                    key={category}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  >
                    <motion.label
                      className="flex items-center gap-3 group cursor-pointer"
                    >
                      <div className="relative">
                        <CustomCheckbox
                          checked={selectedCategories.includes(category)}
                          onChange={() => handleCategoryChange(category)}
                        />
                      </div>
                      <span className="text-gray-400 group-hover:text-gray-200 transition-colors duration-200">
                        {category}
                      </span>
                    </motion.label>
                  </motion.li>
                ))}
                {categories.length === 0 && (
                  <p className="text-gray-500 text-sm">No categories available</p>
                )}
              </ul>
            </motion.div>

            {/* Rating Filter */}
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
                        <CustomCheckbox
                          checked={selectedRatings.includes(rating)}
                          onChange={() => handleRatingChange(rating)}
                        />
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

            {/* Reset Filters Button */}
            <motion.button
              onClick={resetFilters}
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
              Reset Filters
            </motion.button>
          </motion.div>
        </motion.section>

        {/* Results Section */}
        <motion.section
          className="w-full xl:w-3/4"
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
                {filteredProducts.length}
              </motion.span> products found
              {(selectedCategories.length > 0 || selectedRatings.length > 0) && (
                <span className="text-primary ml-2">
                  (filtered from {products.length})
                </span>
              )}
            </motion.p>
          </motion.div>

          <AnimatePresence mode="wait">
            {filteredProducts.length === 0 ? (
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
                  {products.length === 0
                    ? "No products match your search criteria."
                    : "Try adjusting your filters to find what you're looking for."
                  }
                </motion.p>
                <motion.button
                  onClick={resetFilters}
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
                style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.1 }}
              >
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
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

          {/* Pagination - Only show if there are products */}
          {filteredProducts.length > 0 && (
            <motion.div
              className="flex justify-end items-center gap-2 mt-8 mb-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.8 }}
            >
              {/* Pagination buttons remain the same */}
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

              {/* ... rest of pagination code ... */}
            </motion.div>
          )}
        </motion.section>
      </div>
    </motion.div>
  );
}