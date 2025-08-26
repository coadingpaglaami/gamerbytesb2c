'use client'

import Head from 'next/head';
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion';

import {
    Facebook,
    Instagram,
    Youtube,
    Twitter,
    Linkedin,
    ArrowRight
} from 'lucide-react';

export default function page({ params }) {
    const { id } = params;
    const [activeTab, setActiveTab] = useState('description');
    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState('Red');
    const [selectedImage, setSelectedImage] = useState('/products-image/2.jpg');
    const [newReviewRating, setNewReviewRating] = useState(0);
    const [newReviewText, setNewReviewText] = useState('');
    const [newReviewName, setNewReviewName] = useState('');

    const product = {
        id: 'PRD-2023-0456',
        name: 'Strawberry Cake Slice',
        inStock: true,
        brand: 'SweetBite',
        category: 'Food > Cake > Strawberry',
        price: 4.99,
        colors: [], // Not applicable
        location: 'Warehouse A, New York',
        description: 'A delicious slice of our fresh strawberry cake, made with real strawberries and creamy frosting. Perfect for dessert lovers.',
        reviews: [
            { id: 1, user: 'John D.', rating: 5, comment: 'Delicious and fresh!' },
            { id: 2, user: 'Sarah M.', rating: 4, comment: 'Great taste, but a bit too sweet for me.' }
        ]
    };




    const thumbnailImages = [
        '/products-image/2.jpg',
        '/products-image/3.jpg',
        '/products-image/4.jpg',
        '/products-image/5.jpg',
    ];

    const handleSubmitReview = () => {
        // Add your review submission logic here
        console.log('Submitting review:', {
            rating: newReviewRating,
            comment: newReviewText,
            user: newReviewName
        });

        // Reset form
        setNewReviewRating(0);
        setNewReviewText('');
        setNewReviewName('');
    };

    const handleQuantityChange = (action) => {
        if (action === 'increment') {
            setQuantity(quantity + 1);
        } else if (action === 'decrement' && quantity > 1) {
            setQuantity(quantity - 1);
        }
    };
    return (
        <div className="min-h-screen">
            <Head>
                <title>{product.name} | Your Store</title>
                <meta name="description" content={product.description} />
            </Head>

            <main className='px-4'>
                <motion.div
                    className="flex flex-col md:flex-row gap-8 relative px-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Background gradient circles - positioned at bottom */}
                    <div className="absolute inset-0 overflow-hidden -z-10 flex items-end">
                        <motion.div
                            className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-20 w-40 h-40 rounded-full opacity-70 blur-xl"
                            style={{ backgroundColor: '#657e5f' }}
                            animate={{
                                scale: [1, 1.1, 1],
                                opacity: [0.7, 0.9, 0.7]
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                        <motion.div
                            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full opacity-70 blur-xl"
                            style={{ backgroundColor: '#74488d' }}
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.7, 0.8, 0.7]
                            }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 1
                            }}
                        />
                    </div>

                    {/* Glass morphism overlay */}
                    <motion.div
                        className="absolute inset-0 bg-white/10 backdrop-blur-2xl -z-5"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                    />

                    <motion.div
                        className="sm:py-6"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        {/* Main image */}
                        <motion.div
                            className="relative rounded-lg overflow-hidden border border-gray-500 mb-4 aspect-square md:h-96"
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <motion.img
                                key={selectedImage}
                                src={selectedImage}
                                alt={product.name}
                                className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3 }}
                            />
                        </motion.div>

                        {/* Thumbnail images */}
                        <motion.div
                            className="flex gap-3 overflow-x-auto py-2 px-1"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                        >
                            {thumbnailImages.map((img, index) => (
                                <motion.div
                                    key={index}
                                    className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 cursor-pointer rounded-lg overflow-hidden border-2 transition-all duration-200 ${selectedImage === img
                                        ? 'border-blue-500'
                                        : 'border-gray-200 hover:border-gray-400'
                                        }`}
                                    onClick={() => setSelectedImage(img)}
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.3,
                                        delay: 0.5 + index * 0.1,
                                        type: "spring",
                                        stiffness: 400
                                    }}
                                >
                                    <img
                                        src={img}
                                        alt={`Thumbnail ${index + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right side - Product Details */}
                    <motion.div
                        className="w-full"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <div className="py-6 rounded-lg">
                            {/* Name and Stock Status */}
                            <motion.div
                                className="flex justify-between items-start mb-2"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                            >
                                <motion.h3
                                    className="text-2xl font-bold"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 0.5 }}
                                >
                                    {product.name}
                                </motion.h3>
                                <motion.span
                                    className={`px-2 py-1 text-sm rounded ${product.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", stiffness: 500, delay: 0.6 }}
                                >
                                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                                </motion.span>
                            </motion.div>

                            {/* Product ID */}
                            <motion.p
                                className="text-sm mb-4"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5, delay: 0.6 }}
                            >
                                Product ID: {product.id}
                            </motion.p>

                            {/* Share Icons */}
                            <motion.div
                                className="flex gap-3 mb-4"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.7 }}
                            >
                                <span className="">Share:</span>
                                {[Facebook, Instagram, Youtube, Twitter, Linkedin].map((Icon, index) => (
                                    <motion.a
                                        key={index}
                                        href="#"
                                        className="hover:text-white transition-colors"
                                        whileHover={{ scale: 1.2, rotate: 5 }}
                                        whileTap={{ scale: 0.9 }}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                                    >
                                        <Icon size={20} />
                                    </motion.a>
                                ))}
                            </motion.div>

                            {/* Price */}
                            <motion.div
                                className="mb-4"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ type: "spring", stiffness: 300, delay: 0.8 }}
                            >
                                <span className="text-xl font-bold">${product.price.toFixed(2)}</span>
                            </motion.div>

                            {/* Quantity Selector */}
                            <motion.div
                                className="mb-6"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.9 }}
                            >
                                <label className="block mb-2">Quantity:</label>
                                <div className="flex items-center rounded">
                                    <motion.button
                                        onClick={() => handleQuantityChange('decrement')}
                                        className="border border-gray-400 rounded-tl-md rounded-bl-md px-3 py-1 transition text-white"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        -
                                    </motion.button>
                                    <motion.span
                                        className="px-4 py-1 border-t border-b border-gray-400 text-white"
                                        key={quantity}
                                        initial={{ scale: 0.8 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", stiffness: 500 }}
                                    >
                                        {quantity}
                                    </motion.span>
                                    <motion.button
                                        onClick={() => handleQuantityChange('increment')}
                                        className="border border-gray-400 rounded-tr-md rounded-br-md px-3 py-1 transition text-white"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        +
                                    </motion.button>
                                </div>
                            </motion.div>

                            {/* Product Details */}
                            {[
                                { label: 'Location', value: product.location },
                                { label: 'Brand', value: product.brand },
                                { label: 'Category', value: product.category }
                            ].map((item, index) => (
                                <motion.div
                                    key={item.label}
                                    className="flex justify-between mb-4"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                                >
                                    <span className="">{item.label}:</span>
                                    <span className="">{item.value}</span>
                                </motion.div>
                            ))}

                            {/* Available Colors */}
                            <motion.div
                                className="mb-6"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 1.3 }}
                            >
                                <label className="block mb-2">Available Colors:</label>
                                <div className="flex gap-2">
                                    {product.colors.map((color, index) => (
                                        <motion.button
                                            key={color}
                                            className={`w-8 h-8 rounded-full border-2 ${selectedColor === color ? 'border-blue-500' : 'border-gray-200'}`}
                                            style={{ backgroundColor: color.toLowerCase() }}
                                            onClick={() => setSelectedColor(color)}
                                            title={color}
                                            whileHover={{ scale: 1.2, y: -2 }}
                                            whileTap={{ scale: 0.9 }}
                                            initial={{ opacity: 0, scale: 0 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{
                                                type: "spring",
                                                stiffness: 500,
                                                delay: 1.4 + index * 0.1
                                            }}
                                        />
                                    ))}
                                </div>
                            </motion.div>

                            {/* Action Buttons */}
                            <motion.div
                                className="flex flex-col md:flex-row gap-4 w-full md:max-w-xl"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 1.5 }}
                            >
                                <motion.button
                                    className="btn !w-full md:w-auto"
                                    whileHover={{
                                        scale: 1.05,
                                        boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                    transition={{ type: "spring", stiffness: 400 }}
                                >
                                    Buy Now
                                </motion.button>
                                <motion.button
                                    className="btn-secondary !w-full md:w-auto"
                                    whileHover={{
                                        scale: 1.05,
                                        boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                    transition={{ type: "spring", stiffness: 400 }}
                                >
                                    Add Cart
                                </motion.button>
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Tabs Section */}
                <motion.div
                    className="mt-8 rounded-lg shadow-md"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.6 }}
                >
                    <div className="border-b border-gray-200">
                        <nav className="flex">
                            {[
                                { key: 'description', label: 'Product Description' },
                                { key: 'reviews', label: `Customer Reviews (${product.reviews.length})` }
                            ].map((tab, index) => (
                                <motion.button
                                    key={tab.key}
                                    onClick={() => setActiveTab(tab.key)}
                                    className={`py-4 px-6 font-medium ${activeTab === tab.key ? 'text-white' : 'text-gray-500'}`}
                                    whileHover={{ y: -2 }}
                                    whileTap={{ y: 0 }}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: 1.7 + index * 0.1 }}
                                >
                                    {tab.label}
                                </motion.button>
                            ))}
                        </nav>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            className="p-6"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.4 }}
                        >
                            {activeTab === 'description' ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <motion.h2
                                        className="text-xl font-semibold mb-4"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: 0.1 }}
                                    >
                                        Product Details
                                    </motion.h2>
                                    <motion.p
                                        className=""
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: 0.2 }}
                                    >
                                        {product.description}
                                    </motion.p>
                                    <motion.ul
                                        className="mt-4 list-disc pl-5"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.5, delay: 0.3 }}
                                    >
                                        {[
                                            'Made with fresh strawberries',
                                            'Moist sponge with rich cream frosting',
                                            'Individually packaged for freshness',
                                            'No artificial flavors or preservatives',
                                            'Perfect for birthdays, tea time, or dessert cravings'
                                        ].map((item, index) => (
                                            <motion.li
                                                key={index}
                                                className="mb-2"
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                                            >
                                                {item}
                                            </motion.li>
                                        ))}
                                    </motion.ul>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    {product.reviews.length > 0 ? (
                                        product.reviews.map((review, index) => (
                                            <motion.div
                                                key={review.id}
                                                className="mb-6 pb-6 border-b border-gray-200 last:border-0 last:mb-0 last:pb-0"
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                            >
                                                <div className="flex items-center mb-2">
                                                    <div className="flex text-yellow-400">
                                                        {[...Array(5)].map((_, i) => (
                                                            <motion.svg
                                                                key={i}
                                                                className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                                                fill="currentColor"
                                                                viewBox="0 0 20 20"
                                                                initial={{ opacity: 0, scale: 0 }}
                                                                animate={{ opacity: 1, scale: 1 }}
                                                                transition={{
                                                                    duration: 0.3,
                                                                    delay: 0.1 + index * 0.1 + i * 0.05,
                                                                    type: "spring",
                                                                    stiffness: 500
                                                                }}
                                                            >
                                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                            </motion.svg>
                                                        ))}
                                                    </div>
                                                    <motion.span
                                                        className="ml-2"
                                                        initial={{ opacity: 0, x: -10 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                                                    >
                                                        {review.user}
                                                    </motion.span>
                                                </div>
                                                <motion.p
                                                    className=""
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                                                >
                                                    {review.comment}
                                                </motion.p>
                                            </motion.div>
                                        ))
                                    ) : (
                                        <motion.p
                                            className=""
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            No reviews yet. Be the first to review this product!
                                        </motion.p>
                                    )}
                                </motion.div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </motion.div>
            </main>
        </div>
    )
}
