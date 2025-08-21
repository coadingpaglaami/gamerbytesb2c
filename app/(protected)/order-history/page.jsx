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

const OrderTrackingPage = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Sample data
  const orders = [
    {
      id: "#202507240001",
      productName: "RGB Mouse Pad",
      arrivalDate: "July 31, 2025",
      route: "New York → Los Angeles",
      status: "Delivered",
      statusColor: "bg-green-500",
    },
    {
      id: "#202507240002",
      productName: "Mechanical Keyboard",
      arrivalDate: "July 28, 2025",
      route: "Chicago → Miami",
      status: "Pending",
      statusColor: "bg-yellow-500",
    },
    {
      id: "#202507240003",
      productName: "Wireless Mouse",
      arrivalDate: "July 25, 2025",
      route: "Seattle → Boston",
      status: "In Transit",
      statusColor: "bg-blue-500",
    },
    {
      id: "#202507240004",
      productName: "Gaming Headset",
      arrivalDate: "July 20, 2025",
      route: "Dallas → Atlanta",
      status: "Returned",
      statusColor: "bg-red-500",
    },
    {
      id: "#202507240005",
      productName: "USB-C Cable",
      arrivalDate: "July 15, 2025",
      route: "Denver → Phoenix",
      status: "Delivered",
      statusColor: "bg-green-500",
    },
    // Add more sample data as needed
  ];

  // Filter orders based on active filter and search query
  const filteredOrders = orders.filter((order) => {
    const matchesFilter =
      activeFilter === "all" ||
      order.status.toLowerCase().includes(activeFilter.toLowerCase());
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.productName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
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
  };

  return (
    <div className="p-4 md:p-6 text-gray-100">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h3 className="text-2xl font-bold mb-4 md:mb-0">Order History</h3>
        <a
          href="#"
          className="flex items-center text-primary hover:text-primary-dark transition"
        >
          <FiHelpCircle className="mr-2" />
          Help and Support
        </a>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveFilter("all")}
            className={`px-4 py-2 rounded-lg ${
              activeFilter === "all"
                ? "bg-primary text-white"
                : "bg-gray-800 hover:bg-gray-700"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setActiveFilter("delivered")}
            className={`px-4 py-2 rounded-lg ${
              activeFilter === "delivered"
                ? "bg-green-600 text-white"
                : "bg-gray-800 hover:bg-gray-700"
            }`}
          >
            Delivered
          </button>
          <button
            onClick={() => setActiveFilter("pending")}
            className={`px-4 py-2 rounded-lg ${
              activeFilter === "pending"
                ? "bg-yellow-600 text-white"
                : "bg-gray-800 hover:bg-gray-700"
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setActiveFilter("returned")}
            className={`px-4 py-2 rounded-lg ${
              activeFilter === "returned"
                ? "bg-red-600 text-white"
                : "bg-gray-800 hover:bg-gray-700"
            }`}
          >
            Returned
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search orders..."
              className="w-full !text-white pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="relative">
            <button
              onClick={() => setShowDatePicker(!showDatePicker)}
              className="flex items-center px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 transition"
            >
              <FiCalendar className="mr-2" />
              {startDate && endDate
                ? `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`
                : "Select Date Range"}
            </button>

            {showDatePicker && (
              <div className="absolute right-0 mt-2 z-10 bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-2">
                <DatePicker
                  selectsRange
                  startDate={startDate}
                  endDate={endDate}
                  onChange={handleDateChange}
                  isClearable
                  inline
                  className="border-0"
                />
                <div className="flex justify-end mt-2">
                  <button
                    onClick={() => setShowDatePicker(false)}
                    className="px-3 py-1 bg-primary rounded hover:bg-primary-dark"
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-700">
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-gray-800">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
              >
                Order ID
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
              >
                Product Name
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
              >
                Arrival Date
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
              >
                Route
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
              >
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-gray-900 divide-y divide-gray-700">
            {currentOrders.length > 0 ? (
              currentOrders.map((order, index) => (
                <tr key={index} className="hover:bg-gray-800 transition">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {order.productName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {order.arrivalDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {order.route}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${order.statusColor}`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="px-6 py-4 text-center text-sm text-gray-400"
                >
                  No orders found matching your criteria
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-4">
        <div className="mb-4 md:mb-0">
          <p className="text-sm text-gray-400">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredOrders.length)} of{" "}
            {filteredOrders.length} entries
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className={`p-2 rounded-lg ${
              currentPage === 1
                ? "bg-gray-800 text-gray-600 cursor-not-allowed"
                : "bg-gray-800 hover:bg-gray-700"
            }`}
          >
            <FiChevronLeft />
          </button>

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
              <button
                key={i}
                onClick={() => setCurrentPage(pageNum)}
                className={`w-10 h-10 rounded-lg ${
                  currentPage === pageNum
                    ? "bg-primary text-white"
                    : "bg-gray-800 hover:bg-gray-700"
                }`}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className={`p-2 rounded-lg ${
              currentPage === totalPages
                ? "bg-gray-800 text-gray-600 cursor-not-allowed"
                : "bg-gray-800 hover:bg-gray-700"
            }`}
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;
