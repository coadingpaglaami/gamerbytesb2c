'use client'

import React, { useState } from 'react';
import { FiHome, FiTruck, FiCheck, FiHelpCircle, FiPhone, FiMapPin, FiSearch } from 'react-icons/fi';

const OrderTrackingPage = () => {
    // Add this state at the top of your component
    const [trackingId, setTrackingId] = useState('');
    const [searchError, setSearchError] = useState('');
    // Order data
    const order = {
        id: '#202507240001',
        status: 'Shipped',
        expectedDelivery: '31 July, 2025',
        items: [
            {
                name: 'Cheese Balls',
                price: 480.00,
                quantity: 1,
                seller: 'Gamer Byte Inc'
            },
            {
                name: 'Potato Chips',
                price: 480.00,
                quantity: 1,
                seller: 'Gamer Byte Inc'
            },
            {
                name: 'Cuology lotion for men',
                price: 480.00,
                quantity: 1,
                seller: 'Gamer Byte Inc'
            }
        ],
        deliveryDetails: {
            location: 'Your location',
            note: 'Call when you arrived.',
            landmark: 'Near central mosque. Beside university.',
            gps: 'GPS pinning'
        },
        summary: {
            subtotal: 1440.00,
            deliveryFee: 80.00,
            tax: 50.00,
            discount: 100.00,
            total: 1470.00
        }
    };

    // Status steps
    const statusSteps = [
        { id: 1, name: 'Order Placed', completed: true },
        { id: 2, name: 'Processing', completed: true },
        { id: 3, name: 'Shipped', completed: true, current: order.status === 'Shipped' },
        { id: 4, name: 'Out for delivery', completed: false },
        { id: 5, name: 'Delivered', completed: false }
    ];

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-4 md:p-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold mb-4">Order Tracking</h1>

                    {/* Tracking ID Search */}
                    <div className="flex flex-col sm:flex-row gap-3 mb-4">
                        <div className="relative flex-1 max-w-md">
                            <input
                                type="text"
                                placeholder="Enter your tracking ID"
                                className="w-full !text-white pl-4 pr-10 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary"
                                value={trackingId}
                                onChange={(e) => setTrackingId(e.target.value)}
                            />
                            <button
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-primary hover:text-primary-dark"
                                onClick={() => {
                                    if (trackingId.trim() === '') {
                                        setSearchError('Please enter a tracking ID');
                                    } else {
                                        setSearchError('');
                                        // Here you would typically fetch order details based on trackingId
                                        console.log('Searching for:', trackingId);
                                    }
                                }}
                            >
                                <FiSearch size={20} />
                            </button>
                        </div>
                        <button className="px-4 py-2 bg-primary rounded-lg hover:bg-primary-dark transition">
                            Track Order
                        </button>
                    </div>
                    {searchError && <p className="text-red-500 text-sm">{searchError}</p>}

                    {/* Breadcrumb */}
                    <nav className="flex mt-2" aria-label="Breadcrumb">
                        <ol className="flex items-center space-x-2 text-sm">
                            <li>
                                <a href="#" className="flex items-center text-gray-400 hover:text-primary">
                                    <FiHome className="mr-1" />
                                    Home
                                </a>
                            </li>
                            <li>
                                <span className="text-gray-500 mx-2">/</span>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-primary">
                                    Order
                                </a>
                            </li>
                            <li>
                                <span className="text-gray-500 mx-2">/</span>
                            </li>
                            <li className="text-primary">
                                {order.id}
                            </li>
                        </ol>
                    </nav>
                </div>
                <a href="#" className="flex items-center text-primary hover:text-primary-dark mt-4 md:mt-0">
                    <FiHelpCircle className="mr-2" />
                    Help and Support
                </a>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left Section */}
                <div className="w-full lg:w-2/3 space-y-6">
                    {/* Order Status Card */}
                    <div className="bg-gray-800 rounded-lg p-6">
                        <h2 className="text-xl font-bold mb-6">Order Status</h2>

                        <div className="relative">
                            {/* Progress line */}
                            <div className="absolute top-4 left-4 h-3/4 w-0.5 bg-gray-700"></div>

                            <div className="space-y-8">
                                {statusSteps.map((step, index) => (
                                    <div key={step.id} className="relative flex items-start">
                                        <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step.completed ? 'bg-primary' : 'bg-gray-700'} z-10`}>
                                            {step.completed ? (
                                                <FiCheck className="text-white" />
                                            ) : (
                                                <span className="text-white">{step.id}</span>
                                            )}
                                        </div>
                                        <div className="ml-4">
                                            <h3 className={`font-medium ${step.current ? 'text-primary' : 'text-gray-300'}`}>
                                                {step.name}
                                            </h3>
                                            {step.current && (
                                                <p className="text-sm text-gray-400 mt-1">
                                                    Current status: {order.status}. Your order is on the way. Expected delivery {order.expectedDelivery}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Delivery Details Card */}
                    <div className="bg-gray-800 rounded-lg p-6">
                        <h2 className="text-xl font-bold mb-6">Delivery Details</h2>

                        <div className="space-y-4">
                            <div className="flex items-start">
                                <FiMapPin className="text-primary mt-1 mr-3 flex-shrink-0" />
                                <div>
                                    <h3 className="font-medium">{order.deliveryDetails.location}</h3>
                                    <p className="text-sm text-gray-400">{order.deliveryDetails.landmark}</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <FiPhone className="text-primary mt-1 mr-3 flex-shrink-0" />
                                <div>
                                    <h3 className="font-medium">Note for Driver</h3>
                                    <p className="text-sm text-gray-400">{order.deliveryDetails.note}</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <FiMapPin className="text-primary mt-1 mr-3 flex-shrink-0" />
                                <div>
                                    <h3 className="font-medium">GPS pinning</h3>
                                    <p className="text-sm text-gray-400">{order.deliveryDetails.gps}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Section - Order Summary */}
                <div className="w-full lg:w-1/3">
                    <div className="bg-gray-800 rounded-lg p-6 sticky top-6">
                        <h2 className="text-xl font-bold mb-6">Order Summary</h2>

                        {/* Order Items */}
                        <div className="space-y-4 mb-6">
                            {order.items.map((item, index) => (
                                <div key={index} className="flex justify-between items-start pb-4 border-b border-gray-700">
                                    <div>
                                        <h3 className="font-medium">{item.name}</h3>
                                        <p className="text-sm text-gray-400">by {item.seller}</p>
                                        <p className="text-sm text-gray-400 mt-1">Qty: {item.quantity}</p>
                                    </div>
                                    <p className="font-medium">${item.price.toFixed(2)}</p>
                                </div>
                            ))}
                        </div>

                        {/* Order Totals */}
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span>Subtotal ({order.items.length} items)</span>
                                <span>${order.summary.subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Delivery fee</span>
                                <span>${order.summary.deliveryFee.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Tax</span>
                                <span>${order.summary.tax.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-primary">
                                <span>Total Discount</span>
                                <span>-${order.summary.discount.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between font-bold text-lg pt-3 mt-3 border-t border-gray-700">
                                <span>Total</span>
                                <span>${order.summary.total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderTrackingPage;