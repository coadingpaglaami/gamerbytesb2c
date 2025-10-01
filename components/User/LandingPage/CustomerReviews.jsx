'use client';

import React, { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { BASE_API_URL } from "@/utils/static";
import { format } from 'date-fns';

// Skeleton Loading Component
const ReviewSkeleton = () => (
  <div className="border border-gray-800 rounded-lg p-6 h-full bg-gray-900/30">
    <div className="flex items-start gap-4 mb-4">
      <div className="flex-1">
        <div className="h-5 w-32 bg-gray-700/60 rounded mb-2 animate-pulse"></div>
        <div className="h-3 w-24 bg-gray-700/50 rounded animate-pulse"></div>
      </div>
    </div>

    <div className="flex mb-3 gap-2">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="w-[18px] h-[18px] bg-gray-700/50 rounded animate-pulse"></div>
      ))}
    </div>

    <div className="space-y-2 mb-2">
      <div className="h-4 bg-gray-700/50 rounded w-full animate-pulse"></div>
      <div className="h-4 bg-gray-700/50 rounded w-5/6 animate-pulse"></div>
    </div>
    
    <div className="h-3 w-40 bg-gray-700/50 rounded animate-pulse"></div>
  </div>
);

const ReviewsSkeleton = () => (
  <section className="max-w-[1920px] mx-auto px-4 py-16">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
      <div className="h-8 w-48 bg-gray-700/60 rounded animate-pulse"></div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
      {[...Array(8)].map((_, index) => (
        <ReviewSkeleton key={index} />
      ))}
    </div>
  </section>
);

// Review card component
const ReviewCard = ({ review }) => {
  const formattedDate = format(new Date(review.created_at), 'MMM dd, yyyy hh:mm a');
  return (
    <div className="border h-full border-green-100 rounded-lg p-6">
      <div className="flex items-start gap-4 mb-4">
        <div>
          <h5 className="font-medium ">{review.name}</h5>
          {review.verified && (
            <div className="flex items-center text-xs">
              <span>Verified Buyer</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex mb-3 gap-2">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={18}
            className={`${i < review.rating
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-300"
              }`}
          />
        ))}
      </div>

      <p className="!text-sm mb-2">{review.comment}</p>
      <p className="!text-sm ">{formattedDate}</p>
    </div>
  );
};

export default function CustomerReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch(BASE_API_URL + 'api/top/reviews/');
        const data = await response.json();
        setReviews(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch reviews");
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  if (loading) return <ReviewsSkeleton />;
  
  if (error) {
    return (
      <div className="max-w-[1920px] mx-auto px-4 py-16">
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
    <motion.section
      className="max-w-[1920px] mx-auto px-4 py-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <motion.div
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="text-2xl font-bold">Customer Reviews</h3>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {reviews.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <ReviewCard review={review} />
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}