// components/ProductSchema.jsx
"use client";

import { useEffect } from 'react';

const ProductSchema = ({ product, reviews = [], currentUrl = '' }) => {
  useEffect(() => {
    // This ensures the script is only rendered on the client side
    if (typeof window === 'undefined') return;
  }, []);

  if (!product) return null;

  const schemaData = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.title || product.name || "",
    "description": product.description || "",
    "image": product.images || [],
    "sku": product.product_code || product.id || "",
    "mpn": product.product_code || product.id || "",
    "brand": {
      "@type": "Brand",
      "name": "Gamer Bytes"
    },
    "offers": {
      "@type": "Offer",
      "url": currentUrl || (typeof window !== 'undefined' ? window.location.href : ''),
      "priceCurrency": "USD",
      "price": product.discounted_price || product.price || 0,
      "priceValidUntil": product.limited_deal_end || new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      "availability": product.available_stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "itemCondition": "https://schema.org/NewCondition"
    }
  };

  // Add aggregate rating if there are reviews
  if (reviews && reviews.length > 0) {
    const totalRating = reviews.reduce((acc, review) => acc + (review.rating || 0), 0);
    const averageRating = (totalRating / reviews.length).toFixed(1);
    
    schemaData.aggregateRating = {
      "@type": "AggregateRating",
      "ratingValue": averageRating,
      "reviewCount": reviews.length
    };

    // Add individual reviews (limit to first 3 for performance)
    schemaData.review = reviews.slice(0, 3).map(review => ({
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": review.name || "Anonymous"
      },
      "datePublished": review.created_at || review.date || new Date().toISOString(),
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": review.rating || 0,
        "bestRating": "5"
      },
      "reviewBody": review.comment || ""
    }));
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schemaData)
      }}
    />
  );
};

export default ProductSchema;