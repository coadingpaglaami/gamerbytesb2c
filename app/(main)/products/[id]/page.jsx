'use client'

import Head from 'next/head';
import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion';

import {
    Facebook,
    Instagram,
    Youtube,
    Twitter,
    Linkedin,
    ArrowRight
} from 'lucide-react';
import { useUserNotification } from '@/context/UserNotificationContext';
import { BASE_API_URL } from '@/utils/static';
import { getTokens } from '@/utils/cookies';
import Loader from '@/components/Loader';
import Link from 'next/link';

const ProductDetailsSkeleton = () => {
  return (
    <div className="min-h-screen px-4">
      <main className='px-4'>
        <div className="flex flex-col md:flex-row gap-8 relative px-4">
          {/* Left side - Images */}
          <div className="sm:py-6">
            {/* Main image */}
            <div className="relative rounded-lg overflow-hidden border border-gray-800 mb-4 aspect-square md:h-96 bg-gray-800">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-700/20 to-transparent animate-shimmer"></div>
            </div>

            {/* Thumbnail images */}
            <div className="flex gap-3 overflow-x-auto py-2 px-1">
              {[...Array(4)].map((_, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg border-2 border-gray-800 bg-gray-800 animate-pulse"
                />
              ))}
            </div>
          </div>

          {/* Right side - Product Details */}
          <div className="w-full">
            <div className="py-6 rounded-lg space-y-4">
              {/* Name and Stock */}
              <div className="flex justify-between items-start mb-2">
                <div className="h-8 bg-gray-700/60 rounded w-3/4 animate-pulse"></div>
                <div className="h-8 w-20 bg-gray-700/60 rounded animate-pulse"></div>
              </div>

              {/* Product ID */}
              <div className="h-4 bg-gray-700/50 rounded w-40 animate-pulse"></div>

              {/* Share Icons */}
              <div className="flex gap-3 mb-4">
                <div className="h-4 bg-gray-700/50 rounded w-12 animate-pulse"></div>
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-5 h-5 bg-gray-700/50 rounded-full animate-pulse"></div>
                ))}
              </div>

              {/* Price */}
              <div className="flex items-center gap-2 mb-4">
                <div className="h-7 bg-gray-700/60 rounded w-24 animate-pulse"></div>
                <div className="h-6 bg-gray-700/50 rounded w-20 animate-pulse"></div>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <div className="h-4 bg-gray-700/50 rounded w-20 mb-2 animate-pulse"></div>
                <div className="flex items-center w-fit">
                  <div className="w-10 h-9 bg-gray-700/60 rounded-l animate-pulse"></div>
                  <div className="w-12 h-9 bg-gray-700/60 animate-pulse"></div>
                  <div className="w-10 h-9 bg-gray-700/60 rounded-r animate-pulse"></div>
                </div>
              </div>

              {/* Category */}
              <div className="flex justify-between mb-4">
                <div className="h-4 bg-gray-700/50 rounded w-20 animate-pulse"></div>
                <div className="h-4 bg-gray-700/50 rounded w-32 animate-pulse"></div>
              </div>

              {/* Colors */}
              <div className="mb-6">
                <div className="h-4 bg-gray-700/50 rounded w-32 mb-2 animate-pulse"></div>
                <div className="flex gap-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-8 h-8 bg-gray-700/50 rounded-full animate-pulse"></div>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col md:flex-row gap-4 w-full md:max-w-xl">
                <div className="h-12 bg-gray-700/60 rounded w-full md:flex-1 animate-pulse"></div>
                <div className="h-12 bg-gray-700/60 rounded w-full md:flex-1 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-8 rounded-lg">
          {/* Tab Headers */}
          <div className="border-b border-gray-800">
            <div className="flex gap-4">
              <div className="h-10 bg-gray-700/60 rounded-t w-40 animate-pulse"></div>
              <div className="h-10 bg-gray-700/60 rounded-t w-40 animate-pulse"></div>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6 space-y-3">
            <div className="h-6 bg-gray-700/60 rounded w-48 animate-pulse"></div>
            <div className="h-4 bg-gray-700/50 rounded w-full animate-pulse"></div>
            <div className="h-4 bg-gray-700/50 rounded w-5/6 animate-pulse"></div>
            <div className="h-4 bg-gray-700/50 rounded w-4/6 animate-pulse"></div>
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
};


export default function page({ params }) {
    const { id } = params;
    const [activeTab, setActiveTab] = useState('description');
    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState('Red');
    const [selectedImage, setSelectedImage] = useState('/products-image/2.jpg');
    const [newReviewRating, setNewReviewRating] = useState(0);
    const [newReviewText, setNewReviewText] = useState('');
    const [newReviewName, setNewReviewName] = useState('');
    const [loading, setLoading] = useState(true)
    const [addingToCart, setAddingToCart] = useState(false)

    const [reviews, setReviews] = useState([]);
    const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
    const [userReview, setUserReview] = useState(null);

    const [product, setProduct] = useState({
        id: "",
        title: "",
        available_stock: 0,
        product_code: "",
        category_detail: "",
        colors: [],
        price: 0,
        discount: 0,
        discounted_price: 0,
        description: "",
        images: [],
        status: "",
        limited_deal_price: "",
        limited_deal_start: "",
        limited_deal_end: ""
    })

    const { showMessage } = useUserNotification()

    const [thumbnailImages, setThumbnailImages] = useState([])


    useEffect(() => {
        async function getProductDetails() {
            setLoading(true)
            try {
                const res = await fetch(BASE_API_URL + `api/user/products/${id}/`)
                if (!res.ok) {
                    showMessage("error", "Can't get product")
                }
                const data = await res.json()

                if (data) {
                    setProduct({
                        id: data.id,
                        name: data.title,
                        product_code: data.product_code,
                        category_detail: data.category_detail?.name || "",
                        colors: data.colors,
                        available_stock: data.available_stock,
                        price: data.price,
                        discount: data.discount,
                        discounted_price: data.discounted_price,
                        description: data.description,
                        images: data.images,
                        status: data.status,
                        limited_deal_price: data.limited_deal_price,
                        limited_deal_start: data.limited_deal_start,
                        limited_deal_end: data.limited_deal_end
                    })
                    setThumbnailImages(data.images)
                }
            } catch (error) {
                showMessage("error", error.message || "Can't find the product")
            } finally {
                setLoading(false)
            }
        }

        async function fetchReviews() {
            try {
                const res = await fetch(BASE_API_URL + `api/product/${id}/reviews/`);
                if (res.ok) {
                    const data = await res.json();
                    setReviews(data);
                }
            } catch (error) {
                console.error('Error fetching reviews:', error);
            }
        }
        fetchReviews();
        getProductDetails()

    }, [id])

    useEffect(() => {
        const tokens = getTokens();
        setIsUserLoggedIn(!!tokens?.access_token);
    }, []);


    useEffect(() => {
        setSelectedImage(product.images[0])
    }, [product]);


    const handleSubmitReview = async () => {
        if (!isUserLoggedIn) {
            showMessage("error", "Please login to submit a review");
            return;
        }

        if (newReviewRating === 0) {
            showMessage("error", "Please select a rating");
            return;
        }

        if (!newReviewText.trim()) {
            showMessage("error", "Please write a review");
            return;
        }

        try {
            const tokens = getTokens();
            const res = await fetch(BASE_API_URL + `api/product/${id}/reviews/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${tokens.access_token}`
                },
                body: JSON.stringify({
                    rating: newReviewRating,
                    comment: newReviewText
                })
            });

            if (res.ok) {
                const newReview = await res.json();
                setReviews([...reviews, newReview]);
                setNewReviewRating(0);
                setNewReviewText('');
                showMessage("success", "Review submitted successfully!");
            } else {
                showMessage("error", "Failed to submit review");
            }
        } catch (error) {
            showMessage("error", error.message || "Failed to submit review");
        }
    };

    const handleUpdateReview = async (reviewId) => {
        try {
            const tokens = getTokens();
            const res = await fetch(BASE_API_URL + `api/reviews/${reviewId}/update/`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${tokens.access_token}`
                },
                body: JSON.stringify({
                    rating: newReviewRating,
                    comment: newReviewText
                })
            });

            if (res.ok) {
                const updatedReview = await res.json();
                setReviews(reviews.map(review =>
                    review.id === reviewId ? updatedReview : review
                ));
                setUserReview(null);
                setNewReviewRating(0);
                setNewReviewText('');
                showMessage("success", "Review updated successfully!");
            }
        } catch (error) {
            showMessage("error", error.message || "Failed to update review");
        }
    };

    const handleDeleteReview = async (reviewId) => {
        try {
            const tokens = getTokens();
            const res = await fetch(BASE_API_URL + `api/reviews/${reviewId}/delete/`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${tokens.access_token}`
                }
            });

            if (res.ok) {
                setReviews(reviews.filter(review => review.id !== reviewId));
                showMessage("success", "Review deleted successfully!");
            }
        } catch (error) {
            showMessage("error", error.message || "Failed to delete review");
        }
    };

    const startEditReview = (review) => {
        setUserReview(review);
        setNewReviewRating(review.rating);
        setNewReviewText(review.comment);
    };

    const handleQuantityChange = (action) => {
        if (action === 'increment') {
            setQuantity(quantity + 1);
        } else if (action === 'decrement' && quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    async function addToCart() {
        setAddingToCart(true);
        try {
            // Get access token (you'll need to implement getTokens() function)
            const tokens = getTokens(); // This should be implemented in your auth context
            const accessToken = tokens?.access_token;

            if (!accessToken) {
                // Redirect to login if not authenticated
                window.location.href = "/login";
                return;
            }

            const response = await fetch(BASE_API_URL + 'api/cart/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessToken}`
                },
                body: JSON.stringify({
                    product_id: product.id.toString(),
                    quantity: 1
                })
            });

            if (response.ok) {
                // Show success feedback (you could add a toast notification here)
                console.log('Product added to cart successfully');
                showMessage("success", 'Product added to cart successfully')

            } else {
                const error = await response.json()
                console.log(error.detail)
                throw new Error(error.detail || 'Failed to add product to cart');
            }
        } catch (error) {
            showMessage("error", error.message || 'Failed to add product to cart. Please try again.')
        } finally {
            setAddingToCart(false);
        }
    }



    // async function addToCart() {
    //     setAddingToCart(true);
    //     try {
    //         // Get access token (you'll need to implement getTokens() function)
    //         const tokens = getTokens(); // This should be implemented in your auth context
    //         const accessToken = tokens?.access_token;

    //         if (!accessToken) {
    //             // Redirect to login if not authenticated
    //             window.location.href = "/login";
    //             return;
    //         }

    //         const response = await fetch(BASE_API_URL + 'api/cart/', {
    //             method: 'POST',
    //             headers: {
    //                 'Content-Type': 'application/json',
    //                 'Authorization': `Bearer ${accessToken}`
    //             },
    //             body: JSON.stringify({
    //                 product_id: product.id.toString(),
    //                 quantity: quantity
    //             })
    //         });

    //         if (response.ok) {
    //             // Show success feedback (you could add a toast notification here)
    //             console.log('Product added to cart successfully');
    //             showMessage("success", 'Product added to cart successfully')

    //         } else {
    //             const error = await response.json()
    //             console.log(error.detail)
    //             throw new Error(error.detail || 'Failed to add product to cart');
    //         }
    //     } catch (error) {
    //         showMessage("error", error.message || 'Failed to add product to cart. Please try again.')
    //     }finally{
    //         setAddingToCart(false)
    //     }
    // }

    async function buyNow() {
        try {
            // First add to cart
            const tokens = getTokens();
            const accessToken = tokens?.access_token;

            if (!accessToken) {
                window.location.href = "/login";
                return;
            }

            const response = await fetch(BASE_API_URL + 'api/cart/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessToken}`
                },
                body: JSON.stringify({
                    product_id: product.id.toString(),
                    quantity: 1
                })
            });

            if (response.ok) {
                // Then redirect to cart page
                window.location.href = "/cart";
            } else {
                throw new Error('Failed to add product to cart');
            }
        } catch (error) {
            console.error('Error in buy now:', error);
            alert('Failed to process your request. Please try again.');
        }
    }


    if (loading) {
        return (
        <ProductDetailsSkeleton />
        )
    }
    return (
        <div className="min-h-screen">
            <Head>
                <title>{product.title} | Your Store</title>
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
                                    className={`px-2 py-1 text-sm rounded ${product.available_stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", stiffness: 500, delay: 0.6 }}
                                >
                                    {product.available_stock > 0 ? 'In Stock' : 'Out of Stock'}
                                </motion.span>
                            </motion.div>

                            {/* Product ID */}
                            <motion.p
                                className="text-sm mb-4"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5, delay: 0.6 }}
                            >
                                Product ID: {product.product_code}
                            </motion.p>

                            {/* Share Icons */}
                            <motion.div
    className="flex gap-3 mb-4"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.7 }}
>
    <span className="">Share:</span>
    {[
        {
            Icon: Facebook,
            name: 'Facebook',
            url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`
        },
        {
            Icon: Twitter,
            name: 'Twitter', 
            url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(document.title)}`
        },
        {
            Icon: Linkedin,
            name: 'LinkedIn',
            url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`
        },
        {
            Icon: Instagram,
            name: 'Instagram',
            url: '#', // Instagram doesn't have direct share, you can copy link instead
            action: 'copy'
        },
        {
            Icon: Youtube,
            name: 'YouTube', 
            url: '#', // YouTube doesn't have direct share, you can copy link instead
            action: 'copy'
        }
    ].map((social, index) => (
        <motion.button
            key={index}
            onClick={() => {
                if (social.action === 'copy') {
                    // Copy to clipboard
                    navigator.clipboard.writeText(window.location.href)
                        .then(() => {
                            // Show success message (you can use your notification system)
                            showMessage('success', `Link copied to clipboard!`);
                        })
                        .catch(() => {
                            // Fallback for older browsers
                            const textArea = document.createElement('textarea');
                            textArea.value = window.location.href;
                            document.body.appendChild(textArea);
                            textArea.select();
                            document.execCommand('copy');
                            document.body.removeChild(textArea);
                            alert(`Link copied to clipboard!`);
                        });
                } else {
                    // Open share window
                    window.open(social.url, '_blank', 'width=600,height=400');
                }
            }}
            className="hover:text-white transition-colors"
            whileHover={{ scale: 1.2, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
            title={`Share on ${social.name}`}
        >
            <social.Icon size={20} />
        </motion.button>
    ))}
</motion.div>

                            {/* Price */}
                            <motion.div className="mb-4">
                                {product.discount > 0 ? (
                                    <div className="flex items-center gap-2">
                                        <span className="text-xl font-bold">${product.discounted_price}</span>
                                        <span className="text-sm text-gray-500 line-through">${product.price}</span>
                                        <span className="text-sm text-red-500">({product.discount}% off)</span>
                                    </div>
                                ) : (
                                    <span className="text-xl font-bold">${product.price}</span>
                                )}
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
                                { label: 'Category', value: product.category_detail }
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
                                className="flex text-center flex-col md:flex-row gap-4 w-full md:max-w-xl"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 1.5 }}
                            >
                                <Link 
                                href={`/cart?product_id=${product.id}&buy_now=true`}
                                    className="btn !w-full md:w-auto"
                                    whileHover={{
                                        scale: 1.05,
                                        boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                    transition={{ type: "spring", stiffness: 400 }}
                                >
                                    Buy Now
                                </Link>
                                <motion.button
                                    className="btn-secondary !w-full md:w-auto"
                                    whileHover={{
                                        scale: 1.05,
                                        boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
                                    }}
                                    onClick={addToCart}
                                    whileTap={{ scale: 0.95 }}
                                    transition={{ type: "spring", stiffness: 400 }}
                                >
                                    {addingToCart ? "Adding..." : "Add Cart"}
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
                                { key: 'reviews', label: `Customer Reviews (${reviews.length})` }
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
                            {activeTab === 'description' && (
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
                                </motion.div>
                            )
                            }

                            {activeTab === 'reviews' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
                                    {reviews.length > 0 ? (
                                        reviews.map((review, index) => (
                                            <motion.div key={review.id} className="mb-6 pb-6 border-b border-gray-200 last:border-0 last:mb-0 last:pb-0">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div className="flex items-center">
                                                        <div className="flex text-yellow-400">
                                                            {[...Array(5)].map((_, i) => (
                                                                <motion.svg
                                                                    key={i}
                                                                    className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                                                    fill="currentColor"
                                                                    viewBox="0 0 20 20"
                                                                >
                                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                                </motion.svg>
                                                            ))}
                                                        </div>
                                                        <span className="ml-2 font-medium">{review.name || 'User'}</span>
                                                    </div>
                                                    {isUserLoggedIn && review.is_owner && (
                                                        <div className="flex gap-2">
                                                            <button onClick={() => startEditReview(review)} className="text-blue-500 hover:text-blue-700">
                                                                Edit
                                                            </button>
                                                            <button onClick={() => handleDeleteReview(review.id)} className="text-red-500 hover:text-red-700">
                                                                Delete
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                                <p className="text-gray-300">{review.comment}</p>
                                            </motion.div>
                                        ))
                                    ) : (
                                        <motion.p className="text-gray-500" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                                            No reviews yet. Be the first to review this product!
                                        </motion.p>
                                    )}
                                </motion.div>
                            )}

                            {isUserLoggedIn && (
                                <div className="mt-8 p-6 bg-gray-900 rounded-lg">
                                    <h3 className="text-lg font-semibold mb-4">
                                        {userReview ? 'Edit Your Review' : 'Write a Review'}
                                    </h3>
                                    <div className="mb-4">
                                        <label className="block mb-2">Rating:</label>
                                        <div className="flex gap-1">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <button
                                                    key={star}
                                                    onClick={() => setNewReviewRating(star)}
                                                    className={`text-2xl ${star <= newReviewRating ? 'text-yellow-400' : 'text-gray-400'} hover:text-yellow-300`}
                                                >
                                                    ★
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="mb-4">
                                        <textarea
                                            value={newReviewText}
                                            onChange={(e) => setNewReviewText(e.target.value)}
                                            placeholder="Share your experience with this product..."
                                            className="w-full p-3 border border-gray-600 rounded bg-gray-700 text-white"
                                            rows="4"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={userReview ? () => handleUpdateReview(userReview.id) : handleSubmitReview}
                                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                                        >
                                            {userReview ? 'Update Review' : 'Submit Review'}
                                        </button>
                                        {userReview && (
                                            <button
                                                onClick={() => {
                                                    setUserReview(null);
                                                    setNewReviewRating(0);
                                                    setNewReviewText('');
                                                }}
                                                className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
                                            >
                                                Cancel
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </motion.div>
            </main>
        </div>
    )
}
