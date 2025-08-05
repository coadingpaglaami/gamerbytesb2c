'use client'

import { ArrowLeft, DatabaseBackup, Lock, Trash, Truck } from 'lucide-react'
import React, { useState } from 'react'

export default function ShoppingCart() {
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (action) => {
    if (action === 'increment') {
      setQuantity(quantity + 1);
    } else if (action === 'decrement' && quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  // Sample cart data
  const cartItems = [
    {
      id: 1,
      name: 'RBG mouse pad',
      price: 99.90,
      color: 'Black',
      size: 'Not available',
      image: 'https://picsum.photos/300/200'
    },
    {
      id: 1,
      name: 'RBG mouse pad',
      price: 99.90,
      color: 'Black',
      size: 'Not available',
      image: 'https://picsum.photos/300/200'
    },
    {
      id: 1,
      name: 'RBG mouse pad',
      price: 99.90,
      color: 'Black',
      size: 'Not available',
      image: 'https://picsum.photos/300/200'
    },
    {
      id: 1,
      name: 'RBG mouse pad',
      price: 99.90,
      color: 'Black',
      size: 'Not available',
      image: 'https://picsum.photos/300/200'
    },
    // Add more items as needed
  ];

  // Order summary data
  const subtotal = 299.70;
  const shipping = 9.70;
  const tax = 9.70;
  const total = subtotal + shipping + tax;

  return (
    <div className='pt-32 p-4'>
      <div className='flex justify-between items-start mb-8'>
        <div>
          <h1 className='text-2xl font-bold mb-2'>Shopping Cart</h1>
          <p className='text-gray-500 mb-8'>3 Items in your cart</p>
        </div>
        <button className='flex lg:hidden items-center gap-2 !px-5 btn-secondary text-btn'>
          <ArrowLeft size={18} />
          Continue Shopping
        </button>
      </div>

      <div className='flex flex-col lg:flex-row gap-8 mb-10'>
        {/* Cart Items Section */}
        <div className='w-full lg:w-2/3'>
          <div className='rounded-lg bg-white shadow-sm w-full mb-4'>
            {cartItems.map((item) => (
              <div key={item.id}>
                <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-6 py-5'>
                  <div className='flex items-center gap-5 w-full sm:w-auto'>
                    <input type="checkbox" className='cursor-pointer scale-150' />
                    <img
                      src={item.image}
                      alt={item.name}
                      className='w-24 h-28 object-cover rounded'
                    />
                    <div className='flex-1'>
                      <h5 className='text-lg font-semibold'>{item.name}</h5>
                      <p className='text-sm text-gray-500'>Color: {item.color}, Size: {item.size}</p>
                      <p className='font-medium'>${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className='flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-normal'>
                    <div className="flex items-center border border-gray-200 rounded">
                      <button
                        onClick={() => handleQuantityChange('decrement')}
                        className="bg-gray-100 px-3 py-1 hover:bg-gray-200 transition"
                      >
                        -
                      </button>
                      <span className="px-4 py-1 bg-white">
                        {quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange('increment')}
                        className="bg-gray-100 px-3 py-1 hover:bg-gray-200 transition"
                      >
                        +
                      </button>
                    </div>
                    <Trash className='text-gray-400 cursor-pointer hover:text-red-500 transition' />
                  </div>
                </div>
                <hr className='border-t border-gray-100' />
              </div>
            ))}
          </div>

          <button className='hidden lg:flex items-center gap-2 !px-5 btn-secondary text-btn'>
            <ArrowLeft size={18} />
            Continue Shopping
          </button>
        </div>

        {/* Order Summary Section */}
        <div className='w-full lg:w-1/3'>
          <div className='p-6 rounded-lg bg-white shadow-sm'>
            <h4 className='text-xl font-bold mb-6'>Order Summary</h4>

            <div className='space-y-4 mb-6'>
              <div className='flex justify-between items-center'>
                <p className='text-gray-500'>Subtotal</p>
                <p className='font-semibold'>${subtotal.toFixed(2)}</p>
              </div>
              <div className='flex justify-between items-center'>
                <p className='text-gray-500'>Shipping</p>
                <p className='font-semibold'>${shipping.toFixed(2)}</p>
              </div>
              <div className='flex justify-between items-center'>
                <p className='text-gray-500'>Tax</p>
                <p className='font-semibold'>${tax.toFixed(2)}</p>
              </div>
            </div>

            <hr className='border-t border-gray-200 my-4' />

            <div className='flex justify-between items-center mb-6'>
              <p className='text-lg font-semibold'>Total</p>
              <p className='text-lg font-bold'>${total.toFixed(2)}</p>
            </div>

            <div className='mb-2'>
              <label htmlFor="promo" className='block text-sm font-medium text-gray-700 mb-1'>
                Promo Code
              </label>
              <div className='flex gap-2 flex-wrap'>
                <input
                  type="text"
                  id="promo"
                  placeholder="Enter promo code"
                  className='flex-1 px-4 py-2 border border-gray-300 rounded-l focus:outline-none focus:ring-1 focus:ring-blue-500'
                />
                <button className='!px-4 !py-2 btn !w-full'>
                  Apply
                </button>
              </div>
            </div>

            <button className='btn !w-full'>
              Proceed to Checkout
            </button>

            <div className='mt-4 text-xs text-gray-500 text-center'>
              <p className='flex items-center justify-center'>Secure fast shipping • Easy returns • 30-day guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}