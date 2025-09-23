'use client'

import { getTokens } from '@/utils/cookies';
import { BASE_API_URL } from '@/utils/static';
import React, { useState, useEffect } from 'react';
import { FiSearch, FiChevronLeft, FiChevronRight, FiTrash2, FiFilter } from 'react-icons/fi';

const CustomerManagement = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Pagination and search states
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize] = useState(10); // Fixed page size

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [deleting, setDeleting] = useState(false);

  // Fetch customers from API
  const fetchCustomers = async (page = 1, search = '') => {
    setLoading(true);
    setError(null);

    try {
      let apiUrl = `${BASE_API_URL}api/customers/?page=${page}`;

      // Add search parameter if provided
      if (search.trim()) {
        apiUrl += `&search=${encodeURIComponent(search.trim())}`;
      }

      const response = await fetch(apiUrl, {
        headers: {
          "Authorization": "Bearer " + getTokens().access_token
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch customers');
      }

      const data = await response.json();

      setCustomers(data.results || []);
      setTotalCount(data.count || 0);
      
      // Calculate total pages using fixed page size
      const calculatedTotalPages = Math.ceil((data.count || 0) / pageSize);
      setTotalPages(calculatedTotalPages > 0 ? calculatedTotalPages : 1);
      
      setCurrentPage(page);

    } catch (err) {
      setError(err.message);
      console.error('Error fetching customers:', err);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch and when search term changes
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchCustomers(1, searchTerm); // Always start from page 1 when searching
    }, 500); // 500ms debounce

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  // Handle page changes
  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      fetchCustomers(pageNumber, searchTerm);
    }
  };

  // Generate page numbers for pagination
  const generatePageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total pages is less than or equal to max visible
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      let startPage = Math.max(1, currentPage - 2); // Always show 2 pages before current
      let endPage = Math.min(totalPages, currentPage + 2); // Always show 2 pages after current

      // Adjust if we're at the beginning
      if (currentPage <= 3) {
        startPage = 1;
        endPage = Math.min(totalPages, maxVisiblePages);
      }

      // Adjust if we're at the end
      if (currentPage >= totalPages - 2) {
        endPage = totalPages;
        startPage = Math.max(1, totalPages - maxVisiblePages + 1);
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  // Handle delete confirmation
  const handleDeleteClick = (customerId) => {
    setCustomerToDelete(customerId);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!customerToDelete) return;

    setDeleting(true);
    try {
      const deleteUrl = `${BASE_API_URL}api/customers/${customerToDelete}/delete/`;
      
      const response = await fetch(deleteUrl, {
        method: 'DELETE',
        headers: {
          "Authorization": "Bearer " + getTokens().access_token,
          "Content-Type": "application/json"
        }
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Failed to delete customer (${response.status})`);
      }

      // Successfully deleted, refresh the current page
      // If we deleted the last item on the current page and we're not on page 1,
      // go back to the previous page
      const remainingItems = customers.length - 1;
      const shouldGoToPreviousPage = remainingItems === 0 && currentPage > 1;
      
      if (shouldGoToPreviousPage) {
        fetchCustomers(currentPage - 1, searchTerm);
      } else {
        fetchCustomers(currentPage, searchTerm);
      }

    } catch (err) {
      setError(`Failed to delete customer: ${err.message}`);
      console.error('Error deleting customer:', err);
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
      setCustomerToDelete(null);
    }
  };

  // Format total spent amount
  const formatTotalSpent = (amount) => {
    return `$${parseFloat(amount || 0).toFixed(2)}`;
  };

  // Get profile image URL
  const getProfileImage = (customer) => {
    if (customer.profile_image) {
      return customer.profile_image;
    }
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(customer.name)}&background=random`;
  };

  // Calculate the range of items being shown
  const getItemRange = () => {
    if (totalCount === 0) return { start: 0, end: 0 };
    
    const start = (currentPage - 1) * pageSize + 1;
    const end = Math.min(currentPage * pageSize, totalCount);
    
    return { start, end };
  };

  const { start, end } = getItemRange();

  return (
    <div className="max-w-[1920px] bg-gray-900 mx-auto px-4 py-8">
      <h4 className="text-2xl font-bold mb-6">Customer Management</h4>

      {/* Search and Filter Bar */}
      <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
            placeholder="Search customers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <FiFilter className="text-gray-400" />
          <select
            className="border border-gray-300 bg-gray-900 rounded-lg px-3 py-2 focus:ring-primary focus:border-primary"
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value)}
          >
            <option value="all">All Customers</option>
            <option value="high">High Spenders ($1000+)</option>
            <option value="medium">Medium Spenders ($500-$1000)</option>
            <option value="low">Low Spenders (Under $500)</option>
          </select>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#41E3E6] mx-auto"></div>
          <p className="mt-2 text-gray-400">Loading customers...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="bg-red-900/20 border border-red-700 rounded-lg p-4 mb-6">
          <p className="text-red-400">Error: {error}</p>
          <button
            onClick={() => fetchCustomers(currentPage, searchTerm)}
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      )}

      {/* Customers Table */}
      {!loading && !error && (
        <div className="overflow-x-auto hide-scrollbar rounded-lg shadow">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Phone
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Spent
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cards
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {customers.length > 0 ? (
                customers.map((customer) => (
                  <tr key={customer.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <img
                            className="h-10 w-10 rounded-full"
                            src={getProfileImage(customer)}
                            alt={customer.name}
                            onError={(e) => {
                              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(customer.name)}&background=random`;
                            }}
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-100">{customer.name}</div>
                          <div className="text-sm text-gray-500">{customer.address}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {customer.contact_email || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {customer.phone_number || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatTotalSpent(customer.total_spent)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {customer.cards_number || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleDeleteClick(customer.id)}
                        className="text-red-600 hover:text-red-900 disabled:opacity-50"
                        disabled={deleting}
                        title="Delete customer"
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                    {searchTerm ? 'No customers found matching your search' : 'No customers found'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {!loading && totalCount > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4">
          <div className="text-sm text-gray-400">
            Showing <span className="font-medium">{start}</span> to{' '}
            <span className="font-medium">{end}</span> of{' '}
            <span className="font-medium">{totalCount}</span> customers
          </div>
          <div className="flex gap-1">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-gray-700 rounded-md text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm flex items-center gap-1 hover:bg-gray-600 transition-colors"
            >
              <FiChevronLeft /> Previous
            </button>

            {generatePageNumbers().map(page => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-3 py-1 rounded-md text-sm transition-colors ${currentPage === page
                  ? 'bg-[#41E3E6] text-gray-900'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-1 bg-gray-700 rounded-md text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm flex items-center gap-1 hover:bg-gray-600 transition-colors"
            >
              Next <FiChevronRight />
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-[black]/50 flex items-center justify-center z-50">
          <div className="bg-gray-900 rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-medium mb-4 text-white">Confirm Deletion</h3>
            <p className="text-gray-300 mb-6">Are you sure you want to delete this customer? This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                disabled={deleting}
                className="px-4 py-2 border border-gray-600 rounded-md text-gray-100 hover:bg-gray-800 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={deleting}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {deleting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Deleting...
                  </>
                ) : (
                  'Delete'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerManagement;