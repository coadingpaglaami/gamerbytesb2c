'use client';

import React, { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { BASE_API_URL } from "@/utils/static";
import { format } from 'date-fns';
import Loader from "@/components/Loader";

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
  const [reviews, setReviews] = useState([]);  // State for storing reviews
  const [loading, setLoading] = useState(true);  // State for loading status
  const [error, setError] = useState(null);  // State for error handling

  useEffect(() => {
    // Fetch reviews from the API
    const fetchReviews = async () => {
      try {
        const response = await fetch(BASE_API_URL + 'api/top/reviews/');
        const data = await response.json();
        setReviews(data);  // Set the fetched data
        setLoading(false);  // Update loading state
      } catch (err) {
        setError("Failed to fetch reviews");
        setLoading(false);  // Update loading state even if there's an error
      }
    };

    fetchReviews();
  }, []);  // Empty dependency array means this runs once on mount

  // Display loading or error states
  if (loading) return <div className="py-10"><Loader /></div>;
  if (error) return <div>{error}</div>;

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
