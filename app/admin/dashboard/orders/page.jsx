'use client'

import React, { useState } from 'react';
import { FiSearch, FiChevronLeft, FiChevronRight, FiTrash2, FiFilter } from 'react-icons/fi';


const CustomerManagement = () => {
  // Sample customer data
  const [customers, setCustomers] = useState([
    {
      id: '15',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      quantity: 2,
      orderId: 'ORD12345',
      date: '2023-10-01',
      amount: 150.00,
      status: 'Completed',
      name: 'John Doe',
      email: 'john@example.com',
      address: '123 Main St, New York, NY',
    },
    {
      id: '14',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      quantity: 2,
      orderId: 'ORD12345',
      date: '2023-10-01',
      amount: 150.00,
      status: 'Completed',
      name: 'John Doe',
      email: 'john@example.com',
      address: '123 Main St, New York, NY',
    },
    {
      id: '13',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      quantity: 2,
      orderId: 'ORD12345',
      date: '2023-10-01',
      amount: 150.00,
      status: 'Completed',
      name: 'John Doe',
      email: 'john@example.com',
      address: '123 Main St, New York, NY',
    },
    {
      id: '12',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      quantity: 2,
      orderId: 'ORD12345',
      date: '2023-10-01',
      amount: 150.00,
      status: 'Completed',
      name: 'John Doe',
      email: 'john@example.com',
      address: '123 Main St, New York, NY',
    },
    {
      id: '11',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      quantity: 2,
      orderId: 'ORD12345',
      date: '2023-10-01',
      amount: 150.00,
      status: 'Completed',
      name: 'John Doe',
      email: 'john@example.com',
      address: '123 Main St, New York, NY',
    },
    {
      id: '10',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      quantity: 2,
      orderId: 'ORD12345',
      date: '2023-10-01',
      amount: 150.00,
      status: 'Completed',
      name: 'John Doe',
      email: 'john@example.com',
      address: '123 Main St, New York, NY',
    }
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
    <div className="container mx-auto px-4 py-8">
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
            <option value="all">All Orders</option>
            <option value="high">Delivered</option>
            <option value="medium">Pending</option>
            <option value="low">Rejected</option>
          </select>
        </div>
      </div>

      {/* Customers Table */}
      <div className="overflow-x-auto rounded-lg shadow hide-scrollbar">
        <table className="min-w-full divide-y divide-gray-200 ">
          <thead>
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Customer
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Order ID
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Amount
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Quantity
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Address
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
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
                    {customer.orderId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {customer.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${customer.amount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {customer.quantity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${customer.status}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${customer.address}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${customer.email}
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
      <div className="flex flex-col md:flex-row justify-between items-center mt-4">
        <div className="mb-4 md:mb-0">
          <p className="!text-sm text-gray-400">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
            {Math.min(currentPage * itemsPerPage, filteredCustomers.length)} of{' '}
            {filteredCustomers.length} entries
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className={`p-2 rounded-lg ${currentPage === 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-gray-200 hover:bg-gray-300'}`}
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
                className={`w-10 h-10 rounded-lg ${currentPage === pageNum ? 'bg-primary text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className={`p-2 rounded-lg ${currentPage === totalPages ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-gray-200 hover:bg-gray-300'}`}
          >
            <FiChevronRight />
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