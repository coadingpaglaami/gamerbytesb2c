'use client'

import React from 'react';
import { Star, Clock, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { ProductCard } from '../Reuseable/ProductCard';
import { motion } from 'framer-motion'


// Dummy product data
const products = [
    {
        id: 1,
        name: 'Egg Poached Delight',
        image: 'https://picsum.photos/300/200?text=Egg+Poached',
        rating: 4.5,
        totalRatings: 87,
        description: 'Perfectly poached eggs served with a buttery toast.',
        price: 5.99,
        discount: 10,
        originalPrice: 6.66
    },
    {
        id: 2,
        name: 'Strawberry Cake Slice',
        image: 'https://picsum.photos/300/200?text=Strawberry+Cake',
        rating: 4.7,
        totalRatings: 102,
        description: 'Moist sponge cake layered with fresh strawberries and cream.',
        price: 4.99,
        discount: 15,
        originalPrice: 5.88
    },
    {
        id: 3,
        name: 'Fresh Strawberries Box',
        image: 'https://picsum.photos/300/200?text=Strawberries',
        rating: 4.6,
        totalRatings: 140,
        description: 'Juicy and sweet organic strawberries picked fresh.',
        price: 3.49,
        discount: 12,
        originalPrice: 3.97
    },
    {
        id: 4,
        name: 'Seedless Grapes Pack',
        image: 'https://picsum.photos/300/200?text=Grapes',
        rating: 4.4,
        totalRatings: 75,
        description: 'Crisp, sweet, and ready-to-eat green seedless grapes.',
        price: 2.99,
        discount: 8,
        originalPrice: 3.25
    },
    {
        id: 5,
        name: 'Homemade Veg Soup Bowl',
        image: 'https://picsum.photos/300/200?text=Veg+Soup',
        rating: 4.3,
        totalRatings: 63,
        description: 'Warm and hearty vegetable soup made with fresh ingredients.',
        price: 6.99,
        discount: 20,
        originalPrice: 8.74
    },
    {
        id: 6,
        name: 'Fresh Vegetable Mix',
        image: 'https://picsum.photos/300/200?text=Vegetables',
        rating: 4.5,
        totalRatings: 88,
        description: 'A healthy mix of seasonal vegetables, washed and ready to cook.',
        price: 7.99,
        discount: 18,
        originalPrice: 9.74
    },
    {
        id: 7,
        name: 'Glazed Donuts 6-Pack',
        image: 'https://picsum.photos/300/200?text=Donuts',
        rating: 4.8,
        totalRatings: 132,
        description: 'Soft and fluffy donuts glazed with a sweet sugar coating.',
        price: 5.49,
        discount: 10,
        originalPrice: 6.10
    },
    {
        id: 8,
        name: 'Waffle Ice Cream Delight',
        image: 'https://picsum.photos/300/200?text=Waffle+Ice+Cream',
        rating: 4.9,
        totalRatings: 151,
        description: 'Crispy waffle topped with a scoop of creamy vanilla ice cream.',
        price: 6.49,
        discount: 14,
        originalPrice: 7.55
    }
];



const Countdown = () => {
  const [timeLeft, setTimeLeft] = React.useState({
    hours: 12,
    minutes: 34
  });

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const minutes = prev.minutes - 1;
        const hours = minutes < 0 ? prev.hours - 1 : prev.hours;

        return {
          hours: hours < 0 ? 23 : hours,
          minutes: minutes < 0 ? 59 : minutes
        };
      });
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2 text-sm bg-whitesmoke px-3 py-1 rounded-md">
      <div className="flex items-center gap-1"> {/* Increased gap here */}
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
          <Countdown />
        </div>
      </motion.div>

      {/* Products grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {products.map((product, index) => (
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
        <Link href={'/load-more'} className="btn-secondary">
          Load More
        </Link>
      </motion.div>
    </motion.div>
  );
}