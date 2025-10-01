'use client'

import React, { useState, useEffect } from 'react';
import { FiHome, FiCheck, FiPhone, FiMapPin, FiSearch, FiLoader } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { BASE_API_URL } from '@/utils/static';
import { getTokens } from '@/utils/cookies';
import { useSearchParams } from 'next/navigation';


const OrderTrackingPage = () => {
    const [trackingId, setTrackingId] = useState('');
    const [searchError, setSearchError] = useState('');
    const [orderData, setOrderData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [hasSearched, setHasSearched] = useState(false);
    const searchParams = useSearchParams();

    // Handle tracking from URL params on component mount
    useEffect(() => {
        const idFromParams = searchParams.get('trackingId');
        if (idFromParams) {
            setTrackingId(idFromParams);
            handleTrackOrder(idFromParams);
        }
    }, [searchParams]);

    // Remove the second useEffect that was causing the issue

    const handleTrackOrder = async (customTrackingId = '') => {
        const idToUse = customTrackingId || trackingId;

        if (idToUse.trim() === '') {
            setSearchError('Please enter a tracking ID');
            return;
        }

        setSearchError('');
        setLoading(true);
        setError('');
        setHasSearched(true);

        try {
            const token = getTokens().access_token;
            const response = await fetch(BASE_API_URL + `api/orders/tracking/${idToUse}/`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error('Order not found or access denied');
            }

            const data = await response.json();
            setOrderData(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch order details');
            setOrderData(null);
        } finally {
            setLoading(false);
        }
    };

    // Transform API data to match component structure
    const transformOrderData = (data) => {
        const subtotal = data.order_items.reduce((sum, item) => {
            return sum + parseFloat(item.product.discounted_price.toString());
        }, 0);

        const deliveryFee = 80.00;
        const tax = 50.00;
        const discount = subtotal * 0.1; // 10% discount for example
        const total = subtotal + deliveryFee + tax - discount;

        return {
            id: `#${data.order}`,
            status: data.status,
            expectedDelivery: calculateExpectedDelivery(data.created_at),
            items: data.order_items.map(item => ({
                name: item.product.title,
                price: parseFloat(item.product.discounted_price.toString()),
                quantity: 1, // You might want to add quantity to your API response
                seller: 'Gamer Byte Inc' // This would come from your API
            })),
            deliveryDetails: {
                location: data.shipping_address.street_address,
                note: data.note || 'Call when you arrived.',
                landmark: `${data.shipping_address.apartment}, ${data.shipping_address.floor}`,
                gps: 'GPS pinning'
            },
            summary: {
                subtotal,
                deliveryFee,
                tax,
                discount,
                total
            }
        };
    };

    const calculateExpectedDelivery = (createdAt) => {
        const createdDate = new Date(createdAt);
        const expectedDate = new Date(createdDate);
        expectedDate.setDate(expectedDate.getDate() + 7); // Add 7 days for delivery

        return expectedDate.toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    // Status steps based on order status
    const getStatusSteps = (status) => {
        const steps = [
            { id: 1, name: 'Order Placed', completed: true },
            { id: 2, name: 'Processing', completed: false },
            { id: 3, name: 'Shipped', completed: false },
            { id: 4, name: 'Out for delivery', completed: false },
            { id: 5, name: 'Delivered', completed: false }
        ];

        const statusIndex = ['PENDING', 'PROCESSING', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED'].indexOf(status);

        return steps.map((step, index) => ({
            ...step,
            completed: index <= statusIndex,
            current: index === statusIndex
        }));
    };

    const order = orderData ? transformOrderData(orderData) : null;
    const statusSteps = order ? getStatusSteps(orderData?.status || 'PENDING') : [];

    return (
        <motion.div
            className="min-h-screen bg-gray-900 text-gray-100 p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            {/* Header */}
            <motion.div
                className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
            >
                <div>
                    <motion.h3
                        className="text-xl md:text-2xl font-bold mb-4"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        Order Tracking
                    </motion.h3>

                    {/* Tracking ID Search */}
                    <motion.div
                        className="flex flex-col sm:flex-row gap-3 mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <div className="relative flex-1 max-w-md">
                            <motion.input
                                type="text"
                                placeholder="Enter your tracking ID"
                                className="w-full !text-white text-sm pl-4 pr-10 py-2 border border-gray-700 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-200"
                                value={trackingId}
                                onChange={(e) => setTrackingId(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleTrackOrder()}
                                whileFocus={{ scale: 1.02, borderColor: "rgb(59, 130, 246)" }}
                            />
                            <motion.button
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-primary hover:text-primary-dark"
                                onClick={() => handleTrackOrder()}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <FiSearch size={18} />
                            </motion.button>
                        </div>
                        <motion.button
                            className="px-4 py-2 text-sm bg-primary rounded-lg hover:bg-primary-dark transition flex items-center justify-center min-w-[120px]"
                            onClick={() => handleTrackOrder()}
                            disabled={loading}
                            whileHover={{ scale: loading ? 1 : 1.05, y: loading ? 0 : -2 }}
                            whileTap={{ scale: loading ? 1 : 0.95 }}
                            transition={{ type: "spring", stiffness: 400, damping: 17 }}
                        >
                            {loading ? <FiLoader className="animate-spin mr-2" /> : null}
                            {loading ? 'Tracking...' : 'Track Order'}
                        </motion.button>
                    </motion.div>
                    <AnimatePresence>
                        {searchError && (
                            <motion.p
                                className="text-red-500 text-xs"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                transition={{ duration: 0.3 }}
                            >
                                {searchError}
                            </motion.p>
                        )}
                        {error && (
                            <motion.p
                                className="text-red-500 text-xs"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                transition={{ duration: 0.3 }}
                            >
                                {error}
                            </motion.p>
                        )}
                    </AnimatePresence>

                    {/* Breadcrumb */}
                    <motion.nav
                        className="flex mt-2"
                        aria-label="Breadcrumb"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <ol className="flex items-center space-x-2 text-xs">
                            <motion.li whileHover={{ scale: 1.05 }}>
                                <a href="#" className="flex items-center text-gray-400 hover:text-primary transition-colors">
                                    <FiHome className="mr-1" size={12} />
                                    Home
                                </a>
                            </motion.li>
                            <li>
                                <span className="text-gray-500 mx-2">/</span>
                            </li>
                            <motion.li whileHover={{ scale: 1.05 }}>
                                <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                                    Order
                                </a>
                            </motion.li>
                            <li>
                                <span className="text-gray-500 mx-2">/</span>
                            </li>
                            <li className="text-primary text-xs">
                                {order?.id || 'Enter tracking ID'}
                            </li>
                        </ol>
                    </motion.nav>
                </div>
            </motion.div>

            {loading && (
                <motion.div
                    className="flex justify-center items-center py-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <FiLoader className="animate-spin text-primary text-2xl" />
                </motion.div>
            )}

            {!loading && !orderData && !error && (
                <motion.div
                    className="text-center py-12 text-gray-400"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <p>Enter a tracking ID to view order details</p>
                </motion.div>
            )}

            {!loading && error && (
                <motion.div
                    className="text-center py-12 text-red-400"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <p>{error}</p>
                </motion.div>
            )}

            {!loading && orderData && order && (
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Section */}
                    <motion.div
                        className="w-full lg:w-2/3 space-y-6"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        {/* Order Status Card */}
                        <motion.div
                            className="border border-gray-600 rounded-lg p-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            whileHover={{ y: -2 }}
                        >
                            <motion.h4
                                className="text-lg font-bold mb-6"
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.4 }}
                            >
                                Order Status
                            </motion.h4>

                            <div className="relative">
                                {/* Progress line */}
                                <motion.div
                                    className="absolute top-4 left-4 h-3/4 w-0.5 bg-gray-700"
                                    initial={{ scaleY: 0 }}
                                    animate={{ scaleY: 1 }}
                                    transition={{ duration: 0.8, delay: 0.5 }}
                                    style={{ originY: 0 }}
                                />

                                <div className="space-y-8">
                                    {statusSteps.map((step, index) => (
                                        <motion.div
                                            key={step.id}
                                            className="relative flex items-start"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.4, delay: 0.6 + (index * 0.1) }}
                                        >
                                            <motion.div
                                                className={`flex items-center justify-center w-8 h-8 rounded-full ${step.completed ? 'bg-primary' : 'bg-gray-700'} z-10`}
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 500,
                                                    damping: 30,
                                                    delay: 0.7 + (index * 0.1)
                                                }}
                                                whileHover={{ scale: 1.1 }}
                                            >
                                                {step.completed ? (
                                                    <motion.div
                                                        initial={{ opacity: 0, scale: 0 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        transition={{ delay: 0.8 + (index * 0.1) }}
                                                    >
                                                        <FiCheck className="text-white" size={14} />
                                                    </motion.div>
                                                ) : (
                                                    <span className="text-white text-xs">{step.id}</span>
                                                )}
                                            </motion.div>
                                            <div className="ml-4">
                                                <h5 className={`font-medium text-sm ${step.current ? 'text-primary' : 'text-gray-300'}`}>
                                                    {step.name}
                                                </h5>
                                                <AnimatePresence>
                                                    {step.current && (
                                                        <motion.p
                                                            className="text-xs text-gray-400 mt-1"
                                                            initial={{ opacity: 0, height: 0 }}
                                                            animate={{ opacity: 1, height: "auto" }}
                                                            exit={{ opacity: 0, height: 0 }}
                                                            transition={{ duration: 0.3 }}
                                                        >
                                                            Current status: {order.status}. Your order is on the way. Expected delivery {order.expectedDelivery}
                                                        </motion.p>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Delivery Details Card */}
                        <motion.div
                            className="border border-gray-600 rounded-lg p-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            whileHover={{ y: -2 }}
                        >
                            <motion.h4
                                className="text-lg font-bold mb-6"
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.6 }}
                            >
                                Delivery Details
                            </motion.h4>

                            <div className="space-y-4">
                                {[
                                    { icon: FiMapPin, title: order.deliveryDetails.location, desc: order.deliveryDetails.landmark },
                                    { icon: FiPhone, title: "Note for Driver", desc: order.deliveryDetails.note },
                                    { icon: FiMapPin, title: "GPS pinning", desc: order.deliveryDetails.gps }
                                ].map((item, index) => (
                                    <motion.div
                                        key={index}
                                        className="flex items-start"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.4, delay: 0.7 + (index * 0.1) }}
                                        whileHover={{ x: 3 }}
                                    >
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: 0.8 + (index * 0.1) }}
                                        >
                                            <item.icon className="text-primary mt-1 mr-3 flex-shrink-0" size={16} />
                                        </motion.div>
                                        <div>
                                            <h5 className="font-medium text-sm">{item.title}</h5>
                                            <p className="text-xs text-gray-400">{item.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Section - Order Summary */}
                    <motion.div
                        className="w-full lg:w-1/3"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <motion.div
                            className="rounded-lg p-6 sticky top-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            whileHover={{ y: -2 }}
                        >
                            {/* Background gradient circles - positioned at bottom */}
                            <div className="absolute inset-0 overflow-hidden -z-10 flex items-end">
                                <div
                                    className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-20 w-50 h-50 rounded-full opacity-80 blur-xl"
                                    style={{ backgroundColor: '#657e5f' }}
                                />
                                <div
                                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-50 h-50 rounded-full opacity-80 blur-xl"
                                    style={{ backgroundColor: '#74488d' }}
                                />
                            </div>

                            {/* Glass morphism overlay */}
                            <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl -z-5 rounded-lg" />

                            <motion.h4
                                className="text-lg font-bold mb-6"
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.6 }}
                            >
                                Order Summary
                            </motion.h4>

                            {/* Order Items */}
                            <div className="space-y-4 mb-6">
                                {order.items.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        className="flex justify-between items-start pb-4 border-b border-gray-500"
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: 0.7 + (index * 0.1) }}
                                        whileHover={{ scale: 1.02, backgroundColor: "rgba(55, 65, 81, 0.5)" }}
                                    >
                                        <div>
                                            <p className="font-medium text-sm">{item.name}</p>
                                            <small className="text-xs text-gray-400">by {item.seller}</small>
                                            <small className="text-xs text-gray-400 mt-1">Qty: {item.quantity}</small>
                                        </div>
                                        <motion.p
                                            className="font-medium text-sm"
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.8 + (index * 0.1) }}
                                        >
                                            ${item.price.toFixed(2)}
                                        </motion.p>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Order Totals */}
                            <motion.div
                                className="space-y-3"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.8 }}
                            >
                                {[
                                    { label: `Subtotal (${order.items.length} items)`, value: order.summary.subtotal, color: "text-gray-100" },
                                    { label: "Delivery fee", value: order.summary.deliveryFee, color: "text-gray-100" },
                                    { label: "Tax", value: order.summary.tax, color: "text-gray-100" },
                                    { label: "Total Discount", value: -order.summary.discount }
                                ].map((item, index) => (
                                    <motion.div
                                        key={index}
                                        className="flex justify-between text-sm"
                                        initial={{ opacity: 0, x: -15 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.3, delay: 0.9 + (index * 0.1) }}
                                        whileHover={{ x: 2 }}
                                    >
                                        <span>{item.label}</span>
                                        <span className={item.color}>
                                            {item.value < 0 ? '-' : ''}${Math.abs(item.value).toFixed(2)}
                                        </span>
                                    </motion.div>
                                ))}

                                <motion.div
                                    className="flex justify-between font-bold text-base pt-3 mt-3 border-t border-gray-500"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.4, delay: 1.2 }}
                                    whileHover={{ scale: 1.02 }}
                                >
                                    <span>Total</span>
                                    <span>${order.summary.total.toFixed(2)}</span>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </div>
            )}
        </motion.div>
    );
};

export default OrderTrackingPage;