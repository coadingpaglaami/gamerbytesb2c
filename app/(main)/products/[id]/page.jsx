'use client'

import Head from 'next/head';
import React, { useState } from 'react'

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
    const [selectedImage, setSelectedImage] = useState('https://picsum.photos/300/200?text=Main+Image');

    const product = {
        id: 'PRD-2023-0456',
        name: 'Premium Wireless Headphones',
        inStock: true,
        brand: 'AudioMaster',
        category: 'Electronics > Audio > Headphones',
        price: 199.99,
        colors: ['Red', 'Black', 'Blue', 'White'],
        location: 'Warehouse A, New York',
        description: 'Experience crystal-clear sound with our Premium Wireless Headphones. Featuring active noise cancellation, 30-hour battery life, and ultra-comfortable ear cushions for extended listening sessions.',
        reviews: [
            { id: 1, user: 'John D.', rating: 5, comment: 'Amazing sound quality!' },
            { id: 2, user: 'Sarah M.', rating: 4, comment: 'Very comfortable but a bit pricey.' }
        ]
    };

    const thumbnailImages = [
        'https://picsum.photos/300/201',
        'https://picsum.photos/300/202',
        'https://picsum.photos/300/203',
        'https://picsum.photos/300/200',
    ];

    const handleQuantityChange = (action) => {
        if (action === 'increment') {
            setQuantity(quantity + 1);
        } else if (action === 'decrement' && quantity > 1) {
            setQuantity(quantity - 1);
        }
    };
    return (
        <div className="min-h-screen bg-gray-50 mt-32">
            <Head>
                <title>{product.name} | Your Store</title>
                <meta name="description" content={product.description} />
            </Head>

            <main className='px-4'>
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Left side - Product Images */}
                    <div className="md:w-1/2">
                        <div className="bg-white p-4 rounded-lg shadow-md mb-4">
                            <img
                                src={selectedImage}
                                alt={product.name}
                                className="w-full h-auto rounded-lg object-cover"
                            />
                        </div>
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {thumbnailImages.map((img, index) => (
                                <div
                                    key={index}
                                    className="flex-shrink-0 w-20 h-20 cursor-pointer border-2 border-transparent hover:border-blue-500 rounded"
                                    onClick={() => setSelectedImage(img)}
                                >
                                    <img
                                        src={img}
                                        alt={`Thumbnail ${index + 1}`}
                                        className="w-full h-full object-cover rounded"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right side - Product Details */}
                    <div className="md:w-1/2">
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            {/* Name and Stock Status */}
                            <div className="flex justify-between items-start mb-2">
                                <h1 className="text-2xl font-bold text-gray-800">{product.name}</h1>
                                <span className={`px-2 py-1 text-sm rounded ${product.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                                </span>
                            </div>

                            {/* Product ID */}
                            <p className="text-gray-500 text-sm mb-4">Product ID: {product.id}</p>

                            {/* Share Icons */}
                            <div className="flex gap-3 mb-4">
                                <span className="text-gray-500">Share:</span>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                    <Facebook size={20} />
                                </a>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                    <Instagram size={20} />
                                </a>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                    <Youtube size={20} />
                                </a>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                    <Twitter size={20} />
                                </a>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                    <Linkedin size={20} />
                                </a>
                            </div>

                            {/* Price */}
                            <div className="mb-4">
                                <span className="text-3xl font-bold text-gray-800">${product.price.toFixed(2)}</span>
                            </div>

                            {/* Quantity Selector */}
                            <div className="mb-6">
                                <label className="block text-gray-700 mb-2">Quantity:</label>
                                <div className="flex items-center">
                                    <button
                                        onClick={() => handleQuantityChange('decrement')}
                                        className="bg-gray-200 px-3 py-1 rounded-l hover:bg-gray-300"
                                    >
                                        -
                                    </button>
                                    <span className="bg-gray-100 px-4 py-1 border-t border-b border-gray-200">
                                        {quantity}
                                    </span>
                                    <button
                                        onClick={() => handleQuantityChange('increment')}
                                        className="bg-gray-200 px-3 py-1 rounded-r hover:bg-gray-300"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            {/* Location */}
                            <div className="flex justify-between mb-4">
                                <span className="text-gray-600">Location:</span>
                                <span className="text-gray-800">{product.location}</span>
                            </div>

                            {/* Brand */}
                            <div className="flex justify-between mb-4">
                                <span className="text-gray-600">Brand:</span>
                                <span className="text-gray-800">{product.brand}</span>
                            </div>

                            {/* Category */}
                            <div className="flex justify-between mb-4">
                                <span className="text-gray-600">Category:</span>
                                <span className="text-gray-800">{product.category}</span>
                            </div>

                            {/* Available Colors */}
                            <div className="mb-6">
                                <label className="block text-gray-700 mb-2">Available Colors:</label>
                                <div className="flex gap-2">
                                    {product.colors.map(color => (
                                        <button
                                            key={color}
                                            className={`w-8 h-8 rounded-full border-2 ${selectedColor === color ? 'border-blue-500' : 'border-gray-200'}`}
                                            style={{ backgroundColor: color.toLowerCase() }}
                                            onClick={() => setSelectedColor(color)}
                                            title={color}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-4">
                                <button className="btn">
                                    Buy Now
                                </button>
                                <button className="btn-secondary">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs Section */}
                <div className="mt-8 bg-white rounded-lg shadow-md">
                    <div className="border-b border-gray-200">
                        <nav className="flex">
                            <button
                                onClick={() => setActiveTab('description')}
                                className={`py-4 px-6 font-medium ${activeTab === 'description' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                Product Description
                            </button>
                            <button
                                onClick={() => setActiveTab('reviews')}
                                className={`py-4 px-6 font-medium ${activeTab === 'reviews' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                Customer Reviews ({product.reviews.length})
                            </button>
                        </nav>
                    </div>

                    <div className="p-6">
                        {activeTab === 'description' ? (
                            <div>
                                <h2 className="text-xl font-semibold mb-4">Product Details</h2>
                                <p className="text-gray-700">{product.description}</p>
                                <ul className="mt-4 list-disc pl-5 text-gray-700">
                                    <li className="mb-2">Active Noise Cancellation technology</li>
                                    <li className="mb-2">30-hour battery life with quick charge</li>
                                    <li className="mb-2">Bluetooth 5.0 with 30ft range</li>
                                    <li className="mb-2">Built-in microphone for calls</li>
                                    <li>Soft memory foam ear cushions</li>
                                </ul>
                            </div>
                        ) : (
                            <div>
                                <h2 className="text-xl font-semibold mb-4">Customer Reviews</h2>
                                {product.reviews.length > 0 ? (
                                    product.reviews.map(review => (
                                        <div key={review.id} className="mb-6 pb-6 border-b border-gray-200 last:border-0 last:mb-0 last:pb-0">
                                            <div className="flex items-center mb-2">
                                                <div className="flex text-yellow-400">
                                                    {[...Array(5)].map((_, i) => (
                                                        <svg
                                                            key={i}
                                                            className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                                            fill="currentColor"
                                                            viewBox="0 0 20 20"
                                                        >
                                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                        </svg>
                                                    ))}
                                                </div>
                                                <span className="ml-2 text-gray-600">{review.user}</span>
                                            </div>
                                            <p className="text-gray-700">{review.comment}</p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-500">No reviews yet. Be the first to review this product!</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    )
}
