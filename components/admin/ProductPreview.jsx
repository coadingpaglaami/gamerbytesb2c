'use client'

import React, { useState, useRef } from 'react';
import { FiUpload, FiPlus, FiSearch, FiFilter, FiDownload, FiX, FiImage, FiTrash2 } from 'react-icons/fi';

// Product Preview Component
export default function ProductPreview({ productData, previewImages }) {
  const [selectedPreviewImage, setSelectedPreviewImage] = useState(0);
  
  return (
    <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 sticky top-0">
      <h3 className="text-lg font-semibold text-gray-200 mb-4">Product Preview</h3>
      
      {/* Preview Main Image */}
      <div className="mb-4">
        {previewImages.length > 0 ? (
          <div className="w-full h-48 bg-gray-700 rounded-lg overflow-hidden">
            <img
              src={previewImages[selectedPreviewImage]?.preview}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="w-full h-48 bg-gray-700 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-600">
            <div className="text-center text-gray-400">
              <FiImage className="mx-auto text-3xl mb-2" />
              <p>No images selected</p>
            </div>
          </div>
        )}
      </div>

      {/* Thumbnail Images */}
      {previewImages.length > 0 && (
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {previewImages.map((img, index) => (
            <div 
              key={index} 
              className={`flex-shrink-0 w-12 h-12 cursor-pointer border-2 rounded ${
                selectedPreviewImage === index ? 'border-[#41E3E6]' : 'border-gray-600'
              }`}
              onClick={() => setSelectedPreviewImage(index)}
            >
              <img
                src={img.preview}
                alt={`Thumbnail ${index}`}
                className="w-full h-full object-cover rounded"
              />
            </div>
          ))}
        </div>
      )}

      {/* Product Details Preview */}
      <div className="space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-gray-400">Name:</span>
          <span className="text-gray-200 font-medium text-right flex-1 ml-2">
            {productData.title || 'Product Name'}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-gray-400">Code:</span>
          <span className="text-gray-300 font-mono text-xs">
            {productData.code || 'PROD-XXXX'}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-gray-400">Category:</span>
          <span className="text-gray-300">
            {productData.category || 'Uncategorized'}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-gray-400">Price:</span>
          <div className="text-right">
            <span className="text-gray-200 font-semibold">
              ${productData.price ? productData.price.toFixed(2) : '0.00'}
            </span>
            {productData.discount > 0 && (
              <div className="text-xs text-green-400">
                {productData.discount}% discount
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-gray-400">Stock:</span>
          <span className="text-gray-300">
            {productData.stock || 0} {productData.unit}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-gray-400">Color:</span>
          <div className="flex items-center gap-2">
            <div 
              className="w-5 h-5 rounded-full border-2 border-gray-600"
              style={{ backgroundColor: productData.color || '#3B82F6' }}
            ></div>
            <span className="text-xs text-gray-400 font-mono">
              {productData.color || '#3B82F6'}
            </span>
          </div>
        </div>
        
        <div className="pt-2 border-t border-gray-700">
          <span className="text-gray-400">Status:</span>
          <div className="mt-1">
            <span className={`inline-block px-2 py-1 text-xs rounded-full ${
              productData.title && productData.code && productData.category && productData.price
                ? 'bg-green-900 text-green-300 border border-green-700'
                : 'bg-yellow-900 text-yellow-300 border border-yellow-700'
            }`}>
              {productData.title && productData.code && productData.category && productData.price
                ? 'Ready to publish' 
                : 'Incomplete'
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
