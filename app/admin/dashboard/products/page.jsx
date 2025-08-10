'use client'

import React, { useRef, useState } from 'react';
import { FiUpload, FiPlus, FiSearch, FiFilter, FiDownload, FiX, FiImage } from 'react-icons/fi';
import * as Dialog from '@radix-ui/react-dialog';

import dynamic from 'next/dynamic';

// Lazy load the rich text editor to avoid SSR issues
const RichTextEditor = dynamic(() => import('@/components/admin/RichTextEditor'), {
  ssr: false,
  loading: () => <div className="h-40 bg-gray-700 rounded animate-pulse"></div>
});
const ProductPreview  = dynamic(() => import('@/components/admin/ProductPreview'), {
  ssr: false,
  loading: () => <div className="h-40 bg-gray-700 rounded animate-pulse"></div>
});

export default function ProductManagementPage() {
  const [activeTab, setActiveTab] = useState('products');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [file, setFile] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [previewImages, setPreviewImages] = useState([]);
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);
  
  // Product form state
  const [productData, setProductData] = useState({
    title: '',
    code: '',
    category: '',
    color: '#3B82F6',
    stock: 0,
    unit: 'pcs',
    price: 0,
    discount: 0,
    description: ''
  });

  const categories = ['Electronics', 'Clothing', 'Home & Kitchen', 'Books', 'Beauty'];
  const units = ['pcs', 'kg', 'liters', 'pairs', 'boxes'];

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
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
      setFile(droppedFile);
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

  const generateProductCode = () => {
    const randomCode = `PROD-${Math.floor(1000 + Math.random() * 9000)}`;
    setProductData({...productData, code: randomCode});
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!productData.title || !productData.code || !productData.category || !productData.price) {
      alert('Please fill in all required fields');
      return;
    }
    
    const productToSubmit = {
      ...productData,
      images: previewImages.map(img => img.file)
    };
    
    console.log('Product added:', productToSubmit);
    alert('Product added successfully!');
    
    // Reset form
    setShowAddProduct(false);
    setPreviewImages([]);
    setProductData({
      title: '',
      code: '',
      category: '',
      color: '#3B82F6',
      stock: 0,
      unit: 'pcs',
      price: 0,
      discount: 0,
      description: ''
    });
  };

  const closeBottomSheet = () => {
    setShowAddProduct(false);
    // Reset form data when closing
    setPreviewImages([]);
    setProductData({
      title: '',
      code: '',
      category: '',
      color: '#3B82F6',
      stock: 0,
      unit: 'pcs',
      price: 0,
      discount: 0,
      description: ''
    });
  };

  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto p-4 sm:p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-4">
          <h5 className="text-2xl font-bold text-gray-100">Product Management</h5>
          <button 
            onClick={() => setShowAddProduct(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#41E3E6] text-gray-900 rounded-md hover:bg-[#38c9cc] transition w-full sm:w-auto justify-center"
          >
            <FiPlus /> Add Product
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-700 mb-6 overflow-x-auto">
          <button
            className={`px-4 py-2 font-medium whitespace-nowrap ${activeTab === 'products' ? 'text-[#41E3E6] border-b-2 border-[#41E3E6]' : 'text-gray-400 hover:text-gray-300'}`}
            onClick={() => setActiveTab('products')}
          >
            Products
          </button>
          <button
            className={`px-4 py-2 font-medium whitespace-nowrap ${activeTab === 'bulkUpload' ? 'text-[#41E3E6] border-b-2 border-[#41E3E6]' : 'text-gray-400 hover:text-gray-300'}`}
            onClick={() => setActiveTab('bulkUpload')}
          >
            Bulk Upload
          </button>
        </div>

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-4 sm:p-6">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <FiSearch className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
                />
              </div>
              <select className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-1 focus:ring-[#41E3E6]">
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 hover:bg-gray-600 transition">
                <FiFilter /> Filter
              </button>
            </div>

            {/* Products Table - Desktop */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-700">
                <thead className="bg-gray-750">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Product</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Code</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Stock</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Price</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-gray-800 divide-y divide-gray-700">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-200">Sample Product</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-400">PROD-1234</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-400">Electronics</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-400">50 pcs</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-200">$99.99</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button className="text-[#41E3E6] hover:text-[#38c9cc] mr-3">Edit</button>
                      <button className="text-red-400 hover:text-red-300">Delete</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Products Cards - Mobile */}
            <div className="sm:hidden space-y-4">
              <div className="bg-gray-700 p-4 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-gray-200 font-medium">Sample Product</h3>
                  <span className="text-gray-200 font-semibold">$99.99</span>
                </div>
                <div className="text-sm text-gray-400 space-y-1">
                  <p>Code: PROD-1234</p>
                  <p>Category: Electronics</p>
                  <p>Stock: 50 pcs</p>
                </div>
                <div className="flex justify-end gap-2 mt-3">
                  <button className="text-[#41E3E6] hover:text-[#38c9cc] text-sm">Edit</button>
                  <button className="text-red-400 hover:text-red-300 text-sm">Delete</button>
                </div>
              </div>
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
          </div>
        )}

        {/* Bulk Upload Tab */}
        {activeTab === 'bulkUpload' && (
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-4 sm:p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-200 mb-2">Bulk Product Upload</h2>
              <p className="text-gray-400">Upload a CSV or Excel file to add multiple products at once</p>
            </div>

            <div 
              className={`border-2 border-dashed rounded-lg p-8 text-center ${file ? 'border-[#41E3E6]' : 'border-gray-600'}`}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              {file ? (
                <div className="flex flex-col items-center">
                  <FiUpload className="text-[#41E3E6] text-3xl mb-2" />
                  <p className="text-gray-200 mb-1">{file.name}</p>
                  <p className="text-sm text-gray-400 mb-4">{(file.size / 1024).toFixed(2)} KB</p>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setFile(null)}
                      className="px-4 py-2 bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600"
                    >
                      Cancel
                    </button>
                    <button className="px-4 py-2 bg-[#41E3E6] text-gray-900 rounded-md hover:bg-[#38c9cc]">
                      Upload File
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <FiUpload className="text-gray-400 text-3xl mb-4" />
                  <p className="text-gray-300 mb-2">Drag & drop your file here</p>
                  <p className="text-sm text-gray-400 mb-4">or</p>
                  <label className="cursor-pointer">
                    <span className="px-4 py-2 bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600 inline-block">
                      Select File
                    </span>
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      className="hidden" 
                      accept=".csv,.xlsx,.xls"
                      onChange={handleFileChange}
                    />
                  </label>
                  <p className="text-xs text-gray-500 mt-4">Supports CSV, XLSX files (max 5MB)</p>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <FiDownload className="text-gray-400" />
              <a href="#" className="text-[#41E3E6] hover:underline">Download sample template</a>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Sheet Overlay */}
      {showAddProduct && (
         <Dialog.Root open={showAddProduct} onOpenChange={()=> setShowAddProduct(false)}>
      <Dialog.Trigger asChild>
        <button className="inline-flex items-center px-4 py-2 bg-[#41E3E6] text-gray-900 rounded-md hover:bg-[#38c9cc] transition-colors font-medium">
          <FiPlus className="mr-2" size={16} />
          Add Product
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-[black]/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 z-50" />
        
        <Dialog.Content className="fixed left-[50%] top-[50%] z-50 w-full max-w-6xl max-h-[90vh] translate-x-[-50%] translate-y-[-50%] bg-gray-800 rounded-2xl border border-gray-700 shadow-2xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] overflow-hidden">
          
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-700">
            <Dialog.Title className="text-xl font-semibold text-gray-200">
              Add New Product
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
                <h3 className="text-lg font-medium text-gray-200 border-b border-gray-700 pb-2">
                  Basic Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Product Title <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={productData.title}
                      onChange={(e) => setProductData({...productData, title: e.target.value})}
                      placeholder="Enter product name"
                      className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Category <span className="text-red-400">*</span>
                    </label>
                    <select
                      value={productData.category}
                      onChange={(e) => setProductData({...productData, category: e.target.value})}
                      className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                      required
                    >
                      <option value="">Select category</option>
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Product Code <span className="text-red-400">*</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={productData.code}
                      onChange={(e) => setProductData({...productData, code: e.target.value})}
                      placeholder="PROD-XXXX"
                      className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                      required
                    />
                    <button
                      type="button"
                      onClick={generateProductCode}
                      className="px-4 py-2 bg-gray-600 border border-gray-600 rounded-md text-gray-200 hover:bg-gray-500 transition-colors whitespace-nowrap"
                    >
                      Generate
                    </button>
                  </div>
                </div>
              </div>

              {/* Pricing & Stock */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-200 border-b border-gray-700 pb-2">
                  Pricing & Stock
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                        onChange={(e) => setProductData({...productData, price: parseFloat(e.target.value) || 0})}
                        className="w-full pl-8 pr-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Discount (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={productData.discount}
                      onChange={(e) => setProductData({...productData, discount: parseInt(e.target.value) || 0})}
                      className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Stock <span className="text-red-400">*</span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        min="0"
                        value={productData.stock}
                        onChange={(e) => setProductData({...productData, stock: parseInt(e.target.value) || 0})}
                        className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                        required
                      />
                      <select
                        value={productData.unit}
                        onChange={(e) => setProductData({...productData, unit: e.target.value})}
                        className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent"
                      >
                        {units.map(unit => (
                          <option key={unit} value={unit}>{unit}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Appearance */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-200 border-b border-gray-700 pb-2">
                  Appearance
                </h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Product Color</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={productData.color}
                      onChange={(e) => setProductData({...productData, color: e.target.value})}
                      className="w-12 h-10 rounded-md cursor-pointer border-2 border-gray-600"
                    />
                    <div className="flex items-center gap-2">
                      <span className="text-gray-300">Selected:</span>
                      <code className="text-xs text-gray-400 bg-gray-700 px-2 py-1 rounded font-mono">
                        {productData.color}
                      </code>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Images */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-200 border-b border-gray-700 pb-2">
                  Product Images
                </h3>
                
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
                <h3 className="text-lg font-medium text-gray-200 border-b border-gray-700 pb-2">
                  Description
                </h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Product Description
                  </label>
                  <textarea
                    value={productData.description}
                    onChange={(e) => setProductData({...productData, description: e.target.value})}
                    placeholder="Describe your product features, specifications, and benefits..."
                    rows={4}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#41E3E6] focus:border-transparent resize-y"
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
                // onClick={handleSubmit}
                // disabled={!isFormValid}
                className="px-6 py-2 bg-[#41E3E6] text-gray-900 rounded-md hover:bg-[#38c9cc] transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                Add Product
              </button>
            </div>
            
            {/* Validation Messages */}
            {/* {!isFormValid && (
              <div className="mt-3 p-3 bg-yellow-900 border border-yellow-700 rounded-md">
                <p className="text-yellow-200 text-sm">
                  <span className="font-medium">Required fields missing:</span>
                  {!productData.title && ' Title'}
                  {!productData.code && ' Code'}
                  {!productData.category && ' Category'}
                  {!productData.price && ' Price'}
                </p>
              </div>
            )} */}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
      )}
    </div>
  );
}