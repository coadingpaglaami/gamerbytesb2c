'use client';

import React from 'react';

// Single Product Card Skeleton
export const ProductCardSkeleton = ({ className = "" }) => {
  return (
    <div className={`relative bg-gray-900/50 border border-gray-800 rounded-lg overflow-hidden ${className}`}>
      {/* Wishlist circle - top right */}
      <div className="absolute top-3 right-3 z-10 w-10 h-10 bg-gray-700/60 rounded-full animate-pulse"></div>

      {/* Product Image */}
      <div className="w-full h-64 bg-gray-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-700/20 to-transparent animate-shimmer"></div>
      </div>

      {/* Product Details */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <div className="h-6 bg-gray-700/60 rounded w-3/4 animate-pulse"></div>

        {/* Description */}
        <div className="space-y-2">
          <div className="h-4 bg-gray-700/50 rounded w-full animate-pulse"></div>
          <div className="h-4 bg-gray-700/50 rounded w-5/6 animate-pulse"></div>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 pt-2">
          <div className="h-7 bg-gray-700/60 rounded w-24 animate-pulse"></div>
          <div className="h-6 bg-gray-700/50 rounded w-20 animate-pulse"></div>
        </div>

        {/* Buttons - Horizontal */}
        <div className="flex gap-3 pt-2">
          <div className="flex-1 h-10 bg-gray-700/60 rounded animate-pulse"></div>
          <div className="flex-1 h-10 bg-gray-700/60 rounded animate-pulse"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
};

// Product Grid Skeleton
export const ProductGridSkeleton = ({ count = 6 }) => {
  return (
    <div 
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" 
      style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}
    >
      {[...Array(count)].map((_, index) => (
        <ProductCardSkeleton
          key={index}
          className="hover:scale-[1.02] transition-transform duration-300"
        />
      ))}
    </div>
  );
};

