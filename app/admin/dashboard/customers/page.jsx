'use client'

import React, { useState } from 'react';
import { FiSearch, FiChevronLeft, FiChevronRight, FiTrash2, FiFilter } from 'react-icons/fi';


const CustomerManagement = () => {
  // Sample customer data
  const [customers, setCustomers] = useState([
    {
      id: '1',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      name: 'John Doe',
      email: 'john@example.com',
      address: '123 Main St, New York, NY',
      totalSpent: 1250.00
    },
    {
      id: '2',
      avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
      name: 'Jane Smith',
      email: 'jane@example.com',
      address: '456 Oak Ave, Los Angeles, CA',
      totalSpent: 850.50
    },
    {
      id: '3',
      avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
      name: 'Robert Johnson',
      email: 'robert@example.com',
      address: '789 Pine Rd, Chicago, IL',
      totalSpent: 2100.75
    },
    {
      id: '4',
      avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
      name: 'Emily Davis',
      email: 'emily@example.com',
      address: '321 Elm Blvd, Houston, TX',
      totalSpent: 450.25
    },
    {
      id: '5',
      avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
      name: 'Michael Wilson',
      email: 'michael@example.com',
      address: '654 Maple Ln, Phoenix, AZ',
      totalSpent: 1750.00
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Filter customers based on search term and selected filter
  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase());

    let matchesFilter = true;
    if (selectedFilter === 'high') {
      matchesFilter = customer.totalSpent > 1000;
    } else if (selectedFilter === 'medium') {
      matchesFilter = customer.totalSpent > 500 && customer.totalSpent <= 1000;
    } else if (selectedFilter === 'low') {
      matchesFilter = customer.totalSpent <= 500;
    }

    return matchesSearch && matchesFilter;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
  const currentCustomers = filteredCustomers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Handle delete confirmation
  const handleDeleteClick = (customerId) => {
    setCustomerToDelete(customerId);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (customerToDelete) {
      setCustomers(customers.filter(customer => customer.id !== customerToDelete));
      setShowDeleteModal(false);
      setCustomerToDelete(null);
    }
  };

  return (
    <div className="max-w-[1440px] bg-gray-900 mx-auto px-4 py-8">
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
            className="border  border-gray-300 bg-[black] rounded-lg px-3 py-2 focus:ring-primary focus:border-primary"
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

      {/* Customers Table */}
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
                Address
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total Spent
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {currentCustomers.length > 0 ? (
              currentCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <img className="h-10 w-10 rounded-full" src={customer.avatar} alt={customer.name} />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-100">{customer.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {customer.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {customer.address}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${customer.totalSpent.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleDeleteClick(customer.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500">
                  No customers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4">
        <div className="text-sm text-gray-400">
          Showing <span className="font-medium">1</span> to <span className="font-medium">10</span> of <span className="font-medium">100</span> products
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-gray-700 rounded-md text-gray-300 disabled:opacity-50 text-sm"
          >
            Previous
          </button>
          {[1, 2, 3, 4, 5].map(page => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-1 rounded-md text-sm ${currentPage === page ? 'bg-[#41E3E6] text-gray-900' : 'bg-gray-700 text-gray-300'}`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage(p => p + 1)}
            className="px-3 py-1 bg-gray-700 rounded-md text-gray-300 text-sm"
          >
            Next
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-[black]/50 flex items-center justify-center z-50">
          <div className="bg-gray-900 rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-medium mb-4">Confirm Deletion</h3>
            <p className="text-gray-300 mb-6">Are you sure you want to delete this customer? This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-100 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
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

export default CustomerManagement;