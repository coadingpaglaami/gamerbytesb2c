'use client'

import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit, FiTrash2, FiEye, FiSearch, FiFilter, FiCalendar } from 'react-icons/fi';
import { getTokens } from "@/utils/cookies";
import { BASE_API_URL } from "@/utils/static";
import { useAdminNotification } from '@/context/AdminNotificationContext';

export default function CouponManagement() {
    const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [editingCoupon, setEditingCoupon] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalCount: 0,
        hasNext: false,
        hasPrevious: false
    });

    // Form state
    const [formData, setFormData] = useState({
        code: '',
        description: '',
        discount_type: 'percentage',
        discount_value: '',
        active: true,
        valid_from: '',
        valid_to: '',
        products: [],
        categories: []
    });

    // Product/Category selection state
    const [availableProducts, setAvailableProducts] = useState([]);
    const [availableCategories, setAvailableCategories] = useState([]);
    const [productSearchTerm, setProductSearchTerm] = useState('');
    const [categorySearchTerm, setCategorySearchTerm] = useState('');
    const [selectionType, setSelectionType] = useState('products'); // 'products' or 'categories'

    const { showMessage } = useAdminNotification()

    useEffect(() => {
        fetchCoupons();
        fetchProductsAndCategories();
    }, [pagination.currentPage]);

    const fetchProductsAndCategories = async () => {
        try {
            const { access_token } = getTokens();

            // Fetch products
            const productsResponse = await fetch(`${BASE_API_URL}api/products/search/?q=${productSearchTerm}`, {
                headers: {
                    'Authorization': `Bearer ${access_token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (productsResponse.ok) {
                const productsData = await productsResponse.json();
                setAvailableProducts(Array.isArray(productsData.results) ? productsData.results : []);
            }

            // Fetch categories
            const categoriesResponse = await fetch(`${BASE_API_URL}api/admin/categories/`, {
                headers: {
                    'Authorization': `Bearer ${access_token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (categoriesResponse.ok) {
                const categoriesData = await categoriesResponse.json();
                setAvailableCategories(Array.isArray(categoriesData) ? categoriesData : []);
            }
        } catch (err) {
            console.error("Can't get products and categories:", err);
        }
    };

    const fetchCoupons = async (page = pagination.currentPage) => {
        setLoading(true);
        try {
            const { access_token } = getTokens();
            const response = await fetch(`${BASE_API_URL}api/admin/coupons/?page=${page}`, {
                headers: {
                    'Authorization': `Bearer ${access_token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error("Can't get coupons");
            }

            const data = await response.json();
            setCoupons(Array.isArray(data.results) ? data.results : []);
            setPagination({
                currentPage: page,
                totalCount: data.count || 0,
                hasNext: !!data.next,
                hasPrevious: !!data.previous
            });
        } catch (err) {
            showMessage('error', err.message || 'An error occurred while fetching coupons');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
        const { access_token } = getTokens();
        const url = editingCoupon
            ? `${BASE_API_URL}api/admin/coupons/${editingCoupon.id}/`
            : `${BASE_API_URL}api/admin/coupons/`;

        const method = editingCoupon ? 'PATCH' : 'POST';

        // Convert datetime-local format to ISO 8601 with Bangladesh timezone
        const formatDateTimeWithTimezone = (dateTimeString) => {
            if (!dateTimeString) return null;
            // Append seconds and Bangladesh timezone offset (+06:00)
            return `${dateTimeString}:00+06:00`;
        };

        // Prepare data with formatted dates
        const submissionData = {
            ...formData,
            valid_from: formatDateTimeWithTimezone(formData.valid_from),
            valid_to: formatDateTimeWithTimezone(formData.valid_to)
        };

        const response = await fetch(url, {
            method,
            headers: {
                'Authorization': `Bearer ${access_token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(submissionData)
        });

        if (!response.ok) {
            throw new Error('Failed to save coupon');
        }

        const savedCoupon = await response.json();

        await fetchCoupons(pagination.currentPage);

        resetForm();
        setShowModal(false);
    } catch (err) {
        showMessage('error', err.message || 'An error occurred while fetching coupons');

    } finally {
        setLoading(false);
    }
};

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this coupon?')) return;

        setLoading(true);
        try {
            const { access_token } = getTokens();
            const response = await fetch(`${BASE_API_URL}api/admin/coupons/${id}/`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${access_token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Failed to delete coupon');
            }

            setCoupons(prev => prev.filter(c => c.id !== id));

            // If current page becomes empty and it's not page 1, go to previous page
            if (coupons.length === 1 && pagination.currentPage > 1) {
                const newPage = pagination.currentPage - 1;
                setPagination(prev => ({ ...prev, currentPage: newPage }));
                await fetchCoupons(newPage);
            } else {
                // Refresh current page to update pagination info
                await fetchCoupons(pagination.currentPage);
            }
        } catch (err) {
            showMessage('error', err.message || 'An error occurred while fetching coupons');

        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (coupon) => {
        setEditingCoupon(coupon);
        setFormData({
            code: coupon.code,
            description: coupon.description,
            discount_type: coupon.discount_type,
            discount_value: coupon.discount_value.toString(),
            active: coupon.active,
            valid_from: formatDateForInput(coupon.valid_from),
            valid_to: formatDateForInput(coupon.valid_to),
            products: coupon.products || [],
            categories: coupon.categories || []
        });
        setShowModal(true);
    };

    const resetForm = () => {
        setEditingCoupon(null);
        setFormData({
            code: '',
            description: '',
            discount_type: 'percentage',
            discount_value: '',
            active: true,
            valid_from: '',
            valid_to: '',
            products: [],
            categories: []
        });
        setSelectionType('products');
        setProductSearchTerm('');
        setCategorySearchTerm('');
    };

    // Selection helper functions
    const handleSelectAll = () => {
        if (selectionType === 'products') {
            setFormData(prev => ({ ...prev, products: ['*'] }));
        } else {
            setFormData(prev => ({ ...prev, categories: ['*'] }));
        }
    };

    const handleDeselectAll = () => {
        if (selectionType === 'products') {
            setFormData(prev => ({ ...prev, products: [] }));
        } else {
            setFormData(prev => ({ ...prev, categories: [] }));
        }
    };

    const handleItemToggle = (itemId) => {
        if (selectionType === 'products') {
            setFormData(prev => {
                const currentProducts = prev.products.includes('*') ? [] : prev.products;
                const isSelected = currentProducts.includes(itemId);
                return {
                    ...prev,
                    products: isSelected
                        ? currentProducts.filter(id => id !== itemId)
                        : [...currentProducts, itemId]
                };
            });
        } else {
            setFormData(prev => {
                const currentCategories = prev.categories.includes('*') ? [] : prev.categories;
                const isSelected = currentCategories.includes(itemId);
                return {
                    ...prev,
                    categories: isSelected
                        ? currentCategories.filter(id => id !== itemId)
                        : [...currentCategories, itemId]
                };
            });
        }
    };

    // Filter functions
    const getFilteredProducts = () => {
        return availableProducts.filter(product =>
            product.title.toLowerCase().includes(productSearchTerm.toLowerCase()) ||
            product.product_code?.toLowerCase().includes(productSearchTerm.toLowerCase())
        );
    };

    const getFilteredCategories = () => {
        return availableCategories.filter(category =>
            category.name.toLowerCase().includes(categorySearchTerm.toLowerCase())
        );
    };

    const formatDateForInput = (dateString) => {
        if (!dateString) return '';
        return new Date(dateString).toISOString().slice(0, 16);
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    useEffect(()=>{
        fetchProductsAndCategories();
    },[productSearchTerm])

    const filteredCoupons = coupons.filter(coupon => {
        const matchesSearch = coupon.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
            coupon.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' ||
            (statusFilter === 'active' && coupon.active) ||
            (statusFilter === 'inactive' && !coupon.active);
        return matchesSearch && matchesStatus;
    });

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage !== pagination.currentPage) {
            setPagination(prev => ({ ...prev, currentPage: newPage }));
        }
    };

    const totalPages = Math.ceil(pagination.totalCount / 10); // Assuming 10 items per page

    return (
        <div className="text-white">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h4 className="text-2xl font-bold">Coupon Management</h4>
                    <p className="text-gray-400">Manage discount coupons and promotional codes</p>
                </div>
                <button
                    onClick={() => {
                        resetForm();
                        setShowModal(true);
                    }}
                    className="flex items-center gap-2 bg-primary hover:bg-primary-dark px-4 py-2 rounded-lg transition-colors"
                >
                    <FiPlus size={20} />
                    Add Coupon
                </button>
            </div>



            {/* Coupons Table */}
            <div className="bg-gray-800 rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-700">
                            <tr>
                                <th className="text-left p-4">Code</th>
                                <th className="text-left p-4">Description</th>
                                <th className="text-left p-4">Type</th>
                                <th className="text-left p-4">Value</th>
                                <th className="text-left p-4">Status</th>
                                <th className="text-left p-4">Valid Period</th>
                                <th className="text-left p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="7" className="text-center p-8">
                                        <div className="flex items-center justify-center">
                                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                                            <span className="ml-2">Loading...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : filteredCoupons.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="text-center p-8 text-gray-400">
                                        No coupons found
                                    </td>
                                </tr>
                            ) : (
                                filteredCoupons.map((coupon) => (
                                    <tr key={coupon.id} className="border-t border-gray-700 hover:bg-gray-750">
                                        <td className="p-4">
                                            <span className="font-mono font-semibold text-primary">{coupon.code}</span>
                                        </td>
                                        <td className="p-4">
                                            <span className="text-sm">{coupon.description}</span>
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded-full text-xs ${coupon.discount_type === 'percentage'
                                                ? 'bg-purple-600/20 text-purple-400'
                                                : 'bg-yellow-600/20 text-yellow-400'
                                                }`}>
                                                {coupon.discount_type === 'percentage' ? 'Percentage' : 'Fixed Amount'}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className="font-semibold">
                                                {coupon.discount_type === 'percentage'
                                                    ? `${coupon.discount_value}%`
                                                    : `$${coupon.discount_value}`}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded-full text-xs ${coupon.active
                                                ? 'bg-green-600/20 text-green-400'
                                                : 'bg-red-600/20 text-red-400'
                                                }`}>
                                                {coupon.active ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <div className="text-sm">
                                                <div>{formatDate(coupon.valid_from)}</div>
                                                <div className="text-gray-400">to {formatDate(coupon.valid_to)}</div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => handleEdit(coupon)}
                                                    className="p-2 text-blue-400 hover:bg-blue-600/20 rounded-lg transition-colors"
                                                >
                                                    <FiEdit size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(coupon.id)}
                                                    className="p-2 text-red-400 hover:bg-red-600/20 rounded-lg transition-colors"
                                                >
                                                    <FiTrash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="bg-gray-800 px-6 py-4 flex items-center justify-between border-t border-gray-700">
                    <div className="flex items-center text-sm text-gray-400">
                        <span>
                            Showing {coupons.length > 0 ? ((pagination.currentPage - 1) * 10) + 1 : 0} to{' '}
                            {Math.min(pagination.currentPage * 10, pagination.totalCount)} of{' '}
                            {pagination.totalCount} results
                        </span>
                    </div>

                    <div className="flex items-center space-x-2">
                        <button
                            onClick={() => handlePageChange(pagination.currentPage - 1)}
                            disabled={!pagination.hasPrevious}
                            className="px-3 py-1 text-sm border border-gray-600 rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>

                        <div className="flex items-center space-x-1">
                            {/* Show page numbers */}
                            {Array.from({ length: Math.min(5, totalPages) }, (_, index) => {
                                let pageNum;
                                if (totalPages <= 5) {
                                    pageNum = index + 1;
                                } else if (pagination.currentPage <= 3) {
                                    pageNum = index + 1;
                                } else if (pagination.currentPage >= totalPages - 2) {
                                    pageNum = totalPages - 4 + index;
                                } else {
                                    pageNum = pagination.currentPage - 2 + index;
                                }

                                return (
                                    <button
                                        key={pageNum}
                                        onClick={() => handlePageChange(pageNum)}
                                        className={`px-3 py-1 text-sm border rounded ${pagination.currentPage === pageNum
                                            ? 'bg-primary border-primary text-white'
                                            : 'border-gray-600 hover:bg-gray-700'
                                            }`}
                                    >
                                        {pageNum}
                                    </button>
                                );
                            })}
                        </div>

                        <button
                            onClick={() => handlePageChange(pagination.currentPage + 1)}
                            disabled={!pagination.hasNext}
                            className="px-3 py-1 text-sm border border-gray-600 rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-[black]/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-bold mb-4">
                            {editingCoupon ? 'Edit Coupon' : 'Add New Coupon'}
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Coupon Code</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.code}
                                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:border-primary"
                                    placeholder="e.g., WELCOME20"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea
                                    required
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:border-primary"
                                    rows="3"
                                    placeholder="Describe the coupon offer"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Discount Type</label>
                                    <select
                                        value={formData.discount_type}
                                        onChange={(e) => setFormData({ ...formData, discount_type: e.target.value })}
                                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:border-primary"
                                    >
                                        <option value="percentage">Percentage</option>
                                        <option value="fixed">Fixed Amount</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Value {formData.discount_type === 'percentage' ? '(%)' : '($)'}
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        min="0"
                                        step={formData.discount_type === 'percentage' ? '1' : '0.01'}
                                        value={formData.discount_value}
                                        onChange={(e) => setFormData({ ...formData, discount_value: e.target.value })}
                                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:border-primary"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Valid From</label>
                                    <input
                                        type="datetime-local"
                                        required
                                        value={formData.valid_from}
                                        onChange={(e) => setFormData({ ...formData, valid_from: e.target.value })}
                                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:border-primary"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Valid To</label>
                                    <input
                                        type="datetime-local"
                                        required
                                        value={formData.valid_to}
                                        onChange={(e) => setFormData({ ...formData, valid_to: e.target.value })}
                                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:border-primary"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="active"
                                    checked={formData.active}
                                    onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                                    className="mr-2"
                                />
                                <label htmlFor="active" className="text-sm">Active</label>
                            </div>

                            {/* Selection Type */}
                            <div>
                                <label className="block text-sm font-medium mb-2">Apply To</label>
                                <div className="flex gap-4">
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            value="products"
                                            checked={selectionType === 'products'}
                                            onChange={(e) => setSelectionType(e.target.value)}
                                            className="mr-2"
                                        />
                                        <span className="text-sm">Specific Products</span>
                                    </label>
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            value="categories"
                                            checked={selectionType === 'categories'}
                                            onChange={(e) => setSelectionType(e.target.value)}
                                            className="mr-2"
                                        />
                                        <span className="text-sm">Categories</span>
                                    </label>
                                </div>
                            </div>

                            {/* Product/Category Selection */}
                            {selectionType === 'products' ? (
                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="block text-sm font-medium">Select Products</label>
                                        <div className="flex gap-2">
                                            <button
                                                type="button"
                                                onClick={handleSelectAll}
                                                className="text-xs px-2 py-1 bg-primary/20 text-white rounded"
                                            >
                                                Select All
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handleDeselectAll}
                                                className="text-xs px-2 py-1 bg-gray-600 text-white rounded"
                                            >
                                                Clear
                                            </button>
                                        </div>
                                    </div>

                                    <div className="relative mb-2">
                                        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                                        <input
                                            type="text"
                                            placeholder="Search products..."
                                            value={productSearchTerm}
                                            onChange={(e) => setProductSearchTerm(e.target.value)}
                                            className="w-full pl-8 pr-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm focus:outline-none focus:border-primary"
                                        />
                                    </div>

                                    <div className="max-h-40 overflow-y-auto border border-gray-600 rounded bg-gray-700">
                                        {formData.products.includes('*') ? (
                                            <div className="p-3 text-sm bg-primary/20 text-primary">
                                                All products selected
                                            </div>
                                        ) : (
                                            availableProducts.length === 0 ? (
                                                <div className="p-3 text-sm text-gray-400">
                                                    No products found
                                                </div>
                                            ) : (
                                                availableProducts.map((product) => (
                                                    <div key={product.id} className="flex items-center p-2 hover:bg-gray-600">
                                                        <input
                                                            type="checkbox"
                                                            id={`product-${product.id}`}
                                                            checked={formData.products.includes(product.id)}
                                                            onChange={() => handleItemToggle(product.id)}
                                                            className="mr-2"
                                                        />
                                                        <label htmlFor={`product-${product.id}`} className="text-sm cursor-pointer flex-1">
                                                            {product.title} {product.product_code && `(${product.product_code})`}
                                                        </label>
                                                    </div>
                                                ))
                                            )
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="block text-sm font-medium">Select Categories</label>
                                        <div className="flex gap-2">
                                            <button
                                                type="button"
                                                onClick={handleSelectAll}
                                                className="text-xs px-2 py-1 bg-primary/20 text-primary rounded"
                                            >
                                                Select All
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handleDeselectAll}
                                                className="text-xs px-2 py-1 bg-gray-600 text-white rounded"
                                            >
                                                Clear
                                            </button>
                                        </div>
                                    </div>

                                    <div className="relative mb-2">
                                        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                                        <input
                                            type="text"
                                            placeholder="Search categories..."
                                            value={categorySearchTerm}
                                            onChange={(e) => setCategorySearchTerm(e.target.value)}
                                            className="w-full pl-8 pr-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm focus:outline-none focus:border-primary"
                                        />
                                    </div>

                                    <div className="max-h-40 overflow-y-auto border border-gray-600 rounded bg-gray-700">
                                        {formData.categories.includes('*') ? (
                                            <div className="p-3 text-sm bg-primary/20 text-primary">
                                                All categories selected
                                            </div>
                                        ) : (
                                            getFilteredCategories().length === 0 ? (
                                                <div className="p-3 text-sm text-gray-400">
                                                    No categories found
                                                </div>
                                            ) : (
                                                getFilteredCategories().map((category) => (
                                                    <div key={category.id} className="flex items-center p-2 hover:bg-gray-600">
                                                        <input
                                                            type="checkbox"
                                                            id={`category-${category.id}`}
                                                            checked={formData.categories.includes(category.id)}
                                                            onChange={() => handleItemToggle(category.id)}
                                                            className="mr-2"
                                                        />
                                                        <label htmlFor={`category-${category.id}`} className="text-sm cursor-pointer flex-1">
                                                            {category.name}
                                                        </label>
                                                    </div>
                                                ))
                                            )
                                        )}
                                    </div>
                                </div>
                            )}

                            <div className="flex justify-end gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 border border-gray-600 rounded hover:bg-gray-700 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="px-4 py-2 bg-primary hover:bg-primary-dark rounded transition-colors disabled:opacity-50"
                                >
                                    {loading ? 'Saving...' : editingCoupon ? 'Update' : 'Create'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}