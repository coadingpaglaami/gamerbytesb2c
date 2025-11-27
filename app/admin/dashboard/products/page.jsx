'use client'

import React, { useRef, useState, useEffect } from 'react';
import { FiUpload, FiPlus, FiSearch, FiFilter, FiDownload, FiX, FiImage } from 'react-icons/fi';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { getTokens } from '@/utils/cookies';
import { BASE_API_URL } from '@/utils/static';
import { useAdminNotification } from '@/context/AdminNotificationContext';

export default function ProductManagementPage() {
  const [activeTab, setActiveTab] = useState('products');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [file, setFile] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [previewImages, setPreviewImages] = useState([]);
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);

  // New state variables for backend integration
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [bulkUploadFile, setBulkUploadFile] = useState(null);
  const [bulkDeleteIDs, setBulkDeleteIDs] = useState([]);
  const [productCount, setProductCount] = useState(0);
  const [bulkDeleteLoading, setBulkDeleteLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [totalPages, setTotalPages] = useState(1);
  const [currentColor, setCurrentColor] = useState('#3B82F6');
  const [showNewCategoryInput, setShowNewCategoryInput] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const categoryButtonRef = useRef(null);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [deletingCategory, setDeletingCategory] = useState(false);
  const { showMessage } = useAdminNotification()

  // Product form state
  const [productData, setProductData] = useState({
    title: '',
    category: '',
    code: '',
    price: 0,
    discount: 0,
    status: 'active',
    stock: 0,
    colors: [],
    description: '',
    productType: 'regular',
    dealPrice: 0,
    regularPriceAfterDeal: 0,
    dealStart: "",
    dealEnd: ""
  });

  const [newCategoryIconFile, setNewCategoryIconFile] = useState(null);
  const [newCategoryIconPreview, setNewCategoryIconPreview] = useState('');

  const handleIconUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        showMessage("error", 'File size must be less than 2MB');
        return;
      }

      setNewCategoryIconFile(file);
      setNewCategoryIconPreview(URL.createObjectURL(file));
    }
  };

  // Fetch products
  const getProducts = async (page = 1) => {
    setLoading(true);
    try {
      let url = `${BASE_API_URL}api/admin/products/filter/?page=${page}`;

      if (searchQuery) {
        url += `&q=${encodeURIComponent(searchQuery)}`;
      }
      if (selectedCategory) {
        url += `&category=${selectedCategory}`;
      }
      if (selectedStatus) {
        url += `&status=${selectedStatus}`;
      }

      const res = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getTokens().access_token}`
        }
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      if (data?.results?.length > 0) {
        setProducts(data.results);
        setProductCount(data.count || 0);
        setTotalPages(Math.ceil(data.count / 10));
      } else {
        setProducts([]);
        setProductCount(0);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories
  const getCategories = async () => {
    try {
      const res = await fetch(`${BASE_API_URL}api/admin/categories/`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getTokens().access_token}`
        }
      });
      const data = await res.json();
      if (data?.length > 0) {
        setCategories(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Handle category deletion
  const handleDeleteCategory = async (categoryId, e) => {
    e.stopPropagation();
    
    if (!confirm("Are you sure you want to delete this category? Products with this category will need to be reassigned.")) {
      return;
    }

    setDeletingCategory(true);
    try {
      const response = await fetch(`${BASE_API_URL}api/admin/categories/${categoryId}/`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${getTokens().access_token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete category");
      }

      setCategories((prev) => prev.filter((cat) => cat.id !== categoryId));

      if (productData.category === categoryId) {
        setProductData({ ...productData, category: '' });
      }

      showMessage("success", "Category deleted successfully");
    } catch (error) {
      console.error("Error deleting category:", error);
      showMessage("error", "Failed to delete category");
    } finally {
      setDeletingCategory(false);
    }
  };

  // Handle product deletion
  const handleDeleteProduct = async (productId) => {
    if (!confirm('Are you sure you want to delete this product?')) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${BASE_API_URL}api/admin/products/${productId}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${getTokens().access_token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to delete product');
      }

      setProducts(prev => prev.filter(product => product.id !== productId));
      showMessage("success", 'Product deleted successfully');
    } catch (error) {
      console.error('Error deleting product:', error);
      showMessage("error", 'Failed to delete product');
    } finally {
      setLoading(false);
    }
  };

  // Handle bulk delete
  const handleBulkDelete = async () => {
    if (bulkDeleteIDs.length === 0) {
      showMessage("error", 'Please select products to delete');
      return;
    }

    if (!confirm(`Are you sure you want to delete ${bulkDeleteIDs.length} products?`)) {
      return;
    }

    setBulkDeleteLoading(true);
    try {
      const response = await fetch(`${BASE_API_URL}api/admin/products/bulk-delete/`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getTokens().access_token}`
        },
        body: JSON.stringify({ ids: bulkDeleteIDs })
      });

      if (!response.ok) {
        throw new Error('Failed to delete products');
      }

      setProducts(prev => prev.filter(product => !bulkDeleteIDs.includes(product.id)));
      setBulkDeleteIDs([]);
      showMessage("success", 'Products deleted successfully');
    } catch (error) {
      console.error('Error deleting products:', error);
      showMessage("error", 'Failed to delete products');
    } finally {
      setBulkDeleteLoading(false);
    }
  };

  // Handle product editing
  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setIsEditing(true);
    setShowAddProduct(true);

    setProductData({
      title: product.title,
      code: product.product_code,
      category: product.category,
      colors: product.colors || [],
      stock: product.available_stock,
      status: product.status,
      price: parseFloat(product.price),
      description: product.description,
      discount: product.discount,
      productType: product.limited_deal_price ? 'limitedDeal' : "regular",
      dealPrice: product.limited_deal_price,
      regularPriceAfterDeal: product.price,
      dealStart: product.limited_deal_start,
      dealEnd: product.limited_deal_end,
      in_wishlist: product.in_wishlist
    });

    if (product.images && product.images.length > 0) {
      setPreviewImages(product.images.map(img => ({
        preview: img,
        name: img.split('/').pop()
      })));
    }
  };

  // Handle bulk upload
  const handleBulkUpload = async () => {
    if (!bulkUploadFile) {
      showMessage("error", 'Please select a file to upload');
      return;
    }

    setBulkDeleteLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', bulkUploadFile);

      const response = await fetch(`${BASE_API_URL}api/admin/products/bulk_upload/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${getTokens().access_token}`
        },
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to upload file');
      }

      showMessage("success", 'File uploaded successfully');
      setBulkUploadFile(null);
      getProducts();
    } catch (error) {
      console.error('Error uploading file:', error);
      showMessage("success", error.message || 'Failed to upload file');
    } finally {
      setBulkDeleteLoading(false);
    }
  };

  // Handle search
  const handleSearch = async (e) => {
    e.preventDefault();
    setCurrentPage(1);
    getProducts(1);
  };

  // Handle color operations
  const handleAddColor = () => {
    if (!currentColor) return;
    if (productData.colors.includes(currentColor)) {
      showMessage("error", 'This color is already selected');
      return;
    }

    setProductData(prev => ({
      ...prev,
      colors: [...prev.colors, currentColor]
    }));
  };

  const handleRemoveColor = (index) => {
    setProductData(prev => ({
      ...prev,
      colors: prev.colors.filter((_, i) => i !== index)
    }));
  };

  // Handle category creation
  const handleCreateCategory = async () => {
    if (!newCategoryName.trim() || !newCategoryIconFile) {
      showMessage("error", 'Please enter a category name and upload an icon');
      return;
    }

    const formData = new FormData()
    formData.append("name", newCategoryName.trim())
    formData.append("icon", newCategoryIconFile)

    try {
      const response = await fetch(`${BASE_API_URL}api/admin/categories/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${getTokens().access_token}`
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error('Failed to create category');
      }

      const newCategory = await response.json();
      setCategories(prev => [...prev, newCategory.category]);
      setProductData(prev => ({ ...prev, category: newCategory.id }));
      setNewCategoryName('');
      setNewCategoryIconFile(null);
      setNewCategoryIconPreview('');
      setShowNewCategoryInput(false);
      showMessage("success", 'Category created successfully');
    } catch (error) {
      console.error('Error creating category:', error);
      showMessage("error", 'Failed to create category');
    }
  };

  // Handle product creation/update
  const handleAddProduct = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('title', productData.title.trim());
      formData.append('category', productData.category);
      formData.append('price', productData.price || productData.regularPriceAfterDeal);
      formData.append('discount', productData.discount || 0);
      formData.append('available_stock', productData.stock);
      formData.append('status', productData.status);
      formData.append('description', productData.description.trim());

      if (productData.colors && productData.colors.length > 0) {
        formData.append('colors', JSON.stringify(productData.colors));
      }

      if (productData.productType === 'limitedDeal') {
        formData.append('limited_deal_price', productData.dealPrice);
        formData.append('limited_deal_start', productData.dealStart);
        formData.append('limited_deal_end', productData.dealEnd);
      }

      if (previewImages && previewImages.length > 0) {
        previewImages.forEach((img) => {
          if (img.file) {
            formData.append('images_upload', img.file);
          }
        });
      }

      const url = isEditing
        ? `${BASE_API_URL}api/admin/products/${editingProduct.id}/`
        : `${BASE_API_URL}api/admin/products/`;

      const method = isEditing ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        headers: {
          'Authorization': `Bearer ${getTokens().access_token}`
        },
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        
        if (typeof errorData === 'object' && errorData !== null) {
          const errorFields = Object.keys(errorData);
          if (errorFields.length > 0) {
            const firstErrorField = errorFields[0];
            const errorMessage = errorData[firstErrorField]?.[0] || `Validation error for ${firstErrorField}`;
            
            const fieldNameMap = {
              'title': 'Product Title',
              'category': 'Category',
              'price': 'Price',
              'available_stock': 'Stock Quantity',
              'status': 'Status',
              'description': 'Description',
              'limited_deal_price': 'Deal Price',
              'regular_price_after_deal': 'Regular Price After Deal',
              'limited_deal_start': 'Deal Start Time',
              'limited_deal_end': 'Deal End Time',
              'images_upload': 'Product Images',
              'colors': 'Colors'
            };
            
            const friendlyFieldName = fieldNameMap[firstErrorField] || firstErrorField;
            const userFriendlyMessage = `${friendlyFieldName}: ${errorMessage}`;
            
            throw new Error(userFriendlyMessage);
          }
        }
        
        throw new Error(errorData.message || `Failed to ${isEditing ? 'update' : 'add'} product`);
      }

      showMessage("success", `Product ${isEditing ? 'updated' : 'added'} successfully`);
      getProducts();
      closeBottomSheet();
    } catch (error) {
      console.error(`Error ${isEditing ? 'updating' : 'adding'} product:`, error);
      showMessage("error", error.message || `Failed to ${isEditing ? 'update' : 'add'} product`);
    } finally {
      setLoading(false);
    }
  };

  // Close bottom sheet and reset form
  const closeBottomSheet = () => {
    setShowAddProduct(false);
    setIsEditing(false);
    setEditingProduct(null);
    setPreviewImages([]);
    setProductData({
      title: '',
      category: '',
      code: '',
      price: 0,
      discount: 0,
      status: 'active',
      stock: 0,
      colors: [],
      description: '',
      productType: 'regular',
      dealPrice: 0,
      regularPriceAfterDeal: 0,
      dealStart: "",
      dealEnd: ""
    });
  };

  // Handle file changes
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setBulkUploadFile(selectedFile);
    }
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setPreviewImages(prev => [
            ...prev,
            {
              file: file,
              preview: e.target.result,
              name: file.name
            }
          ]);
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const removeImage = (index) => {
    setPreviewImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && (droppedFile.type === 'text/csv' ||
      droppedFile.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')) {
      setBulkUploadFile(droppedFile);
    }
  };

  const handleImageDrop = (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setPreviewImages(prev => [
            ...prev,
            {
              file: file,
              preview: e.target.result,
              name: file.name
            }
          ]);
        };
        reader.readAsDataURL(file);
      }
    });
  };

  useEffect(() => {
    getCategories();
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setCurrentPage(1);
      getProducts(1);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, selectedCategory, selectedStatus]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (categoryButtonRef.current && !categoryButtonRef.current.contains(event.target)) {
        setShowCategoryDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      getProducts(page);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto p-4 sm:p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-4">
          <h5 className="text-2xl font-bold text-gray-100">Product Management</h5>
          <button
            onClick={() => {
              setShowAddProduct(true);
              setIsEditing(false);
              setEditingProduct(null);
              setProductData({
                title: '',
                category: '',
                code: '',
                price: 0,
                discount: 0,
                status: 'active',
                stock: 0,
                colors: [],
                description: '',
                productType: 'regular',
                dealPrice: 0,
                regularPriceAfterDeal: 0,
                dealStart: "",
                dealEnd: ""
              });
              setPreviewImages([]);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-[#41E3E6] text-gray-900 rounded-md hover:bg-[#38c9cc] transition w-full sm:w-auto justify-center"
          >
            <FiPlus /> Add Product
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-700 mb-6 overflow-x-auto">
          <button
            className="px-4 py-2 font-medium whitespace-nowrap text-[#41E3E6] border-b-2 border-[#41E3E6]"
            onClick={() => setActiveTab('products')}
          >
            Products
          </button>
        </div>

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-4 sm:p-6">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <FiSearch className="absolute left-3 top-3 text-gray-400" />
                <form onSubmit={handleSearch}>
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
                  />
                </form>
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
              <button
                onClick={() => getProducts(1)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 hover:bg-gray-600 transition"
              >
                <FiFilter /> Apply
              </button>
            </div>

            <div className="flex mb-4 justify-between items-center">
              <h6 className="text-gray-300">Total products - {productCount}</h6>
              {bulkDeleteIDs.length > 0 && (
                <button
                  onClick={handleBulkDelete}
                  disabled={bulkDeleteLoading}
                  className="bg-red-500 text-white p-2 rounded-lg disabled:opacity-50"
                >
                  {bulkDeleteLoading ? 'Deleting...' : `Delete Selected (${bulkDeleteIDs.length})`}
                </button>
              )}
            </div>

            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#41E3E6] mx-auto"></div>
                <p className="text-gray-400 mt-2">Loading products...</p>
              </div>
            ) : (
              <>
                {/* Products Table - Desktop */}
                <div className="hidden sm:block overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-700">
                    <thead className="bg-gray-750">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              className="h-4 w-4 mr-2 rounded border-gray-600 bg-gray-700 text-[#41E3E6] focus:ring-[#41E3E6] focus:ring-offset-gray-800 transition cursor-pointer"
                              checked={products.length > 0 && bulkDeleteIDs.length === products.length}
                              ref={input => {
                                if (input) {
                                  input.indeterminate = bulkDeleteIDs.length > 0 && bulkDeleteIDs.length < products.length;
                                }
                              }}
                              onChange={() => {
                                if (bulkDeleteIDs.length === products.length) {
                                  setBulkDeleteIDs([]);
                                } else {
                                  setBulkDeleteIDs(products.map(p => p.id));
                                }
                              }}
                            />
                            <span>Product</span>
                          </div>
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Code</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Category</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Stock</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Price</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-gray-800 divide-y divide-gray-700">
                      {products.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="px-6 py-4 text-center text-gray-300">
                            No products found
                          </td>
                        </tr>
                      ) : (
                        products.map((product) => (
                          <tr key={product.id}>
                            <td className="px-6 py-4 flex items-center whitespace-nowrap text-gray-200">
                              <input
                                type="checkbox"
                                className="h-4 w-4 mr-2 rounded border-gray-600 bg-gray-700 text-[#41E3E6] focus:ring-[#41E3E6] focus:ring-offset-gray-800 transition cursor-pointer"
                                checked={bulkDeleteIDs.includes(product.id)}
                                onChange={() => {
                                  setBulkDeleteIDs(prev =>
                                    prev.includes(product.id)
                                      ? prev.filter(id => id !== product.id)
                                      : [...prev, product.id]
                                  );
                                }}
                              />
                              {product.title}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-400">{product.product_code}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-400">
                              {product.category_detail?.name || 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-400">{product.available_stock}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-200">
                              ${parseFloat(product.price).toFixed(2)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-200">
                              {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <button
                                onClick={() => handleEditProduct(product)}
                                className="text-[#41E3E6] hover:text-[#38c9cc] mr-3"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-400 hover:text-red-300"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Products Cards - Mobile */}
                <div className="sm:hidden space-y-4">
                  {products.length === 0 ? (
                    <div className="text-center py-8 text-gray-300">No products found</div>
                  ) : (
                    products.map((product) => (
                      <div key={product.id} className="bg-gray-700 p-4 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-gray-200 font-medium">{product.title}</h3>
                          <span className="text-gray-200 font-semibold">${parseFloat(product.price).toFixed(2)}</span>
                        </div>
                        <div className="text-sm text-gray-400 space-y-1">
                          <p>Code: {product.product_code}</p>
                          <p>Category: {product.category_detail?.name || 'N/A'}</p>
                          <p>Stock: {product.available_stock}</p>
                          <p>Status: {product.status.charAt(0).toUpperCase() + product.status.slice(1)}</p>
                        </div>
                        <div className="flex justify-end gap-2 mt-3">
                          <button
                            onClick={() => handleEditProduct(product)}
                            className="text-[#41E3E6] hover:text-[#38c9cc] text-sm"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="text-red-400 hover:text-red-300 text-sm"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4">
              <div className="text-sm text-gray-400">
                Showing <span className="font-medium">{(currentPage - 1) * 10 + 1}</span> to <span className="font-medium">{Math.min(currentPage * 10, productCount)}</span> of <span className="font-medium">{productCount}</span> products
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-3 py-1 bg-gray-700 rounded-md text-gray-300 disabled:opacity-50 text-sm"
                >
                  Previous
                </button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }

                  if (pageNum > 0 && pageNum <= totalPages) {
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`px-3 py-1 rounded-md text-sm ${currentPage === pageNum ? 'bg-[#41E3E6] text-gray-900' : 'bg-gray-700 text-gray-300'}`}
                      >
                        {pageNum}
                      </button>
                    );
                  }
                  return null;
                })}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 bg-gray-700 rounded-md text-gray-300 disabled:opacity-50 text-sm"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Product Dialog */}
      {showAddProduct && (
        <Dialog.Root open={showAddProduct} onOpenChange={closeBottomSheet}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-[black]/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 z-50" />

            <Dialog.Content className="fixed admin left-[50%] top-[50%] z-50 w-full max-w-6xl max-h-[90vh] translate-x-[-50%] translate-y-[-50%] bg-gray-800 rounded-2xl border border-gray-700 shadow-2xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] overflow-hidden">

              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-700">
                <Dialog.Title className="text-xl font-semibold text-gray-200">
                  {isEditing ? 'Edit Product' : 'Add New Product'}
                </Dialog.Title>
                <Dialog.Close asChild>
                  <button className="p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-700 rounded-full transition-colors">
                    <FiX size={20} />
                  </button>
                </Dialog.Close>
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto max-h-[calc(90vh-220px)]">
                <form className="p-6 space-y-8">

                  {/* Basic Information */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-medium text-gray-200 border-b border-gray-700 pb-2">
                      Basic Information
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Product Title <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          value={productData.title}
                          onChange={(e) => setProductData({ ...productData, title: e.target.value })}
                          placeholder="Enter product name"
                          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Category <span className="text-red-400">*</span>
                        </label>
                        <div className="flex gap-2 mb-2">
                          <div className="flex-1 relative" ref={categoryButtonRef}>
                            <button
                              type="button"
                              onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 text-left focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent flex items-center justify-between"
                            >
                              <span>
                                {productData.category 
                                  ? categories?.find(cat => cat?.id === productData.category)?.name 
                                  : "Select category"}
                              </span>
                              <svg 
                                className={`w-4 h-4 transition-transform ${showCategoryDropdown ? 'rotate-180' : ''}`} 
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </button>

                            {/* Dropdown Modal */}
                            {showCategoryDropdown && (
                              <div className="absolute top-full left-0 right-0 mt-1 bg-gray-700 border border-gray-600 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
                                {categories?.length === 0 ? (
                                  <div className="px-4 py-3 text-gray-400 text-sm">No categories available</div>
                                ) : (
                                  categories?.map((cat) => (
                                    <div
                                      key={cat?.id}
                                      className={`flex items-center justify-between px-4 py-2 hover:bg-gray-600 transition-colors ${
                                        productData.category === cat?.id ? 'bg-gray-600' : ''
                                      }`}
                                    >
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setProductData({ ...productData, category: cat?.id });
                                          setShowCategoryDropdown(false);
                                        }}
                                        className="flex-1 text-left text-gray-200"
                                      >
                                        {cat?.name}
                                      </button>
                                      
                                      <button
                                        type="button"
                                        onClick={(e) => handleDeleteCategory(cat?.id, e)}
                                        disabled={deletingCategory}
                                        className="ml-2 p-1 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded transition-colors disabled:opacity-50"
                                        title="Delete category"
                                      >
                                        <X className="w-4 h-4" />
                                      </button>
                                    </div>
                                  ))
                                )}
                              </div>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => setShowNewCategoryInput(!showNewCategoryInput)}
                            className="px-3 py-2 bg-[#41E3E6] text-gray-900 rounded-md hover:bg-[#38C8CB] transition-colors font-medium"
                          >
                            + New
                          </button>
                        </div>

                        {showNewCategoryInput && (
                          <div className="space-y-3 mt-2 p-4 bg-gray-750 rounded-lg border border-gray-600">
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={newCategoryName}
                                onChange={(e) => setNewCategoryName(e.target.value)}
                                placeholder="Enter new category name"
                                className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                              />
                              <button
                                type="button"
                                onClick={handleCreateCategory}
                                className="px-3 py-2 bg-[#41E3E6] text-gray-900 rounded-md hover:bg-[#38C8CB] transition-colors font-medium"
                              >
                                Create
                              </button>
                            </div>

                            {/* Icon Upload */}
                            <div className="space-y-2">
                              <label className="block text-sm font-medium text-gray-300">
                                Category Icon
                              </label>

                              <div className="flex items-center gap-3">
                                {/* Icon Preview */}
                                {newCategoryIconPreview ? (
                                  <div className="flex items-center justify-center w-12 h-12 bg-gray-700 rounded-md border border-gray-600 overflow-hidden">
                                    <img
                                      src={newCategoryIconPreview}
                                      alt="Category icon"
                                      className="w-8 h-8 object-contain"
                                    />
                                  </div>
                                ) : (
                                  <div className="flex items-center justify-center w-12 h-12 bg-gray-700 rounded-md border border-gray-600 text-gray-500">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                      <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                                    </svg>
                                  </div>
                                )}

                                {/* Upload Button */}
                                <label className="px-3 py-2 bg-gray-600 text-gray-300 rounded-md hover:bg-gray-500 transition-colors cursor-pointer">
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleIconUpload}
                                    className="hidden"
                                  />
                                  Upload Icon
                                </label>

                                <span className="text-xs text-gray-400">PNG, JPG up to 2MB</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Product Type */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-medium text-gray-200 border-b border-gray-700 pb-2">
                      Product Type
                    </h4>

                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="productType"
                          value="regular"
                          checked={productData.productType === 'regular'}
                          onChange={() => setProductData({ ...productData, productType: 'regular' })}
                          className="text-[#41E3E6] focus:ring-[#41E3E6]"
                        />
                        <span className="text-gray-300">Regular Product</span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="productType"
                          value="limitedDeal"
                          checked={productData.productType === 'limitedDeal'}
                          onChange={() => setProductData({ ...productData, productType: 'limitedDeal' })}
                          className="text-[#41E3E6] focus:ring-[#41E3E6]"
                        />
                        <span className="text-gray-300">Limited Time Deal</span>
                      </label>
                    </div>
                  </div>

                  {/* Pricing & Stock */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-medium text-gray-200 border-b border-gray-700 pb-2">
                      Pricing & Stock
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {productData.productType === 'regular' && (
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Price <span className="text-red-400">*</span>
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-2 text-gray-400">$</span>
                            <input
                              type="number"
                              min="0"
                              step="0.01"
                              value={productData.price}
                              onChange={(e) => setProductData({ ...productData, price: parseFloat(e.target.value) || 0 })}
                              className="w-full pl-8 pr-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                              required
                            />
                          </div>
                        </div>
                      )}

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Discount (%)
                        </label>
                        <div className="relative">
                          <span className="absolute right-3 top-2 text-gray-400">%</span>
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={productData.discount || 0}
                            onChange={(e) => setProductData({
                              ...productData,
                              discount: parseInt(e.target.value) || 0
                            })}
                            className="w-full pr-10 pl-2 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
                        <select
                          value={productData.status}
                          onChange={(e) => setProductData({ ...productData, status: e.target.value })}
                          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                        >
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                        </select>
                      </div>
                    </div>

                    {/* Limited Deal Pricing */}
                    {productData.productType === 'limitedDeal' && (
                      <div className="mt-4 p-4 bg-gray-750 rounded-lg border border-gray-600">
                        <h5 className="text-md font-medium text-gray-200 mb-3">Limited Deal Pricing</h5>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                              Deal Price <span className="text-red-400">*</span>
                            </label>
                            <div className="relative">
                              <span className="absolute left-3 top-2 text-gray-400">$</span>
                              <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={productData.dealPrice || ''}
                                onChange={(e) => setProductData({
                                  ...productData,
                                  dealPrice: parseFloat(e.target.value) || 0
                                })}
                                className="w-full pl-8 pr-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                                required
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                              Regular Price After Deal
                            </label>
                            <div className="relative">
                              <span className="absolute left-3 top-2 text-gray-400">$</span>
                              <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={productData.regularPriceAfterDeal || productData.price}
                                onChange={(e) => setProductData({
                                  ...productData,
                                  regularPriceAfterDeal: parseFloat(e.target.value) || 0
                                })}
                                className="w-full pl-8 pr-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="mt-4">
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Deal Start Date & Time <span className="text-red-400">*</span>
                          </label>
                          <input
                            type="datetime-local"
                            value={productData.dealStart || ''}
                            onChange={(e) => setProductData({
                              ...productData,
                              dealStart: e.target.value
                            })}
                            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                            required
                          />
                        </div>

                        <div className="mt-4">
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Deal End Date & Time <span className="text-red-400">*</span>
                          </label>
                          <input
                            type="datetime-local"
                            value={productData.dealEnd || ''}
                            onChange={(e) => setProductData({
                              ...productData,
                              dealEnd: e.target.value
                            })}
                            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                            required
                          />
                        </div>

                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Stock <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={productData.stock}
                        onChange={(e) => setProductData({ ...productData, stock: parseInt(e.target.value) || 0 })}
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  {/* Appearance */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-medium text-gray-200 border-b border-gray-700 pb-2">
                      Appearance
                    </h4>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Product Colors</label>
                      <div className="flex items-center gap-3 mb-3">
                        <input
                          type="color"
                          value={currentColor}
                          onChange={(e) => setCurrentColor(e.target.value)}
                          className="w-12 h-10 rounded-md cursor-pointer border-2 border-gray-600"
                        />
                        <button
                          type="button"
                          onClick={handleAddColor}
                          className="px-3 py-2 bg-[#41E3E6] text-gray-900 rounded-md hover:bg-[#38C8CB] transition-colors font-medium"
                        >
                          Add Color
                        </button>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-300">Current:</span>
                          <code className="text-xs text-gray-400 bg-gray-700 px-2 py-1 rounded font-mono">
                            {currentColor}
                          </code>
                        </div>
                      </div>

                      {productData.colors.length > 0 && (
                        <div className="mb-3">
                          <span className="text-sm text-gray-300 mb-2 block">Selected Colors:</span>
                          <div className="flex flex-wrap gap-2">
                            {productData.colors.map((color, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-2 bg-gray-700 px-3 py-1 rounded-md"
                              >
                                <div
                                  className="w-4 h-4 rounded-full border-2 border-gray-300"
                                  style={{ backgroundColor: color }}
                                ></div>
                                <span className="text-xs text-gray-300 font-mono">{color}</span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveColor(index)}
                                  className="text-red-400 hover:text-red-300 text-sm"
                                >
                                  ×
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Product Images */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-medium text-gray-200 border-b border-gray-700 pb-2">
                      Product Images
                    </h4>

                    <div
                      className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center hover:border-gray-500 transition-colors cursor-pointer"
                      onDragOver={handleDragOver}
                      onDrop={handleImageDrop}
                      onClick={() => imageInputRef.current?.click()}
                    >
                      <FiImage className="text-gray-400 text-4xl mb-3 mx-auto" />
                      <p className="text-gray-300 mb-2">Drag & drop images here or click to browse</p>
                      <p className="text-xs text-gray-500">Supports JPG, PNG, GIF (max 5MB each)</p>
                      <input
                        ref={imageInputRef}
                        type="file"
                        multiple
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageUpload}
                      />
                    </div>

                    {/* Image Previews */}
                    {previewImages.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="text-sm font-medium text-gray-300">
                          Uploaded Images ({previewImages.length})
                        </h4>
                        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                          {previewImages.map((img, index) => (
                            <div key={index} className="relative group">
                              <img
                                src={img.preview}
                                alt={`Preview ${index}`}
                                className="w-full h-20 object-cover rounded-lg border border-gray-600"
                              />
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeImage(index);
                                }}
                                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                              >
                                <FiX size={12} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-medium text-gray-200 border-b border-gray-700 pb-2">
                      Description
                    </h4>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Product Description <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        value={productData.description}
                        onChange={(e) => setProductData({ ...productData, description: e.target.value })}
                        placeholder="Describe your product features, specifications, and benefits..."
                        rows={4}
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent resize-y"
                        required
                      />
                    </div>
                  </div>
                </form>
              </div>
              {/* Footer */}
              <div className="border-t border-gray-700 p-6 bg-gray-800">
                <div className="flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="px-6 py-2 bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600 transition-colors"
                    >
                      Cancel
                    </button>
                  </Dialog.Close>

                  <button
                    onClick={handleAddProduct}
                    disabled={loading}
                    className="px-6 py-2 bg-[#41E3E6] text-gray-900 rounded-md hover:bg-[#38c9cc] transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                  >
                    {loading ? "Processing..." : (isEditing ? 'Update Product' : 'Add Product')}
                  </button>
                </div>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </div>
  );
}