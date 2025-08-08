'use client'

import { ProductCard } from '@/components/User/Reuseable/ProductCard';
import { CardSim, Linkedin } from 'lucide-react';
import { notFound, useSearchParams } from 'next/navigation';
import React from 'react'
import Link from 'next/link';

export default function SearchPage() {
  const searchQuery = useSearchParams().get('q') || '';
  const currentPage = 1; 
    const totalPages = 20; 
  
  // Sample product data - replace with your actual data
  const products = Array(10).fill({
      id: 1,
      name: 'RGB Mouse Pad',
      price: 99.90,
      color: 'Black',
      totalRatings: 150,
      discount: 10,
      description: 'High-quality RGB mouse pad with customizable lighting effects.',
      rating: 4.5,
      size: 'Not available',
      image: 'https://picsum.photos/300/200'
    });

  if (!searchQuery) {
    return notFound();
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 py-8 min-h-screen">
      {/* Breadcrumbs */}
      <nav className="mb-6">
        <ol className="flex items-center space-x-2 text-gray-400">
          <li>
            <Link href="/" className="hover:text-primary transition-colors duration-300">
              Home
            </Link>
          </li>
          <li className="text-gray-600">{">"}</li>
          <li>Search</li>
          <li className="text-gray-600">{">"}</li>
          <li className="font-medium text-primary">{searchQuery}</li>
        </ol>
      </nav>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Section - Left */}
        <section className="w-full md:w-1/4">
          <div className="p-6 rounded-xl bg-gray-800 border border-gray-700 shadow-lg sticky top-32 transition-all duration-300 hover:shadow-primary/10">
            <h4 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-primary">
                <line x1="4" y1="21" x2="4" y2="14"></line>
                <line x1="4" y1="10" x2="4" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12" y2="3"></line>
                <line x1="20" y1="21" x2="20" y2="16"></line>
                <line x1="20" y1="12" x2="20" y2="3"></line>
                <line x1="1" y1="14" x2="7" y2="14"></line>
                <line x1="9" y1="8" x2="15" y2="8"></line>
                <line x1="17" y1="16" x2="23" y2="16"></line>
              </svg>
              Filters
            </h4>
            
            <div className="mb-8">
              <h5 className="font-semibold mb-4 text-gray-300 flex items-center justify-between">
                Category
                <span className="text-xs text-gray-500">3 selected</span>
              </h5>
              <ul className="space-y-3">
                {['Sugary Snacks', 'Salty & Crunchy Bites', 'Energy Drinks'].map((category) => (
                  <li key={category}>
                    <label className="flex items-center gap-3 group cursor-pointer">
                      <div className="relative">
                        <input 
                          type="checkbox" 
                          className="sr-only peer" 
                          defaultChecked={Math.random() > 0.5}
                        />
                        <div className="w-5 h-5 rounded bg-gray-700 peer-checked:bg-primary transition-all duration-200 flex items-center justify-center border border-gray-600 peer-checked:border-primary">
                          <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <span className="text-gray-400 group-hover:text-gray-200 transition-colors duration-200">{category}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="font-semibold mb-4 text-gray-300">Customer ratings</h3>
              <ul className="space-y-3">
                {[5, 4, 3, 2, 1].map((rating) => (
                  <li key={rating}>
                    <label className="flex items-center gap-3 group cursor-pointer">
                      <div className="relative">
                        <input 
                          type="checkbox" 
                          className="sr-only peer" 
                          defaultChecked={rating === 5 || rating === 4}
                        />
                        <div className="w-5 h-5 rounded bg-gray-700 peer-checked:bg-primary transition-all duration-200 flex items-center justify-center border border-gray-600 peer-checked:border-primary">
                          <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <svg 
                            key={i}
                            className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-600'}`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                        <span className="ml-1 text-xs text-gray-500">& Up</span>
                      </div>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            <button className="mt-2 w-full bg-primary hover:bg-primary/90 text-white py-3 px-4 rounded-lg transition-all duration-300 font-medium flex items-center justify-center gap-2 shadow-lg hover:shadow-primary/20 active:scale-95">
              Apply Filters
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <line x1="8" y1="6" x2="21" y2="6"></line>
                <line x1="8" y1="12" x2="21" y2="12"></line>
                <line x1="8" y1="18" x2="21" y2="18"></line>
                <line x1="3" y1="6" x2="3.01" y2="6"></line>
                <line x1="3" y1="12" x2="3.01" y2="12"></line>
                <line x1="3" y1="18" x2="3.01" y2="18"></line>
              </svg>
            </button>
          </div>
        </section>

        {/* Results Section - Right */}
        <section className="w-full md:w-3/4">
          <div className="mb-8">
            <h3 className="text-3xl font-bold text-white mb-2">
              Results for <span className="text-primary">"{searchQuery}"</span>
            </h3>
            <p className="text-gray-400">
              <span className="font-medium text-gray-300">214</span> products found
            </p>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-16 rounded-xl bg-gray-800/50 border border-gray-700 backdrop-blur-sm">
              <CardSim className="mx-auto w-14 h-14 text-gray-500 mb-4" />
              <h4 className="text-xl font-medium text-gray-300 mb-2">No products found</h4>
              <p className="text-gray-500 max-w-md mx-auto">Try adjusting your search or filters to find what you're looking for.</p>
              <button className="mt-6 bg-gray-700 hover:bg-gray-600 text-white py-2 px-6 rounded-lg transition-colors duration-300 border border-gray-600">
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, index) => (
                <ProductCard 
                  key={index}
                  product={product}
                  className="hover:scale-[1.02] transition-transform duration-300 hover:shadow-lg"
                />
              ))}
            </div>
          )}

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
        </section>
      </div>
    </div>
  )
}