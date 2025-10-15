"use client";

import React, { useState } from "react";
import {
    FiSearch,
    FiCalendar,
    FiHelpCircle,
    FiChevronLeft,
    FiChevronRight,
} from "react-icons/fi";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from "react";
import { getTokens } from "@/utils/cookies";
import { BASE_API_URL } from "@/utils/static";
import Loader from "@/components/Loader";

const OrderTrackingPage = () => {
    const [activeFilter, setActiveFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // Status mapping from API to display values
    const statusMapping = {
        'PENDING': 'Pending',
        'PROCESSING': 'Processing', 
        'delivered': 'Delivered',
        'RETURNED': 'Returned'
    };

    // Reverse mapping for filters
    const filterMapping = {
        'all': 'all',
        'pending': 'PENDING',
        'processing': 'PROCESSING',
        'delivered': 'delivered',
        'returned': 'RETURNED'
    };

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await fetch(BASE_API_URL + 'api/orders/history/', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ` + getTokens().access_token
                    }
                });

                if (!response.ok) throw new Error("Can't get orders");

                const data = await response.json();

                const mappedOrders = data.results.map(order => ({
                    id: order.order_number,
                    productName: order.items.map(item => item.product_name).join(", "),
                    arrivalDate: new Date(order.created_at).toLocaleDateString(),
                    route: order.shipping_address 
                        ? `${order.shipping_address.city} → ${order.shipping_address.zipcode}`
                        : 'N/A',
                    status: statusMapping[order.order_status] || order.order_status,
                    originalStatus: order.order_status,
                    statusColor: getStatusColor(order.order_status),
                    orderData: order // Keep original data for reference
                }));

                setOrders(mappedOrders);
            } catch (error) {
                console.error("Error fetching orders:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const getStatusColor = (status) => {
        const statusLower = status.toLowerCase();
        switch (statusLower) {
            case "delivered": return "bg-green-500";
            case "pending": return "bg-yellow-500";
            case "returned": return "bg-red-500";
            case "processing": return "bg-blue-500";
            default: return "bg-gray-500";
        }
    };

    // Filter orders based on active filter and search query
    const filteredOrders = orders.filter((order) => {
        const matchesFilter = activeFilter === "all" || 
                            order.originalStatus.toLowerCase() === filterMapping[activeFilter]?.toLowerCase();
        
        const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            order.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            order.status.toLowerCase().includes(searchQuery.toLowerCase());

        // Date filtering
        const orderDate = new Date(order.orderData.created_at);
        const matchesDate = !startDate || !endDate || 
                           (orderDate >= startDate && orderDate <= endDate);

        return matchesFilter && matchesSearch && matchesDate;
    });

    // Pagination logic
    const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
    const currentOrders = filteredOrders.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleDateChange = (dates) => {
        const [start, end] = dates;
        setStartDate(start);
        setEndDate(end);
        setCurrentPage(1); // Reset to first page when date filter changes
    };

    const clearDateFilter = () => {
        setStartDate(null);
        setEndDate(null);
        setShowDatePicker(false);
    };

    // Reset to first page when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [activeFilter, searchQuery, startDate, endDate]);

    if (loading) {
        return <Loader />;
    }

    return (
        <motion.div
            className="p-4 md:p-6 text-gray-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            {/* Header */}
            <motion.div
                className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
            >
                <motion.h3
                    className="text-xl font-bold mb-4 md:mb-0"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    Order History
                </motion.h3>
            </motion.div>

            {/* Filters and Search */}
            <motion.div
                className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <motion.div
                    className="flex flex-wrap gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    {[
                        { key: "all", label: "All", bgClass: "bg-primary" },
                        { key: "delivered", label: "Delivered", bgClass: "bg-green-600" },
                        { key: "pending", label: "Pending", bgClass: "bg-yellow-600" },
                        { key: "processing", label: "Processing", bgClass: "bg-blue-600" },
                        { key: "returned", label: "Returned", bgClass: "bg-red-600" }
                    ].map((filter, index) => (
                        <motion.button
                            key={filter.key}
                            onClick={() => setActiveFilter(filter.key)}
                            className={`px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
                                activeFilter === filter.key
                                    ? `${filter.bgClass} text-white`
                                    : "bg-gray-800 hover:bg-gray-700"
                            }`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.4 + (index * 0.1) }}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {filter.label}
                        </motion.button>
                    ))}
                </motion.div>

                <motion.div
                    className="flex flex-col sm:flex-row gap-3 w-full md:w-auto"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                >
                    <div className="relative flex-1">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                        </motion.div>
                        <motion.input
                            type="text"
                            placeholder="Search orders..."
                            className="w-full !text-white text-sm pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-200"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            whileFocus={{ scale: 1.02, borderColor: "rgb(59, 130, 246)" }}
                        />
                    </div>

                    <div className="relative">
                        <motion.button
                            onClick={() => setShowDatePicker(!showDatePicker)}
                            className="flex items-center px-4 py-2 text-sm bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 transition"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FiCalendar className="mr-2" size={16} />
                            {startDate && endDate
                                ? `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`
                                : "Select Date Range"}
                        </motion.button>

                        <AnimatePresence>
                            {showDatePicker && (
                                <motion.div
                                    className="absolute right-0 mt-2 z-10 bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-2"
                                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <DatePicker
                                        selectsRange
                                        startDate={startDate}
                                        endDate={endDate}
                                        onChange={handleDateChange}
                                        isClearable
                                        inline
                                        className="border-0"
                                    />
                                    <div className="flex justify-between mt-2 gap-2">
                                        <motion.button
                                            onClick={clearDateFilter}
                                            className="px-3 py-1 text-sm bg-gray-600 rounded hover:bg-gray-500 transition"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            Clear
                                        </motion.button>
                                        <motion.button
                                            onClick={() => setShowDatePicker(false)}
                                            className="px-3 py-1 text-sm bg-primary rounded hover:bg-primary-dark transition"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            Apply
                                        </motion.button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </motion.div>

            {/* Date Filter Display */}
            {(startDate || endDate) && (
                <motion.div
                    className="mb-4 flex items-center gap-2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <span className="text-sm text-gray-400">Date filter:</span>
                    <span className="text-sm bg-gray-700 px-3 py-1 rounded">
                        {startDate?.toLocaleDateString()} - {endDate?.toLocaleDateString()}
                    </span>
                    <button
                        onClick={clearDateFilter}
                        className="text-xs text-red-400 hover:text-red-300"
                    >
                        Clear
                    </button>
                </motion.div>
            )}

            {/* Orders Table */}
            <motion.div
                className="overflow-x-auto rounded-lg border border-gray-700 hide-scrollbar"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
            >
                <table className="min-w-full divide-y divide-gray-700">
                    <motion.thead
                        className="bg-gray-800"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                    >
                        <tr>
                            {["Order ID", "Product Name", "Order Date", "Route", "Status"].map((header, index) => (
                                <motion.th
                                    key={header}
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: 0.6 + (index * 0.05) }}
                                >
                                    {header}
                                </motion.th>
                            ))}
                        </tr>
                    </motion.thead>
                    <tbody className="divide-y divide-gray-700">
                        <AnimatePresence mode="wait">
                            {currentOrders.length > 0 ? (
                                currentOrders.map((order, index) => (
                                    <motion.tr
                                        key={order.id}
                                        className="transition"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        transition={{ duration: 0.3, delay: index * 0.05 }}
                                        whileHover={{
                                            backgroundColor: "rgba(55, 65, 81, 0.8)",
                                            scale: 1.01
                                        }}
                                    >
                                        <motion.td
                                            className="px-6 py-4 whitespace-nowrap text-sm font-medium"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                        >
                                            {order.id}
                                        </motion.td>
                                        <motion.td
                                            className="px-6 py-4 whitespace-nowrap text-sm"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                        >
                                            {order.productName}
                                        </motion.td>
                                        <motion.td
                                            className="px-6 py-4 whitespace-nowrap text-sm"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                        >
                                            {order.arrivalDate}
                                        </motion.td>
                                        <motion.td
                                            className="px-6 py-4 whitespace-nowrap text-sm"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                        >
                                            {order.route}
                                        </motion.td>
                                        <motion.td
                                            className="px-6 py-4 whitespace-nowrap"
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                        >
                                            <motion.span
                                                className={`px-2 py-1 rounded-full text-xs font-semibold ${order.statusColor}`}
                                                whileHover={{ scale: 1.1 }}
                                                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                            >
                                                {order.status}
                                            </motion.span>
                                        </motion.td>
                                    </motion.tr>
                                ))
                            ) : (
                                <motion.tr
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <td
                                        colSpan="5"
                                        className="px-6 py-8 text-center text-sm text-gray-400"
                                    >
                                        <div className="flex flex-col items-center justify-center">
                                            <FiSearch size={48} className="text-gray-600 mb-2" />
                                            <p>No orders found matching your criteria</p>
                                            <p className="text-xs mt-1">Try adjusting your filters or search terms</p>
                                        </div>
                                    </td>
                                </motion.tr>
                            )}
                        </AnimatePresence>
                    </tbody>
                </table>
            </motion.div>

            {/* Pagination */}
            {filteredOrders.length > 0 && (
                <motion.div
                    className="flex flex-col md:flex-row justify-between items-center mt-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                >
                    <motion.div
                        className="mb-4 md:mb-0"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.7 }}
                    >
                        <p className="text-xs text-gray-400">
                            Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
                            {Math.min(currentPage * itemsPerPage, filteredOrders.length)} of{" "}
                            {filteredOrders.length} entries
                        </p>
                    </motion.div>

                    <motion.div
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.8 }}
                    >
                        <motion.button
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className={`p-2 rounded-lg transition-all duration-200 ${
                                currentPage === 1
                                    ? "bg-gray-800 text-gray-600 cursor-not-allowed"
                                    : "bg-gray-800 hover:bg-gray-700"
                            }`}
                            whileHover={currentPage !== 1 ? { scale: 1.1 } : {}}
                            whileTap={currentPage !== 1 ? { scale: 0.9 } : {}}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.85 }}
                        >
                            <FiChevronLeft size={16} />
                        </motion.button>

                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                            let pageNum;
                            if (totalPages <= 5) {
                                pageNum = i + 1;
                            } else if (currentPage <= 3) {
                                pageNum = i + 1;
                            } else if (currentPage >= totalPages - 2) {
                                pageNum = totalPages - 4 + i;
                            } else {
                                pageNum = currentPage - 2 + i;
                            }

                            return (
                                <motion.button
                                    key={i}
                                    onClick={() => setCurrentPage(pageNum)}
                                    className={`w-10 h-10 rounded-lg text-sm transition-all duration-200 ${
                                        currentPage === pageNum
                                            ? "bg-primary text-white"
                                            : "bg-gray-800 hover:bg-gray-700"
                                    }`}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.9 + (i * 0.05) }}
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.9 }}
                                    layout
                                >
                                    {pageNum}
                                </motion.button>
                            );
                        })}

                        <motion.button
                            onClick={() =>
                                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                            }
                            disabled={currentPage === totalPages}
                            className={`p-2 rounded-lg transition-all duration-200 ${
                                currentPage === totalPages
                                    ? "bg-gray-800 text-gray-600 cursor-not-allowed"
                                    : "bg-gray-800 hover:bg-gray-700"
                            }`}
                            whileHover={currentPage !== totalPages ? { scale: 1.1 } : {}}
                            whileTap={currentPage !== totalPages ? { scale: 0.9 } : {}}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.1 }}
                        >
                            <FiChevronRight size={16} />
                        </motion.button>
                    </motion.div>
                </motion.div>
            )}
        </motion.div>
    );
};

export default OrderTrackingPage;