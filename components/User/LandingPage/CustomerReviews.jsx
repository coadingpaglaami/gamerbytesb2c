'use client'

import React from "react";
import { Star, ChevronRight, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

// Dummy review data
const reviews = [
  {
    id: 1,
    name: "Alex Johnson",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
    review:
      "Absolutely love this product! The sound quality is amazing and battery life lasts all day. Would definitely recommend to anyone looking for premium headphones.",
    date: "2 days ago",
    verified: true,
  },
  {
    id: 2,
    name: "Sarah Williams",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 4,
    review:
      "Great value for the price. Comfortable to wear for long periods. The noise cancellation works really well on flights.",
    date: "1 week ago",
    verified: true,
  },
  {
    id: 3,
    name: "Michael Chen",
    image: "https://randomuser.me/api/portraits/men/67.jpg",
    rating: 5,
    review:
      "These exceeded my expectations. The build quality is excellent and they look even better in person than in photos.",
    date: "2 weeks ago",
    verified: true,
  },
  {
    id: 4,
    name: "Emily Rodriguez",
    image: "https://randomuser.me/api/portraits/women/28.jpg",
    rating: 3,
    review:
      "Good overall but the ear cushions could be more comfortable. Sound quality is decent for the price range.",
    date: "3 weeks ago",
    verified: true,
  },
  {
    id: 5,
    name: "David Kim",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    rating: 5,
    review:
      "Perfect gift for my brother who is an audiophile. He loves them! Shipping was fast and packaging was secure.",
    date: "1 month ago",
    verified: true,
  },
  {
    id: 6,
    name: "Jessica Lee",
    image: "https://randomuser.me/api/portraits/women/63.jpg",
    rating: 4,
    review:
      "Very happy with my purchase. The Bluetooth connection is stable and the touch controls are intuitive.",
    date: "1 month ago",
    verified: true,
  },
  {
    id: 7,
    name: "Robert Taylor",
    image: "https://randomuser.me/api/portraits/men/82.jpg",
    rating: 5,
    review:
      "Worth every penny! The sound is crisp and clear, with deep bass. Much better than my previous headphones.",
    date: "2 months ago",
    verified: true,
  },
  {
    id: 8,
    name: "Olivia Martinez",
    image: "https://randomuser.me/api/portraits/women/90.jpg",
    rating: 4,
    review:
      "Excellent product overall. My only minor complaint is that the case could be more durable.",
    date: "2 months ago",
    verified: true,
  },
];

const ReviewCard = ({ review }) => {
  return (
    <div className="border h-full border-green-100 rounded-lg p-6">
      <div className="flex items-start gap-4 mb-4">
        <img
          src={review.image}
          alt={review.name}
          className="w-12 h-12 rounded-full object-cover"
        />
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
            className={`${
              i < review.rating
                ? "fill-yellow-400 text-yellow-400"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>

      <p className="!text-sm mb-2">{review.review}</p>
      <p className="!text-sm ">{review.date}</p>
    </div>
  );
};

export default function CustomerReviews() {
  return (
    <motion.section
      className="max-w-[1920px] mx-auto px-4 py-12 mb-32"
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
        <motion.button
          className="flex items-center text-sm font-medium text-green-600 hover:text-green-700"
          whileHover={{ x: 5 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          View All <ChevronRight size={16} className="ml-1" />
        </motion.button>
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

      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <button className="btn-secondary">Load More</button>
      </motion.div>
    </motion.section>
  );
}
