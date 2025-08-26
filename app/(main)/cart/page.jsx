"use client";

import {
  ArrowLeft,
  Check,
  ChevronDown,
  Lock,
  Trash,
  Truck,
  X,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

// Reusable components
const DeleteModal = ({ isOpen, onClose, onConfirm, itemName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[black]/50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg p-6 max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Delete Shopping Cart</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <p className="mb-6">Are you sure you want to delete {itemName}?</p>
        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-600 rounded hover:bg-gray-700 transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

const AddressCard = ({ address, isSelected, onSelect, onEdit }) => {
  return (
    <div
      className={`border rounded-lg p-4 mb-4 cursor-pointer transition ${isSelected
          ? "border-primary"
          : "border-gray-700 hover:border-white"
        }`}
      onClick={() => onSelect(address)}
    >
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-medium">{address.fullName}</h4>
          <p className="text-sm text-gray-400">{address.streetAddress}</p>
          <p className="text-sm text-gray-400">
            {address.city}, {address.state} {address.zipCode}
          </p>
          <p className="text-sm text-gray-400">{address.phoneNumber}</p>
        </div>
        {isSelected && <Check className="text-primary" size={20} />}
      </div>
    </div>
  );
};

const AddressForm = ({ onSave, onCancel, initialData = {} }) => {
  const [formData, setFormData] = useState({
    fullName: initialData.fullName || "",
    phoneNumber: initialData.phoneNumber || "",
    email: initialData.email || "",
    streetAddress: initialData.streetAddress || "",
    apartment: initialData.apartment || "",
    floor: initialData.floor || "",
    city: initialData.city || "",
    state: initialData.state || "",
    zipCode: initialData.zipCode || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Full Name</label>
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-primary"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Phone Number</label>
        <input
          type="tel"
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-primary"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-primary"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Street Address</label>
        <input
          type="text"
          name="streetAddress"
          value={formData.streetAddress}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-primary"
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Apartment (Optional)
          </label>
          <input
            type="text"
            name="apartment"
            value={formData.apartment}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Floor (Optional)
          </label>
          <input
            type="text"
            name="floor"
            value={formData.floor}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">City</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-primary"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">State</label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-primary"
            required
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Zip Code</label>
        <input
          type="text"
          name="zipCode"
          value={formData.zipCode}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-primary"
          required
        />
      </div>
      <div className="flex justify-end gap-4 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-600 rounded hover:bg-gray-700 transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition"
        >
          Save Address
        </button>
      </div>
    </form>
  );
};

const PaymentMethodCard = ({ method, isSelected, onSelect }) => {
  return (
    <div
      className={`border rounded-lg p-4 mb-4 cursor-pointer transition ${isSelected
          ? "border-primary"
          : "border-gray-700 hover:border-white"
        }`}
      onClick={() => onSelect(method)}
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div
            className={`w-5 h-5 rounded-full border flex items-center justify-center ${isSelected ? "border-primary bg-primary" : "border-gray-500"
              }`}
          >
            {isSelected && <Check size={12} className="text-white" />}
          </div>
          <span className="font-medium">{method}</span>
        </div>
      </div>
    </div>
  );
};

// Main component
export default function ShoppingCart() {
  // App states
  const [view, setView] = useState("cart"); // 'cart', 'checkout', 'payment', 'confirmation'
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);

  // Sample data
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "RGB Mouse Pad",
      price: 99.9,
      color: "Black",
      size: "Not available",
      image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      quantity: 1,
      selected: true,
    },
    {
      id: 2,
      name: "Mechanical Keyboard",
      price: 129.9,
      color: "White",
      size: "Standard",
      image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      quantity: 2,
      selected: true,
    },
    {
      id: 3,
      name: "Wireless Mouse",
      price: 59.9,
      color: "Gray",
      size: "Medium",
      image: "https://images.unsplash.com/photo-1528279027-68f0d7fce9f1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      quantity: 1,
      selected: false,
    },
  ]);

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      fullName: "John Doe",
      phoneNumber: "+1 (555) 123-4567",
      email: "john.doe@example.com",
      streetAddress: "123 Main St",
      apartment: "Apt 4B",
      floor: "2nd",
      city: "New York",
      state: "NY",
      zipCode: "10001",
    },
  ]);

  const [selectedAddress, setSelectedAddress] = useState(null);

  // Order summary data
  const selectedItems = cartItems.filter((item) => item.selected);
  const subtotal = selectedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = selectedItems.length > 0 ? 9.7 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  // Add this useEffect hook near the top of your ShoppingCart component
  useEffect(() => {
    // Scroll to top whenever view changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view]);

  // Handlers
  const handleQuantityChange = (id, action) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          if (action === "increment") {
            return { ...item, quantity: item.quantity + 1 };
          } else if (action === "decrement" && item.quantity > 1) {
            return { ...item, quantity: item.quantity - 1 };
          }
        }
        return item;
      })
    );
  };

  const handleDeleteItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    setShowDeleteModal(false);
  };

  const handleSelectItem = (id) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return { ...item, selected: !item.selected };
        }
        return item;
      })
    );
  };

  const handleSelectAll = (select) => {
    setCartItems((prev) => prev.map((item) => ({ ...item, selected: select })));
  };

  const openDeleteModal = (item) => {
    setItemToDelete(item);
    setShowDeleteModal(true);
  };

  const handleSaveAddress = (addressData) => {
    if (editingAddress) {
      setAddresses((prev) =>
        prev.map((addr) =>
          addr.id === editingAddress.id ? { ...addr, ...addressData } : addr
        )
      );
    } else {
      const newAddress = { ...addressData, id: addresses.length + 1 };
      setAddresses((prev) => [...prev, newAddress]);
      setSelectedAddress(newAddress);
    }
    setShowAddressForm(false);
    setEditingAddress(null);
  };

  const handleProceedToCheckout = () => {
    if (selectedItems.length > 0) {
      setView("checkout");
    }
  };

  const handleProceedToPayment = () => {
    if (selectedAddress) {
      setView("payment");
    }
  };

  const handleConfirmOrder = () => {
    setView("confirmation");
  };

  // Render functions for different views
  const renderCartView = () => (
    <>
      <div className="flex justify-between items-start mb-8">
        <div>
          <h3 className="text-2xl font-bold">Shopping Cart</h3>
          <small className="mb-8 text-gray-500">
            {cartItems.length} Items in your cart
          </small>
        </div>
        <button className="flex lg:hidden items-center gap-2 !px-5 btn-secondary text-btn">
          <ArrowLeft size={18} />
          Continue Shopping
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mb-10 ">
        {/* Cart Items Section */}
        <div className="w-full lg:w-2/3 relative">
          {/* Background gradient circles - positioned at bottom */}
          <div className="absolute inset-0 overflow-hidden -z-10 flex items-end">
            <div
              className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-20 w-40 h-40 rounded-full opacity-70 blur-xl"
              style={{ backgroundColor: '#657e5f' }}
            />
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full opacity-70 blur-xl"
              style={{ backgroundColor: '#74488d' }}
            />
          </div>

          {/* Glass morphism overlay */}
          <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl -z-5" />
          <div className="rounded-lg shadow-sm w-full mb-4">
            <div className="flex items-center px-6 py-4 border-b border-gray-700">
              <input
                type="checkbox"
                className="cursor-pointer scale-125 mr-4"
                checked={cartItems.every((item) => item.selected)}
                onChange={(e) => handleSelectAll(e.target.checked)}
              />
              <span>Select all items</span>
            </div>

            {cartItems.map((item) => (
              <div key={item.id}>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-6 py-5">
                  <div className="flex items-center gap-5 w-full sm:w-auto">
                    <input
                      type="checkbox"
                      className="cursor-pointer scale-125 mr-2"
                      checked={item.selected}
                      onChange={() => handleSelectItem(item.id)}
                    />
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-28 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h5 className="!text-lg font-semibold">{item.name}</h5>
                      <p className="!text-[18px] ">
                        Color: {item.color}, Size: {item.size}
                      </p>
                      <p className="font-medium">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-normal">
                    <div className="flex items-center rounded">
                      <button
                        onClick={() =>
                          handleQuantityChange(item.id, "decrement")
                        }
                        className="bg-primary px-2 py-2 rounded-tl-md rounded-bl-md transition text-white"
                      >
                        -
                      </button>
                      <span className="px-4 py-2 bg-primary text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          handleQuantityChange(item.id, "increment")
                        }
                        className="bg-primary rounded-tr-md rounded-br-md px-2 py-2 transition text-white"
                      >
                        +
                      </button>
                    </div>
                    <Trash
                      className="cursor-pointer hover:text-red-500 transition"
                      onClick={() => openDeleteModal(item)}
                    />
                  </div>
                </div>
                <hr className="border-t border-gray-700" />
              </div>
            ))}
          </div>

          <button className="hidden lg:flex m-2 items-center gap-2 !px-5 btn-secondary text-btn">
            <ArrowLeft size={18} />
            <p className="text-white">Continue Shopping</p>
          </button>
        </div>

        {/* Order Summary Section */}
        <div className="w-full lg:w-1/3">
          <div className="p-6 rounded-lg shadow-sm relative h-full">

            {/* Background gradient circles - positioned at bottom */}
            <div className="absolute inset-0 overflow-hidden -z-10 flex items-end">
              <div
                className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-20 w-40 h-40 rounded-full opacity-70 blur-xl"
                style={{ backgroundColor: '#657e5f' }}
              />
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full opacity-70 blur-xl"
                style={{ backgroundColor: '#74488d' }}
              />
            </div>

            {/* Glass morphism overlay */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl -z-5" />
            <h4 className="text-xl font-bold mb-6">Order Summary</h4>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <p className="">
                  Subtotal (
                  {selectedItems.reduce((sum, item) => sum + item.quantity, 0)}{" "}
                  items)
                </p>
                <p className="font-semibold">${subtotal.toFixed(2)}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="">Shipping</p>
                <p className="font-semibold">${shipping.toFixed(2)}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="">Tax</p>
                <p className="font-semibold">${tax.toFixed(2)}</p>
              </div>
            </div>

            <hr className="border-t border-gray-700 my-4" />

            <div className="flex justify-between items-center mb-6">
              <p className="text-lg font-semibold">Total</p>
              <p className="text-lg font-bold">${total.toFixed(2)}</p>
            </div>

            <div className="mb-2">
              <label
                htmlFor="promo"
                className="block mb-2 text-sm font-medium text-gray-400"
              >
                Promo Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter promo code"
                  className="h-12 px-4 bg-transparent border border-gray-400 rounded focus:outline-none focus:ring-1 focus:ring-primary flex-1"
                />
                <button className="h-12 px-6 bg-white text-[black] rounded">Apply</button>
              </div>
            </div>

            <button
              className="btn !w-full mt-2"
              onClick={handleProceedToCheckout}
              disabled={selectedItems.length === 0}
            >
              Proceed to Checkout
            </button>

            <div className="mt-4 text-xs text-center text-gray-400">
              <small className="flex text-xs items-center justify-center gap-1">
                Secure fast shipping • Easy returns • 30-day
                guarantee
              </small>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const renderCheckoutView = () => (
    <>
      <div className="flex justify-between items-start mb-8">
        <div>
          <h3 className="text-2xl font-bold">Checkout</h3>
          <small className="mb-8 text-gray-500">
            {selectedItems.reduce((sum, item) => sum + item.quantity, 0)} Items
            selected
          </small>
        </div>
        <button
          className="flex lg:hidden items-center gap-2 !px-5 btn-secondary text-btn"
          onClick={() => setView("cart")}
        >
          <ArrowLeft size={18} />
          Back to Cart
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mb-10">
        {/* Checkout Items Section */}
        <div className="w-full lg:w-2/3">
          <div className="rounded-lg shadow-sm w-full mb-4 p-6 relative">
            {/* Background gradient circles - positioned at bottom */}
            <div className="absolute inset-0 overflow-hidden -z-10 flex items-end">
              <div
                className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-20 w-40 h-40 rounded-full opacity-70 blur-xl"
                style={{ backgroundColor: '#657e5f' }}
              />
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full opacity-70 blur-xl"
                style={{ backgroundColor: '#74488d' }}
              />
            </div>

            {/* Glass morphism overlay */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl -z-5" />
            <h4 className="text-lg font-bold mb-4">Selected Items</h4>

            {selectedItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 py-4 border-b border-gray-700 last:border-0"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="flex-1">
                  <h5 className="font-medium">{item.name}</h5>
                  <p className="text-sm text-gray-400">Qty: {item.quantity}</p>
                </div>
                <p className="font-medium">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <button
              className="flex items-center gap-2 !px-5 btn-secondary text-btn"
              onClick={() => setView("cart")}
            >
              <ArrowLeft size={18} />
              Back to Cart
            </button>
            <button
              className="!px-5 btn"
              onClick={() => setShowAddressModal(true)}
            >
              Add Address
            </button>
          </div>
        </div>

        {/* Order Summary Section */}
        <div className="w-full lg:w-1/3">
          <div className="p-6 rounded-lg shadow-sm relative">
            {/* Background gradient circles - positioned at bottom */}
            <div className="absolute inset-0 overflow-hidden -z-10 flex items-end">
              <div
                className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-20 w-40 h-40 rounded-full opacity-70 blur-xl"
                style={{ backgroundColor: '#657e5f' }}
              />
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full opacity-70 blur-xl"
                style={{ backgroundColor: '#74488d' }}
              />
            </div>

            {/* Glass morphism overlay */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl -z-5" />
            <h4 className="text-xl font-bold mb-6">Order Summary</h4>

            {selectedAddress && (
              <div className="mb-6 p-4 border border-gray-300 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h5 className="font-medium">Shipping to:</h5>
                  <button
                    className="text-white border-b border-white text-sm"
                    onClick={() => setShowAddressModal(true)}
                  >
                    Change
                  </button>
                </div>
                <div className="text-sm">
                  <p>{selectedAddress.fullName}</p>
                  <p className="text-gray-400">
                    {selectedAddress.streetAddress}
                  </p>
                  <p className="text-gray-400">
                    {selectedAddress.city}, {selectedAddress.state}{" "}
                    {selectedAddress.zipCode}
                  </p>
                  <p className="text-gray-400">{selectedAddress.phoneNumber}</p>
                </div>
              </div>
            )}

            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <p className="">
                  Subtotal (
                  {selectedItems.reduce((sum, item) => sum + item.quantity, 0)}{" "}
                  items)
                </p>
                <p className="font-semibold">${subtotal.toFixed(2)}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="">Shipping</p>
                <p className="font-semibold">${shipping.toFixed(2)}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="">Tax</p>
                <p className="font-semibold">${tax.toFixed(2)}</p>
              </div>
            </div>

            <hr className="border-t border-gray-700 my-4" />

            <div className="flex justify-between items-center mb-6">
              <p className="text-lg font-semibold">Total</p>
              <p className="text-lg font-bold">${total.toFixed(2)}</p>
            </div>

            <button
              className="btn !w-full mt-4"
              onClick={handleProceedToPayment}
              disabled={!selectedAddress}
            >
              Proceed to Payment
            </button>

            <div className="mt-4 text-xs text-center text-gray-400">
              <p className="flex items-center justify-center gap-1">
                <Lock size={12} /> Secure checkout
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const renderPaymentView = () => (
    <>
      <div className="flex justify-between items-start mb-8">
        <div>
          <h3 className="text-2xl font-bold">Confirm Order</h3>
          <small className="mb-8 text-gray-500">
            Confirm your details to complete your order
          </small>
        </div>
        <button
          className="flex lg:hidden items-center gap-2 !px-5 btn-secondary text-btn"
          onClick={() => setView("checkout")}
        >
          <ArrowLeft size={18} />
          Back
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mb-10">
        {/* Payment Methods Section */}
        <div className="w-full lg:w-2/3">
          <div className="rounded-lg shadow-sm w-full mb-4 relative p-6">
            {/* Background gradient circles - positioned at bottom */}
            <div className="absolute inset-0 overflow-hidden -z-10 flex items-end">
              <div
                className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-20 w-40 h-40 rounded-full opacity-70 blur-xl"
                style={{ backgroundColor: '#657e5f' }}
              />
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full opacity-70 blur-xl"
                style={{ backgroundColor: '#74488d' }}
              />
            </div>

            {/* Glass morphism overlay */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl -z-5" />
            <h4 className="text-lg font-bold mb-6">Select Payment Method</h4>

            <PaymentMethodCard
              method="Credit/Debit Card (Stripe)"
              isSelected={selectedPayment === "Credit/Debit Card (Stripe)"}
              onSelect={setSelectedPayment}
            />

            <PaymentMethodCard
              method="Cash on Delivery"
              isSelected={selectedPayment === "Cash on Delivery"}
              onSelect={setSelectedPayment}
            />
          </div>

          <div className="flex gap-4 mt-6">
            <button
              className="flex items-center gap-2 !px-5 btn-secondary text-btn"
              onClick={() => setView("checkout")}
            >
              <ArrowLeft size={18} />
              Back
            </button>
            <button
              className="!px-5 btn"
              onClick={handleConfirmOrder}
              disabled={!selectedPayment}
            >
              Confirm Order
            </button>
          </div>
        </div>

        {/* Order Summary Section */}
        <div className="w-full lg:w-1/3">
          <div className="p-6 rounded-lg shadow-sm relative">
            {/* Background gradient circles - positioned at bottom */}
            <div className="absolute inset-0 overflow-hidden -z-10 flex items-end">
              <div
                className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-20 w-40 h-40 rounded-full opacity-70 blur-xl"
                style={{ backgroundColor: '#657e5f' }}
              />
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full opacity-70 blur-xl"
                style={{ backgroundColor: '#74488d' }}
              />
            </div>

            {/* Glass morphism overlay */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl -z-5" />
            <h4 className="text-xl font-bold mb-6">Order Summary</h4>

            <div className="mb-6 p-4 border border-gray-300 rounded-lg">
              <h5 className="font-medium mb-2">Shipping to:</h5>
              <div className="text-sm">
                <p>{selectedAddress.fullName}</p>
                <p className="text-gray-400">{selectedAddress.streetAddress}</p>
                <p className="text-gray-400">
                  {selectedAddress.city}, {selectedAddress.state}{" "}
                  {selectedAddress.zipCode}
                </p>
                <p className="text-gray-400">{selectedAddress.phoneNumber}</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              {selectedItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center"
                >
                  <p className="text-sm">
                    {item.name} × {item.quantity}
                  </p>
                  <p className="font-semibold text-sm">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <hr className="border-t border-gray-700 my-4" />

            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <p className="">Subtotal</p>
                <p className="font-semibold">${subtotal.toFixed(2)}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="">Shipping</p>
                <p className="font-semibold">${shipping.toFixed(2)}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="">Tax</p>
                <p className="font-semibold">${tax.toFixed(2)}</p>
              </div>
            </div>

            <hr className="border-t border-gray-700 my-4" />

            <div className="flex justify-between items-center mb-6">
              <p className="text-lg font-semibold">Total</p>
              <p className="text-lg font-bold">${total.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const renderConfirmationView = () => (
    <div className="max-w-4xl mx-auto py-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-2">Order placed successfully!</h1>
        <p className="text-lg text-gray-400">Thank you for your order</p>
      </div>

      <div className="relative rounded-lg p-6 mb-8">
        {/* Background gradient circles - positioned at bottom */}
        <div className="absolute inset-0 overflow-hidden -z-10 flex items-end">
          <div
            className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-20 w-40 h-40 rounded-full opacity-70 blur-xl"
            style={{ backgroundColor: '#657e5f' }}
          />
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full opacity-70 blur-xl"
            style={{ backgroundColor: '#74488d' }}
          />
        </div>

        {/* Glass morphism overlay */}
        <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl -z-5" />
        <h2 className="text-xl font-bold mb-6">Order Details</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <p className="text-sm text-gray-400">Order ID</p>
            <p className="font-medium">#202507240001</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Estimated Delivery</p>
            <p className="font-medium">July 31, 2025</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Payment Method</p>
            <p className="font-medium">{selectedPayment}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Shipping Address</p>
            <p className="font-medium">{selectedAddress.fullName}</p>
            <p className="font-medium text-sm text-gray-400">
              {selectedAddress.streetAddress}
            </p>
            <p className="font-medium text-sm text-gray-400">
              {selectedAddress.city}, {selectedAddress.state}{" "}
              {selectedAddress.zipCode}
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6">
          <h3 className="font-bold mb-4">Items Ordered</h3>
          {selectedItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center py-3 border-b border-gray-700 last:border-0"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-400">Qty: {item.quantity}</p>
                </div>
              </div>
              <p className="font-medium">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-700 pt-6 mt-6">
          <div className="flex justify-between items-center mb-2">
            <p>
              Subtotal (
              {selectedItems.reduce((sum, item) => sum + item.quantity, 0)}{" "}
              items)
            </p>
            <p className="font-medium">${subtotal.toFixed(2)}</p>
          </div>
          <div className="flex justify-between items-center mb-2">
            <p>Delivery fee</p>
            <p className="font-medium">${shipping.toFixed(2)}</p>
          </div>
          <div className="flex justify-between items-center mb-2">
            <p>Tax</p>
            <p className="font-medium">${tax.toFixed(2)}</p>
          </div>
          <div className="flex justify-between items-center mb-2 text-white font-bold">
            <p>Total Discount</p>
            <p className="font-medium">$100.00</p>
          </div>
          <div className="flex justify-between items-center pt-4 mt-4 border-t border-gray-700">
            <p className="text-lg font-semibold">Total</p>
            <p className="text-lg font-bold">${total.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href={'/order-tracking'} className="btn">Track My Order</Link>
        <Link href={'/'} className="btn-secondary" onClick={() => setView("cart")}>
          Continue Shopping
        </Link>
      </div>
    </div>
  );

  return (
    <div className="p-4 md:p-6 text-gray-100">
      {/* Render current view */}
      {view === "cart" && renderCartView()}
      {view === "checkout" && renderCheckoutView()}
      {view === "payment" && renderPaymentView()}
      {view === "confirmation" && renderConfirmationView()}

      {/* Delete Modal */}
      <DeleteModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => handleDeleteItem(itemToDelete?.id)}
        itemName={itemToDelete?.name}
      />

      {/* Address Modal */}
      {showAddressModal && (
        <div className="fixed inset-0 bg-[black]/60 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">
                {showAddressForm
                  ? editingAddress
                    ? "Edit Address"
                    : "Add New Address"
                  : "Select Address"}
              </h3>
              <button
                onClick={() => {
                  setShowAddressModal(false);
                  setShowAddressForm(false);
                  setEditingAddress(null);
                }}
                className="text-gray-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {showAddressForm ? (
              <AddressForm
                onSave={handleSaveAddress}
                onCancel={() => {
                  setShowAddressForm(false);
                  setEditingAddress(null);
                }}
                initialData={editingAddress || {}}
              />
            ) : (
              <>
                {addresses.length > 0 ? (
                  <>
                    {addresses.map((address) => (
                      <AddressCard
                        key={address.id}
                        address={address}
                        isSelected={selectedAddress?.id === address.id}
                        onSelect={setSelectedAddress}
                        onEdit={() => {
                          setEditingAddress(address);
                          setShowAddressForm(true);
                        }}
                      />
                    ))}
                    <button
                      className="w-full mt-4 px-4 py-2 border border-dashed border-gray-600 rounded-lg hover:bg-gray-700 transition"
                      onClick={() => setShowAddressForm(true)}
                    >
                      + Add New Address
                    </button>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <p className="mb-4">No addresses saved yet</p>
                    <button
                      className="btn"
                      onClick={() => setShowAddressForm(true)}
                    >
                      Add New Address
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}