'use client'

import Loader from '@/components/Loader';
import { useAdminNotification } from '@/context/AdminNotificationContext';
import { getTokens } from '@/utils/cookies';
import { BASE_API_URL } from '@/utils/static';
import React, { useState, useEffect } from 'react';
import { FiSearch, FiChevronLeft, FiChevronRight, FiTrash2, FiFilter, FiEdit2, FiEye, FiX, FiPackage, FiUser, FiMapPin, FiDollarSign, FiCalendar, FiTruck } from 'react-icons/fi';

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderToDelete, setOrderToDelete] = useState(null);
  const [orderToEdit, setOrderToEdit] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('');
  const { showMessage } = useAdminNotification()
  const token = getTokens().access_token;
  const itemsPerPage = 10;

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1); // Reset to first page on search
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch orders from API with query parameters
  const fetchOrders = async (page = 1, search = '', status = '') => {
    setLoading(true);
    setError(null);

    try {
      let url = `${BASE_API_URL}api/admin/orders/status/?page=${page}`;

      // Add search query parameter
      if (search) {
        url += `&search=${encodeURIComponent(search)}`;
      }

      // Add status filter parameter
      if (status && status !== 'all') {
        url += `&order-status=${encodeURIComponent(status)}`;
      }

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error("Can't get orders");
      }

      const data = await response.json();

      setOrders(data.results);
      setTotalCount(data.count);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders(currentPage, debouncedSearch, selectedFilter);
  }, [currentPage, debouncedSearch, selectedFilter]);

  // Calculate total pages
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }

    return pages;
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  // Calculate total quantity
  const getTotalQuantity = (items) => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  };

  // Get status badge color
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'rejected':
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Handle view order details
  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  // Handle edit status
  const handleEditClick = (order) => {
    setOrderToEdit(order);
    setNewStatus(order.order_status);
    setShowEditModal(true);
  };

  const confirmEdit = async () => {
    if (orderToEdit && newStatus) {
      setLoading(true)
      setShowEditModal(false)
      try {
        const response = await fetch(`${BASE_API_URL}api/admin/orders/${orderToEdit.id}/status/`, {
          method: 'PATCH',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            order_status: newStatus
          }),
        });

        if (response.ok) {
          // Refresh orders after update
          fetchOrders(currentPage, debouncedSearch, selectedFilter);
          setShowEditModal(false);
          setOrderToEdit(null);
          setNewStatus('');
          showMessage("success", "Order status updated successfully");
        } else {
          throw new Error('Failed to update order status');
        }
      } catch (err) {
        setError(err.message);
        setShowEditModal(false);
      } finally {
        setLoading(false)
      }
    }
  };

  // Handle delete confirmation
  const handleDeleteClick = (orderId) => {
    setOrderToDelete(orderId);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (orderToDelete) {
      try {
        const response = await fetch(`${BASE_API_URL}api/admin/orders/${orderToDelete}/delete/`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (response.ok) {
          // Refresh orders after deletion
          fetchOrders(currentPage, debouncedSearch, selectedFilter);
          setShowDeleteModal(false);
          setOrderToDelete(null);
          showMessage("success", "Order deleted successfully");
        } else {
          throw new Error('Failed to delete order');
        }
      } catch (err) {
        setError(err.message);
        setShowDeleteModal(false);
      }
    }
  };

  // Handle pagination
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  if (error) {
    return (
      <div className="max-w-[1920px] bg-gray-900 mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-red-400">Error: {error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1920px] bg-gray-900 mx-auto px-4 py-8">
      <h4 className="text-2xl font-bold mb-6 text-white">Order Management</h4>

      {/* Search and Filter Bar */}
      <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-cyan-500 focus:border-cyan-500"
            placeholder="Search orders by order number, customer name, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <FiFilter className="text-gray-400" />
          <select
            className="border border-gray-700 bg-gray-800 text-white rounded-lg px-3 py-2 focus:ring-cyan-500 focus:border-cyan-500"
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value)}
          >
            <option value="">All Orders</option>
            <option value="Delivered">Delivered</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto rounded-lg shadow">
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-gray-800">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Order ID
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Customer
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Date
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Amount
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Quantity
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Payment
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-gray-900 divide-y divide-gray-700">

            {loading ? (
              <tr>
                <td colSpan="8" className="px-6 py-4 text-center text-gray-400">
                  <Loader />
                </td>
              </tr>
            ) : orders.length > 0 ? (
              orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-800 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-cyan-400">{order.order_number}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <div className="text-sm font-medium text-gray-100">
                        {order.shipping_address?.full_name || 'N/A'}
                      </div>
                      <div className="text-sm text-gray-400">
                        {order.shipping_address?.email || 'N/A'}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {formatDate(order.created_at)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100">
                    {formatCurrency(parseFloat(order.final_amount))}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {getTotalQuantity(order.items)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full uppercase ${getStatusColor(order.order_status)}`}>
                      {order.order_status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full uppercase ${order.is_paid ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {order.payment_status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleViewOrder(order)}
                        className="text-green-400 hover:text-green-300 transition-colors"
                        title="View Details"
                      >
                        <FiEye className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleEditClick(order)}
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                        title="Edit Status"
                      >
                        <FiEdit2 className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(order.id)}
                        className="text-red-400 hover:text-red-300 transition-colors"
                        title="Delete Order"
                      >
                        <FiTrash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="px-6 py-4 text-center text-sm text-gray-400">
                  No orders found
                </td>
              </tr>
            )
            }
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4">
        <div className="text-sm text-gray-400">
          Showing <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> to{' '}
          <span className="font-medium">{Math.min(currentPage * itemsPerPage, totalCount)}</span> of{' '}
          <span className="font-medium">{totalCount}</span> orders
        </div>
        <div className="flex gap-2 items-center">
          <button
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-700 rounded-md text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 transition-colors text-sm flex items-center gap-1"
          >
            <FiChevronLeft /> Previous
          </button>

          {getPageNumbers().map((page, index) => (
            page === '...' ? (
              <span key={`ellipsis-${index}`} className="px-3 py-2 text-gray-400">...</span>
            ) : (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-3 py-2 rounded-md text-sm transition-colors ${currentPage === page
                  ? 'bg-cyan-500 text-gray-900 font-medium'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
              >
                {page}
              </button>
            )
          ))}

          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-700 rounded-md text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 transition-colors text-sm flex items-center gap-1"
          >
            Next <FiChevronRight />
          </button>
        </div>
      </div>

      {/* Order Details Modal */}
      {showOrderDetails && selectedOrder && (
        <div className="fixed inset-0 bg-[black]/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b border-gray-700">
              <h3 className="text-xl font-bold text-white">Order Details</h3>
              <button
                onClick={() => setShowOrderDetails(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <FiX className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Order Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-900 rounded-lg p-4">
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <FiPackage className="text-cyan-400" />
                    Order Information
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Order Number:</span>
                      <span className="text-white font-medium">{selectedOrder.order_number}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Order Date:</span>
                      <span className="text-white">{formatDate(selectedOrder.created_at)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Status:</span>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full uppercase ${getStatusColor(selectedOrder.order_status)}`}>
                        {selectedOrder.order_status}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Payment Status:</span>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full uppercase ${selectedOrder.is_paid ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                        {selectedOrder.payment_status}
                      </span>
                    </div>
                    {selectedOrder.estimated_delivery && (
                      <div className="flex justify-between">
                        <span className="text-gray-400">Estimated Delivery:</span>
                        <span className="text-white">{formatDate(selectedOrder.estimated_delivery)}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-gray-900 rounded-lg p-4">
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <FiUser className="text-cyan-400" />
                    Customer Information
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Name:</span>
                      <span className="text-white">{selectedOrder.shipping_address?.full_name || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Email:</span>
                      <span className="text-white">{selectedOrder.shipping_address?.email || selectedOrder.user_email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Phone:</span>
                      <span className="text-white">{selectedOrder.shipping_address?.phone_no || 'N/A'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              {selectedOrder.shipping_address && (
                <div className="bg-gray-900 rounded-lg p-4">
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <FiMapPin className="text-cyan-400" />
                    Shipping Address
                  </h4>
                  <div className="text-gray-300">
                    <p>{selectedOrder.shipping_address.street_address}</p>
                    {selectedOrder.shipping_address.apartment && (
                      <p>Apartment: {selectedOrder.shipping_address.apartment}</p>
                    )}
                    {selectedOrder.shipping_address.floor && (
                      <p>Floor: {selectedOrder.shipping_address.floor}</p>
                    )}
                    <p>{selectedOrder.shipping_address.city}, {selectedOrder.shipping_address.zipcode}</p>
                  </div>
                </div>
              )}

              {/* Order Items */}
              <div className="bg-gray-900 rounded-lg p-4">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <FiPackage className="text-cyan-400" />
                  Order Items ({selectedOrder.items.length})
                </h4>
                <div className="space-y-4">
                  {selectedOrder.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        {item.product_image && item.product_image.length > 0 && (
                          <img
                            src={item.product_image[0]}
                            alt={item.product_name}
                            className="w-12 h-12 object-cover rounded"
                          />
                        )}
                        <div>
                          <h5 className="text-white font-medium">{item.product_name}</h5>
                          <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-medium">{formatCurrency(parseFloat(item.line_total))}</p>
                        <p className="text-gray-400 text-sm">{formatCurrency(parseFloat(item.price))} each</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>


              {/* Tracking History */}
              {selectedOrder.tracking_history && selectedOrder.tracking_history.length > 0 && (
                <div className="bg-gray-900 rounded-lg p-4">
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <FiTruck className="text-cyan-400" />
                    Tracking History
                  </h4>
                  <div className="space-y-2">
                    <p className="text-gray-300">Tracking IDs: {selectedOrder.tracking_history.join(', ')}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end p-6 border-t border-gray-700">
              <button
                onClick={() => setShowOrderDetails(false)}
                className="px-6 py-2 bg-cyan-500 text-gray-900 rounded-md hover:bg-cyan-600 transition-colors font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Status Modal */}
      {showEditModal && orderToEdit && (
        <div className="fixed inset-0 bg-[black]/70 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-medium mb-4 text-white">Update Order Status</h3>
            <p className="text-gray-300 mb-4">
              Order: <span className="font-semibold text-cyan-400">{orderToEdit.order_number}</span>
            </p>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Select New Status
              </label>
              <select
                className="w-full border border-gray-700 bg-gray-900 text-white rounded-lg px-3 py-2 focus:ring-cyan-500 focus:border-cyan-500"
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="out_for_delivery">Out for Delivery</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 border border-gray-600 rounded-md text-gray-100 hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmEdit}
                className="px-4 py-2 bg-cyan-500 text-gray-900 rounded-md hover:bg-cyan-600 transition-colors font-medium"
              >
                Update Status
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-medium mb-4 text-white">Confirm Deletion</h3>
            <p className="text-gray-300 mb-6">
              Are you sure you want to delete this order? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 border border-gray-600 rounded-md text-gray-100 hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;