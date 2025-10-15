"use client";

import Loader from "@/components/Loader";
import { useUserNotification } from "@/context/UserNotificationContext";
import { getTokens } from "@/utils/cookies";
import { BASE_API_URL } from "@/utils/static";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  CloudCog,
  Lock,
  Pen,
  Trash,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { redirect, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const useCart = () => {
  const [cartData, setCartData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get all cart items
  const getCartItems = async () => {
    setLoading(true);
    setError(null);

    try {
      const { access_token } = getTokens();
      const response = await fetch(`${BASE_API_URL}api/cart/`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Can't get cart items");
      }

      const data = await response.json();
      console.log(data);
      setCartData(Array.isArray(data) ? data : []);
      return data;
    } catch (err) {
      setError(err.message);
      console.error("Error fetching cart items:", err);
      setCartData([]);
    } finally {
      setLoading(false);
    }
  };

  // Update cart item quantity
  const updateCartItemQuantity = (() => {
    // Private variables for this function only
    const pendingUpdates = new Map(); // itemId -> quantity
    let debounceTimer = null;
    const DEBOUNCE_DELAY = 2000; // 2 seconds

    // Batch update function
    const batchUpdateBackend = async () => {
      if (pendingUpdates.size === 0) return;

      const updates = Array.from(pendingUpdates.entries());
      pendingUpdates.clear();

      try {
        // setLoading(true);
        const { access_token } = getTokens();

        // Send all updates concurrently
        const updatePromises = updates.map(([itemId, quantity]) =>
          fetch(`${BASE_API_URL}api/cart/${itemId}/`, {
            method: "PATCH",
            headers: {
              Authorization: `Bearer ${access_token}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ quantity }),
          })
            .then((response) => {
              if (!response.ok) {
                throw new Error(`Failed to update item ${itemId}`);
              }
              return response.json();
            })
            .then((updatedItem) => ({ itemId, updatedItem }))
        );

        const results = await Promise.allSettled(updatePromises);

        // Process results
        const successfulUpdates = [];
        const failedUpdates = [];

        results.forEach((result, index) => {
          if (result.status === "fulfilled") {
            successfulUpdates.push(result.value);
          } else {
            failedUpdates.push({
              itemId: updates[index][0],
              error: result.reason,
            });
          }
        });

        // Update cart data with successful responses
        if (successfulUpdates.length > 0) {
          setCartData((prev) => {
            if (!Array.isArray(prev)) return prev;

            return prev.map((item) => {
              const update = successfulUpdates.find(
                (u) => u.itemId === item.id
              );
              return update ? update.updatedItem : item;
            });
          });
        }

        // Handle failures - refresh data and show error
        if (failedUpdates.length > 0) {
          await getCartItems(); // Refresh to get server state
          setError(
            `Failed to update ${failedUpdates.length} item(s). Changes reverted.`
          );
        }
      } catch (err) {
        setError("Failed to update cart items");
        console.error("Error in batch update:", err);
        await getCartItems(); // Refresh on error
      }
    };

    // Return the actual function
    return (itemId, quantity) => {
      // Immediate UI update
      setCartData((prev) => {
        if (!Array.isArray(prev)) return prev;

        return prev.map((item) => {
          if (item.id === itemId) {
            return { ...item, quantity };
          }
          return item;
        });
      });

      // Add to pending updates
      pendingUpdates.set(itemId, quantity);

      // Clear existing timer and set new one
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }

      debounceTimer = setTimeout(() => {
        batchUpdateBackend();
      }, DEBOUNCE_DELAY);
    };
  })();
  // const updateCartItemQuantity = (() => {
  //   const pendingUpdates = new Map(); // itemId -> quantity
  //   const lastUpdateTime = new Map(); // itemId -> timestamp
  //   let debounceTimer = null;
  //   const DEBOUNCE_DELAY = 2000;

  //   const batchUpdateBackend = async () => {
  //     if (pendingUpdates.size === 0) return;

  //     const updates = Array.from(pendingUpdates.entries());
  //     pendingUpdates.clear();

  //     try {
  //       const { access_token } = getTokens();

  //       const updatePromises = updates.map(([itemId, quantity]) =>
  //         fetch(`${BASE_API_URL}api/cart/${itemId}/`, {
  //           method: "PATCH",
  //           headers: {
  //             Authorization: `Bearer ${access_token}`,
  //             "Content-Type": "application/json",
  //           },
  //           body: JSON.stringify({ quantity }),
  //         })
  //           .then((response) => {
  //             if (!response.ok)
  //               throw new Error(`Failed to update item ${itemId}`);
  //             return response.json();
  //           })
  //           .then((updatedItem) => ({ itemId, updatedItem, quantity }))
  //       );

  //       const results = await Promise.allSettled(updatePromises);

  //       const successfulUpdates = [];
  //       const failedUpdates = [];

  //       results.forEach((result, index) => {
  //         const { itemId } = updates[index];
  //         if (result.status === "fulfilled") {
  //           // 🧠 Ignore stale responses (if user updated again after API started)
  //           if (
  //             !lastUpdateTime.has(itemId) ||
  //             Date.now() - lastUpdateTime.get(itemId) < DEBOUNCE_DELAY
  //           ) {
  //             return; // skip stale response
  //           }
  //           successfulUpdates.push(result.value);
  //         } else {
  //           failedUpdates.push({ itemId, error: result.reason });
  //         }
  //       });

  //       // ✅ Only merge non-stale responses
  //       if (successfulUpdates.length > 0) {
  //         setCartData((prev) =>
  //           prev.map((item) => {
  //             const update = successfulUpdates.find(
  //               (u) => u.itemId === item.id
  //             );
  //             return update ? update.updatedItem : item;
  //           })
  //         );
  //       }

  //       if (failedUpdates.length > 0) {
  //         await getCartItems();
  //         setError(
  //           `Failed to update ${failedUpdates.length} item(s). Changes reverted.`
  //         );
  //       }
  //     } catch (err) {
  //       console.error("Error in batch update:", err);
  //       setError("Failed to update cart items");
  //       await getCartItems();
  //     }
  //   };

  //   // 🔄 Actual function
  //   return (itemId, quantity) => {
  //     // Immediate UI update
  //     setCartData((prev) =>
  //       prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
  //     );

  //     // Track latest time user changed quantity
  //     lastUpdateTime.set(itemId, Date.now());

  //     // Queue update
  //     pendingUpdates.set(itemId, quantity);

  //     if (debounceTimer) clearTimeout(debounceTimer);

  //     debounceTimer = setTimeout(batchUpdateBackend, DEBOUNCE_DELAY);
  //   };
  // })();
  // Optional: Force immediate update function (also self-contained)
  const flushCartUpdates = (() => {
    return () => {
      // Access the private timer from the closure above won't work
      // So we need to trigger an immediate update differently

      // Simple approach: call update with current values to trigger immediate batch
      const currentPendingCount = pendingUpdates?.size || 0;
      if (currentPendingCount > 0) {
        // You could expose a flush method or just reduce debounce to 0 temporarily
        console.log("Flushing pending updates...");
      }
    };
  })();

  // Delete cart item
  const deleteCartItem = async (itemId) => {
    setLoading(true);
    setError(null);

    try {
      const { access_token } = getTokens();
      const response = await fetch(`${BASE_API_URL}api/cart/${itemId}/`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete cart item");
      }

      // Remove the item from cart data
      setCartData((prev) =>
        Array.isArray(prev) ? prev.filter((item) => item.id !== itemId) : []
      );

      return true;
    } catch (err) {
      setError(err.message);
      console.error("Error deleting cart item:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Clear error
  const clearError = () => setError(null);

  // Get cart summary
  const getCartSummary = () => {
    if (!Array.isArray(cartData)) return { totalItems: 0, totalPrice: 0 };

    const totalItems = cartData.reduce(
      (sum, item) => sum + (item.quantity || 0),
      0
    );
    const totalPrice = cartData.reduce(
      (sum, item) =>
        sum +
        (item.discounted_price || item.price || item.final_price || 0) *
        (item.quantity || 0),
      0
    );

    return { totalItems, totalPrice };
  };

  return {
    cartData,
    loading,
    error,
    setCartData,
    getCartItems,
    updateCartItemQuantity,
    deleteCartItem,
    clearError,
    getCartSummary,
  };
};

const useShipping = () => {
  const [shippingData, setShippingData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get all shipping addresses
  const getShippingAddresses = async () => {
    setLoading(true);
    setError(null);

    try {
      const { access_token } = getTokens();
      const response = await fetch(`${BASE_API_URL}api/shipping/`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Can't get shipping addresses");
      }

      const data = await response.json();
      setShippingData(data);
      return data;
    } catch (err) {
      setError(err.message);
      console.error("Error fetching shipping addresses:", err);
    } finally {
      setLoading(false);
    }
  };

  // Create new shipping address
  const createShippingAddress = async (shippingInfo) => {
    setLoading(true);
    setError(null);

    const mappedData = {
      full_name: shippingInfo.fullName,
      phone_no: shippingInfo.phoneNumber,
      email: shippingInfo.email,
      street_address: shippingInfo.streetAddress,
      apartment: shippingInfo.apartment,
      floor: shippingInfo.floor,
      city: shippingInfo.city,
      zipcode: shippingInfo.zipCode,
    };

    try {
      const { access_token } = getTokens();
      const response = await fetch(`${BASE_API_URL}api/shipping/`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(mappedData),
      });

      if (!response.ok) {
        throw new Error("Failed to create shipping address");
      }

      const newShipping = await response.json();
      setShippingData((prev) =>
        Array.isArray(prev) ? [...prev, newShipping] : [newShipping]
      );
      return newShipping;
    } catch (err) {
      setError(err.message);
      console.error("Error creating shipping address:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update shipping address
  const updateShippingAddress = async (id, shippingInfo) => {
    setLoading(true);
    setError(null);

    try {
      const { access_token } = getTokens();
      const response = await fetch(`${BASE_API_URL}api/shipping/${id}/`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(shippingInfo),
      });

      if (!response.ok) {
        throw new Error("Failed to update shipping address");
      }

      const updatedShipping = await response.json();
      setShippingData((prev) =>
        Array.isArray(prev)
          ? prev.map((item) => (item.id === id ? updatedShipping : item))
          : [updatedShipping]
      );
      return updatedShipping;
    } catch (err) {
      setError(err.message);
      console.error("Error updating shipping address:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Delete shipping address
  const deleteShippingAddress = async (shippingId) => {
    setLoading(true);
    setError(null);

    try {
      const { access_token } = getTokens();
      const response = await fetch(
        `${BASE_API_URL}api/shipping/${shippingId}/`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${access_token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete shipping address");
      }

      setShippingData((prev) =>
        Array.isArray(prev) ? prev.filter((item) => item.id !== shippingId) : []
      );
      return true;
    } catch (err) {
      setError(err.message);
      console.error("Error deleting shipping address:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    shippingData,
    loading,
    error,
    getShippingAddresses,
    createShippingAddress,
    updateShippingAddress,
    deleteShippingAddress,
    setError,
  };
};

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

const AddressCard = ({
  address,
  isSelected,
  onSelect,
  onEdit,
  onDelete,
  setShowAddressModal,
}) => {
  return (
    <div
      className={`border rounded-lg p-4 mb-4 cursor-pointer transition flex justify-between items-start ${isSelected ? "border-primary" : "border-gray-700 hover:border-white"
        }`}
      onClick={() => {
        console.log(address);
        onSelect(address);
        setShowAddressModal(false);
      }}
    >
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-medium">{address.full_name}</h4>
          <p className="text-sm text-gray-400">{address.street_address}</p>

          <p className="text-sm text-gray-400">{address.phone_number}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={() => onDelete(address.shipping_id)} className="p-3">
          <Trash2 color="red" />
        </button>
        <button onClick={() => onEdit(address)} className="p-3">
          <Pen color="green" />
        </button>
      </div>
    </div>
  );
};

const AddressForm = ({
  onSave,
  onCancel,
  initialData = {},
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    id: initialData.id,
    fullName: initialData.full_name || "",
    phoneNumber: initialData.phone_no || "",
    email: initialData.email || "",
    streetAddress: initialData.street_address || "",
    apartment: initialData.apartment || "",
    floor: initialData.floor || "",
    city: initialData.city || "",
    zipCode: initialData.zipcode || "",
  });

  const { showMessage } = useUserNotification();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // In AddressForm component, change handleSubmit to:
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (initialData.id) {
        // Editing existing address
        await onSave(
          {
            id: formData.id,
            full_name: formData.fullName || "",
            phone_no: formData.phoneNumber || "",
            email: formData.email || "",
            street_address: formData.streetAddress || "",
            apartment: formData.apartment || "",
            floor: formData.floor || "",
            city: formData.city || "",
            zipcode: formData.zipCode || "",
          },
          true,
          formData.id
        );
      } else {
        // Creating new address
        await onSave(formData);
      }
      // Reset form after successful save
      setFormData({
        full_name: "",
        phone_number: "",
        email: "",
        street_address: "",
        apartment: "",
        floor: "",
        city: "",
        zipcode: "",
      });
    } catch (err) {
      showMessage("error", err.message || "Something went wrong");
    }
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
          <label className="block text-sm font-medium mb-1">Apartment</label>
          <input
            type="text"
            name="apartment"
            value={formData.apartment}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Floor</label>
          <input
            type="text"
            name="floor"
            value={formData.floor}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4">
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
          {loading ? "Saving..." : "Save Address"}
        </button>
      </div>
    </form>
  );
};

const PaymentMethodCard = ({ method, isSelected, onSelect }) => {
  return (
    <div
      className={`border rounded-lg p-4 mb-4 cursor-pointer transition ${isSelected ? "border-primary" : "border-gray-700 hover:border-white"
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
  const [isBuyNow, setIsBuyNow] = useState(false);
  const [buyNowProduct, setBuyNowProduct] = useState(null);
  const [buyNowQuantity, setBuyNowQuantity] = useState(1);

  const { showMessage } = useUserNotification();

  const {
    shippingData,
    loading,
    error,
    getShippingAddresses,
    createShippingAddress,
    updateShippingAddress,
    deleteShippingAddress,
    setError,
  } = useShipping();

  const {
    cartData,
    loading: cartLoading,
    error: cartError,
    setCartData,
    getCartItems,
    updateCartItemQuantity,
    deleteCartItem,
    getCartSummary,
  } = useCart();

  const [selectedItems, setSelectedItems] = useState([]); // Track selected item IDs
  const [localCartData, setLocalCartData] = useState([]); // Local state for cart with selection
  const [promoCode, setPromoCode] = useState("");
  const [promoCodeAppied, setPromoCodeApplied] = useState(false);
  const [promoCodeLoading, setPromoCodeLoading] = useState("");
  const [promoData, setPromoData] = useState(null);

  // Load cart on mount
  useEffect(() => {
    getCartItems();
    getShippingAddresses();
  }, []);

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const productId = searchParams.get("product_id");
    const buyNowFlag = searchParams.get("buy_now");
    const quantity = searchParams.get("quantity");

    if (buyNowFlag === "true" && productId) {
      setIsBuyNow(true);
      setBuyNowProduct(productId);
      setBuyNowQuantity(parseInt(quantity) || 1);
      // Clear any selected items for regular cart
      setSelectedItems([]);
    }
  }, []);

  useEffect(() => {
    if (cartData && Array.isArray(cartData)) {
      setLocalCartData(
        cartData.map((item) => ({
          ...item,
          selected: selectedItems.includes(item.id),
        }))
      );
    }
  }, [cartData, selectedItems]);

  // Set addresses from API data
  useEffect(() => {
    if (shippingData && Array.isArray(shippingData)) {
      setAddresses(shippingData);
    }
  }, [shippingData]);

  // Add this function for buy-now orders
  async function handleBuyNow() {
    setOrderStatusLoading(true);

    if (!selectedPayment) {
      showMessage("error", "Please select a payment method");
      setOrderStatusLoading(false);
      return;
    }

    if (!selectedAddress) {
      showMessage("error", "Please select a shipping address");
      setOrderStatusLoading(false);
      return;
    }

    try {
      const { access_token } = getTokens();
      const orderData = {
        product_id: parseInt(buyNowProduct),
        quantity: buyNowQuantity,
        payment_method:
          selectedPayment === "Cash on Delivery" ? "COD" : "ONLINE",
        shipping_id: selectedAddress.shipping_id || selectedAddress.id,
        coupon_code: promoCodeAppied ? promoCode : "",
      };

      const res = await fetch(`${BASE_API_URL}api/orders/buy-now/`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        showMessage("error", errorData[0] || errorData.detail || "Something went wrong");
        return;
      }

      const data = await res.json();

      if (data.order_id) {
        if (selectedPayment === "Cash on Delivery") {
          await getOrderStatus(data.order_id);
          setView("confirmation");
        } else {
          const url = await generateStripeURL(data.order_id);
          if (url) {
            window.location.href = url;
          }
        }
      }
    } catch (error) {
      showMessage("error", error.message || "Something went wrong");
    } finally {
      setOrderStatusLoading(false);
    }
  }

  async function handleApplyPromo() {
    setPromoCodeLoading(true);

    if (!promoCode) {
      showMessage("error", "Please enter a promo code");
      setPromoCodeLoading(false);
      return;
    }

    if (isBuyNow) {
      // Buy Now coupon application
      if (!buyNowProduct) {
        showMessage("error", "No product selected for buy now");
        setPromoCodeLoading(false);
        return;
      }
      console.log(buyNowProduct);

      try {
        const { access_token } = getTokens();
        const res = await fetch(`${BASE_API_URL}api/coupons/apply/`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${access_token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            code: promoCode,
            // product_ids: [parseInt(buyNowProduct)],
            products: [
              { id: parseInt(buyNowProduct), quantity: buyNowQuantity },
            ],
          }),
        });

        if (!res.ok) {
          const data = await res.json();
          showMessage(
            "error",
            data.products || data.code || "Something went wrong"
          );
          return;
        }

        const data = await res.json();

        if (data.discount_type) {
          setPromoData(data);
          setPromoCodeApplied(true);
          showMessage("success", "Promo code applied successfully!");
        }
      } catch (error) {
        showMessage("error", error.message || "Something went wrong");
      } finally {
        setPromoCodeLoading(false);
      }
    } else {
      // Regular cart coupon application
      if (selectedItems.length === 0) {
        showMessage("error", "Please select at least one item");
        setPromoCodeLoading(false);
        return;
      }
      // const itemsss = selectedItems.map((id) => {
      //   const item = localCartData.find((item) => item.id === id);
      //   return item ? {item.product} : null;
      // });
      console.log(selectedItems);
      // console.log(itemsss);
      try {
        const { access_token } = getTokens();
        const res = await fetch(`${BASE_API_URL}api/coupons/apply/`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${access_token}`,
            "Content-Type": "application/json",
          },
          // body: JSON.stringify({
          //   code: promoCode,
          //   products: selectedItems
          //     .map((id) => {
          //       const item = localCartData.find((item) => item.id === id);
          //       return item ? item.product : null;
          //     })
          //     .filter((id) => id !== null),
          // }),
          body: JSON.stringify({
            code: promoCode,
            products: selectedItems
              .map((id) => {
                const item = localCartData.find(
                  (item) => item.id === Number(id)
                );
                return item
                  ? {
                    id: item.product, // product id
                    quantity: item.quantity, // correct quantity
                  }
                  : null;
              })
              .filter((item) => item !== null),
          }),
        });

        if (!res.ok) {
          const data = await res.json();
          showMessage(
            "error",
            data.products || data.code || "Something went wrong"
          );
          return;
        }

        const data = await res.json();

        if (data.discount_type) {
          setPromoData(data);
          setPromoCodeApplied(true);
          showMessage("success", "Promo code applied successfully!");
        }
      } catch (error) {
        showMessage("error", error.message || "Something went wrong");
      } finally {
        setPromoCodeLoading(false);
      }
    }
  }

  async function handleRegularOrder() {
    setOrderStatusLoading(true);

    if (!selectedPayment) {
      showMessage("error", "Please select a payment method");
      setOrderStatusLoading(false);
      return;
    }

    try {
      const { access_token } = getTokens();
      const orderData = {
        shipping_id: selectedAddress.shipping_id || selectedAddress.id,
        cart_item_ids: selectedItems,
        payment_method:
          selectedPayment === "Cash on Delivery" ? "COD" : "ONLINE",
      };

      // Add promo code to order data if applied
      if (promoCodeAppied && promoCode) {
        orderData.coupon_code = promoCode;
      }

      const res = await fetch(`${BASE_API_URL}api/orders/place/`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        showMessage("error", errorData.detail || "Something went wrong");
        return;
      }

      const data = await res.json();

      if (data.order_id) {
        if (selectedPayment === "Cash on Delivery") {
          await getOrderStatus(data.order_id);
          setView("confirmation");
        } else {
          const url = await generateStripeURL(data.order_id);
          if (url) {
            window.location.href = url;
          }
        }
      }
    } catch (error) {
      showMessage("error", error.message || "Something went wrong");
    } finally {
      setOrderStatusLoading(false);
    }
  }

  async function placeOrder() {
    if (isBuyNow) {
      await handleBuyNow();
    } else {
      await handleRegularOrder();
    }
  }

  const [orderStatus, setOrderStatus] = useState([]);
  const searchParams = useSearchParams();
  const [orderStatusLoading, setOrderStatusLoading] = useState(false);
  const order_id = searchParams.get("order_id");

  useEffect(() => {
    if (order_id) {
      getOrderStatus();
    }
  }, [order_id]);

  async function getOrderStatus(order_id_param) {
    // Rename parameter
    setOrderStatusLoading(true);
    try {
      const orderId = order_id_param || order_id; // Use parameter or state
      const res = await fetch(BASE_API_URL + `api/orders/${orderId}/`, {
        method: "GET",
        headers: {
          Authorization: "Bearer " + getTokens().access_token,
          "Content-Type": "application/json", // Add this line
        },
      });

      if (!res.ok) {
        showMessage("error", "Something went wrong");
        return;
      }

      const data = await res.json(); // Add 'await' here
      setOrderStatus(data);
      setView("confirmation");
    } catch (error) {
      showMessage("error", error.message || "Something went wrong");
    } finally {
      setOrderStatusLoading(false);
    }
  }

  async function generateStripeURL(order_id) {
    setOrderStatusLoading(true);
    try {
      const res = await fetch(
        BASE_API_URL + "api/payment/create-checkout-session/",
        {
          method: "POST",
          headers: {
            Authorization: "Bearer " + getTokens().access_token,
            "Content-Type": "application/json", // Add this line
          },
          body: JSON.stringify({
            order_id: order_id,
          }),
        }
      );

      if (!res.ok) {
        showMessage("error", "Something went wrong");
        return null; // Return null on error
      }

      const data = await res.json(); // Add 'await' here
      return data.url;
    } catch (error) {
      showMessage("error", error.message || "Something went wrong");
      return null; // Return null on error
    } finally {
      setOrderStatusLoading(false);
    }
  }

  const handleQuantityChange = (() => {
    // Private variables for this function only
    const pendingUpdates = new Map(); // itemId -> quantity
    let debounceTimer = null;
    const DEBOUNCE_DELAY = 500; // Reduced to 500ms for better UX

    // Batch update function
    const batchUpdateBackend = async () => {
      if (pendingUpdates.size === 0) return;

      const updates = Array.from(pendingUpdates.entries());
      pendingUpdates.clear();

      try {
        const { access_token } = getTokens();

        // Send all updates at once
        const updatePromises = updates.map(async ([itemId, quantity]) => {
          try {
            const response = await fetch(`${BASE_API_URL}api/cart/${itemId}/`, {
              method: "PATCH",
              headers: {
                Authorization: `Bearer ${access_token}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ quantity }),
            });

            if (!response.ok) {
              const errorData = await response.json();
              console.log(errorData.quantity)
              throw new Error(errorData.quantity?.[0] || "Something went wrong");
            }

            return await response.json();
          } catch (error) {
            showMessage("error", error.message);
            // Re-throw to maintain Promise rejection for Promise.all behavior
            throw error;
          }
        });

        await Promise.all(updatePromises);

        // If all updates succeed, we don't need to update UI again
        // since we already updated it optimistically

      } catch (err) {
        console.error("Error in batch update:", err);

        // On error, refresh from server to sync state
        await getCartItems();
        setError("Failed to update cart items. Changes reverted.");
      }
    };

    // Return the actual handler function
    return async (id, action) => {
      const item = cartData.find((item) => item.id === id);
      if (!item) return;

      let newQuantity = item.quantity;
      if (action === "increment") {
        newQuantity = item.quantity + 1;
      } else if (action === "decrement" && item.quantity > 1) {
        newQuantity = item.quantity - 1;
      }

      // Reset promo code state
      setPromoCode("");
      setPromoCodeApplied(false);
      setPromoData(null);

      // Immediate UI update (optimistic update)
      setCartData((prev) => {
        if (!Array.isArray(prev)) return prev;
        return prev.map((item) => {
          if (item.id === id) {
            return { ...item, quantity: newQuantity };
          }
          return item;
        });
      });

      // Add to pending updates
      pendingUpdates.set(id, newQuantity);

      // Clear existing timer and set new one
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }

      debounceTimer = setTimeout(() => {
        batchUpdateBackend();
      }, DEBOUNCE_DELAY);
    };
  })();

  useEffect(() => {
    const loadAddresses = async () => {
      try {
        const addresses = await getShippingAddresses();
        setAddresses(addresses || []);
      } catch (err) {
        console.error("Failed to load addresses:", err);
      }
    };

    loadAddresses();
  }, []);

  const [addresses, setAddresses] = useState([]);

  const [selectedAddress, setSelectedAddress] = useState(null);

  const [buyNowProductDetails, setBuyNowProductDetails] = useState(null);

  // Add useEffect to fetch product details for buy-now
  useEffect(() => {
    if (isBuyNow && buyNowProduct) {
      fetchProductDetails(buyNowProduct);
    }
  }, [isBuyNow, buyNowProduct]);

  async function fetchProductDetails(productId) {
    try {
      const { access_token } = getTokens();
      const response = await fetch(
        `${BASE_API_URL}api/user/products/${productId}/`,
        {
          headers: {
            Authorization: `Bearer ${access_token}`,
          },
        }
      );
      if (response.ok) {
        const product = await response.json();
        setBuyNowProductDetails(product);
      }
    } catch (error) {
      console.error("Error fetching product details:", error);
    }
  }

  // Order summary data
  const currentSelectedItems = isBuyNow
    ? buyNowProductDetails
      ? [
        {
          ...buyNowProductDetails,
          quantity: buyNowQuantity,
          price: buyNowProductDetails.discounted_price,
          total_price: buyNowProductDetails.discounted_price * buyNowQuantity,
        },
      ]
      : []
    : localCartData.filter((item) => selectedItems.includes(item.id));
  // Update these calculations to handle both buy-now and regular cart with coupons
  const subtotal = isBuyNow
    ? buyNowProductDetails
      ? buyNowProductDetails.discounted_price * buyNowQuantity
      : 0
    : currentSelectedItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

  // Calculate discount amount and final total based on promo data
  const discountAmount = promoData
    ? isBuyNow
      ? parseFloat(promoData.total_amount || subtotal) -
      parseFloat(promoData.final_amount || subtotal)
      : parseFloat(promoData.total_amount) - parseFloat(promoData.final_amount)
    : 0;

  const finalTotal = promoData ? parseFloat(promoData.final_amount) : subtotal;

  const handleBuyNowQuantityChange = (action) => {
    if (action === "increment") {
      setBuyNowQuantity((prev) => prev + 1);
    } else if (action === "decrement") {
      setBuyNowQuantity((prev) => Math.max(1, prev - 1));
    }

    // Reset coupon when quantity changes
    setPromoCode("");
    setPromoCodeApplied(false);
    setPromoData(null);
  };

  // Add this useEffect hook near the top of your ShoppingCart component
  useEffect(() => {
    // Scroll to top whenever view changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view]);

  // Helper validation functions
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isValidPhoneNumber = (phone) => {
    // Basic phone validation - adjust regex based on your requirements
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  const handleSaveAddress = async (
    addressData,
    isEdit = false,
    addressId = null
  ) => {
    try {

      const fieldValidations = [
        {
          field: 'fullName',
          value: addressData.fullName,
          message: 'Please enter your full name',
          validate: (val) => {
            const name = val?.trim() || '';
            return name.length >= 2 &&
              name.length <= 100 &&
              /^[a-zA-Z\s\-'.]+$/.test(name) && // Allows letters, spaces, hyphens, apostrophes
              name.split(' ').filter(part => part.length > 0).length >= 2; // At least two name parts
          },
          customMessage: (val) => {
            const name = val?.trim() || '';
            if (name.length < 2) return 'Full name must be at least 2 characters long';
            if (name.length > 100) return 'Full name cannot exceed 100 characters';
            if (!/^[a-zA-Z\s\-'.]+$/.test(name)) return 'Full name can only contain letters, spaces, hyphens, and apostrophes';
            if (name.split(' ').filter(part => part.length > 0).length < 2) return 'Please enter both first and last name';
            return 'Please enter your full name';
          }
        },
        {
          field: 'phoneNumber',
          value: addressData.phoneNumber,
          message: 'Please enter a valid phone number',
          validate: (val) => {
            const phone = val?.trim() || '';
            const cleaned = phone.replace(/\D/g, ''); // Remove non-digits
            return cleaned.length >= 10 &&
              cleaned.length <= 15 &&
              isValidPhoneNumber(phone);
          },
          customMessage: (val) => {
            const phone = val?.trim() || '';
            const cleaned = phone.replace(/\D/g, '');
            if (cleaned.length < 10) return 'Phone number must be at least 10 digits';
            if (cleaned.length > 15) return 'Phone number cannot exceed 15 digits';
            if (!isValidPhoneNumber(phone)) return 'Please enter a valid phone number format';
            return 'Please enter a valid phone number';
          }
        },
        {
          field: 'city',
          value: addressData.city,
          message: 'Please select a city',
          validate: (val) => {
            const city = val?.trim() || '';
            return city.length >= 2 &&
              city.length <= 50 &&
              /^[a-zA-Z\s\-']+$/.test(city);
          },
          customMessage: (val) => {
            const city = val?.trim() || '';
            if (!city) return 'Please select a city';
            if (city.length < 2) return 'City name must be at least 2 characters long';
            if (city.length > 50) return 'City name cannot exceed 50 characters';
            if (!/^[a-zA-Z\s\-']+$/.test(city)) return 'City name can only contain letters, spaces, and hyphens';
            return 'Please select a city';
          }
        },
        {
          field: 'streetAddress',
          value: addressData.streetAddress,
          message: 'Please enter your street address',
          validate: (val) => {
            const address = val?.trim() || '';
            return address.length >= 5 &&
              address.length <= 200 &&
              /^[a-zA-Z0-9\s\-\#\.\,]+$/.test(address);
          },
          customMessage: (val) => {
            const address = val?.trim() || '';
            if (address.length < 5) return 'Street address must be at least 5 characters long';
            if (address.length > 200) return 'Street address cannot exceed 200 characters';
            if (!/^[a-zA-Z0-9\s\-\#\.\,]+$/.test(address)) return 'Street address contains invalid characters';
            return 'Please enter your street address';
          }
        },
        {
          field: 'zipCode',
          value: addressData.zipCode,
          message: 'Please enter a valid zip code',
          validate: (val) => {
            const zipCode = val?.trim() || '';
            return zipCode.length >= 3 &&
              zipCode.length <= 10 &&
              /^[a-zA-Z0-9\-\s]+$/.test(zipCode);
          },
          customMessage: (val) => {
            const zipCode = val?.trim() || '';
            if (zipCode.length < 3) return 'Zip code must be at least 3 characters long';
            if (zipCode.length > 10) return 'Zip code cannot exceed 10 characters';
            if (!/^[a-zA-Z0-9\-\s]+$/.test(zipCode)) return 'Zip code can only contain letters, numbers, and hyphens';
            return 'Please enter a valid zip code';
          }
        },
        {
          field: 'apartment',
          value: addressData.apartment,
          message: 'Please enter apartment/suite number',
          validate: (val) => {
            const apartment = val?.trim() || '';
            return apartment.length >= 1 && // Reduced minimum length
              apartment.length <= 20 &&
              /^[a-zA-Z0-9\-\#\s]+$/.test(apartment);
          },
          customMessage: (val) => {
            const apartment = val?.trim() || '';
            if (!apartment) return 'Please enter apartment/suite number';
            if (apartment.length > 20) return 'Apartment number cannot exceed 20 characters';
            if (!/^[a-zA-Z0-9\-\#\s]+$/.test(apartment)) return 'Apartment number contains invalid characters';
            return 'Please enter apartment/suite number';
          },
          optional: true // Mark as optional if not always required
        },
        {
          field: 'floor',
          value: addressData.floor,
          message: 'Please enter floor number',
          validate: (val) => {
            const floor = val?.trim() || '';
            if (!floor) return true; // Optional field
            return floor.length >= 1 &&
              floor.length <= 10 &&
              /^[a-zA-Z0-9\-\s]+$/.test(floor);
          },
          customMessage: (val) => {
            const floor = val?.trim() || '';
            if (floor.length > 10) return 'Floor number cannot exceed 10 characters';
            if (!/^[a-zA-Z0-9\-\s]+$/.test(floor)) return 'Floor number contains invalid characters';
            return 'Please enter floor number';
          },
          optional: true // Mark as optional
        }
      ];

      // Check each field individually and show specific error
      for (const validation of fieldValidations) {
        // Skip validation if field is optional and empty
        if (validation.optional && (!validation.value || validation.value.trim() === '')) {
          continue;
        }

        if (!validation.validate(validation.value)) {
          const errorMessage = validation.customMessage ? validation.customMessage(validation.value) : validation.message;
          showMessage("error", errorMessage);
          return;
        }
      }

      // Validate email if provided
      if (addressData.email && !isValidEmail(addressData.email)) {
        showMessage("error", "Please enter a valid email address");
        return;
      }

      // For edit operations, validate addressId
      if (isEdit && !addressId) {
        showMessage("error", "Address ID is required for editing");
        return;
      }

      // Prepare clean data
      const cleanAddressData = {
        fullName: addressData.fullName.trim(),
        phoneNumber: addressData.phoneNumber.trim(),
        email: addressData.email?.trim() || '',
        city: addressData.city.trim(),
        streetAddress: addressData.streetAddress.trim(),
        apartment: addressData.apartment?.trim() || null, // Use null instead of empty string
        floor: addressData.floor?.trim() || null, // Use null instead of empty string
        zipCode: addressData.zipCode.trim()
      };

      let result;

      if (isEdit && addressId) {
        result = await updateShippingAddress(addressId, cleanAddressData);
        setAddresses((prev) =>
          prev.map((addr) => (addr.id === addressId ? result : addr))
        );
      } else {
        result = await createShippingAddress(cleanAddressData);
        setAddresses((prev) => [...prev, result]);
        setSelectedAddress(result);
      }

      setShowAddressForm(false);
      setShowAddressModal(false);
      setEditingAddress(null);
      showMessage("success", "Address saved successfully!");

    } catch (err) {
      console.error("Save address error:", err);
      showMessage("error", err.message || "Failed to save address");
    }
  };



  const handleDeleteAddress = async (addressId) => {
    try {
      await deleteShippingAddress(addressId);
      setAddresses((prev) => prev.filter((addr) => addr.shipping_id !== addressId));
      if (selectedAddress?.shipping_id === addressId) {
        setSelectedAddress(null);
      }
      getShippingAddresses()
      showMessage("success", "Address deleted successfully!");
    } catch (err) {
      showMessage("error", err.message || "Failed to delete address");
    }
  };

  const handleSelectItem = (id) => {
    setPromoData(null);
    setPromoCodeApplied(false);
    setSelectedItems((prev) => {
      if (prev.includes(id)) {
        return prev.filter((itemId) => itemId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleSelectAll = (select) => {
    if (select) {
      setSelectedItems(localCartData.map((item) => item.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      await deleteCartItem(id);
      setShowDeleteModal(false);
      setSelectedItems((prev) => prev.filter((itemId) => itemId !== id));
    } catch (err) {
      showMessage("error", err.message || "Failed to delete item");
    }
  };

  const openDeleteModal = (item) => {
    setItemToDelete(item);
    setShowDeleteModal(true);
  };

  const handleProceedToCheckout = () => {
    if (currentSelectedItems.length > 0) {
      if (buyNowProductDetails && buyNowProductDetails.available_stock < buyNowQuantity) {
        return showMessage("error", "Not enough stock available")
      }

      setView("checkout");
    }
  };

  const handleRemovePromo = () => {
    setPromoCode("");
    setPromoCodeApplied(false);
    setPromoData(null);
  };

  const handleProceedToPayment = () => {
    if (selectedAddress) {
      setView("payment");
    } else {
      showMessage("error", "Please select address first")
    }
  };

  const handleConfirmOrder = () => {
    setView("confirmation");
  };

  if (orderStatusLoading) {
    return (
      <div className="min-h-screen">
        <Loader />
      </div>
    );
  }

  // Render functions for different views
  const renderCartView = () => (
    <>
      <div className="flex justify-between items-start mb-8">
        <div>
          <h3 className="text-2xl font-bold">
            {isBuyNow ? "Buy Now" : "Shopping Cart"}
          </h3>
          <small className="mb-8 text-gray-500">
            {isBuyNow
              ? "1 Item in your order"
              : `${localCartData.length} Items in your cart`}
          </small>
        </div>
        <Link
          href={"/"}
          className="flex lg:hidden items-center gap-2 !px-5 btn-secondary text-btn"
        >
          <ArrowLeft size={18} />
          Continue Shopping
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mb-10 ">
        {/* Cart Items Section */}
        <div className="w-full lg:w-2/3 relative">
          {/* Background gradient circles - positioned at bottom */}
          <div className="absolute inset-0 overflow-hidden -z-10 flex items-end">
            <div
              className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-20 w-40 h-40 rounded-full opacity-70 blur-xl"
              style={{ backgroundColor: "#657e5f" }}
            />
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full opacity-70 blur-xl"
              style={{ backgroundColor: "#74488d" }}
            />
          </div>

          {/* Glass morphism overlay */}
          <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl -z-5" />
          <div className="rounded-lg shadow-sm w-full mb-4">
            {isBuyNow ? (
              // Buy Now Single Item
              <>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-6 py-5">
                  <div className="flex items-center gap-5 w-full sm:w-auto">
                    <input
                      type="checkbox"
                      className="cursor-pointer scale-125 mr-2"
                      checked={true}
                      readOnly
                    />
                    <img
                      src={buyNowProductDetails?.image}
                      alt={buyNowProductDetails?.name}
                      className="w-24 h-28 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h5 className="!text-lg font-semibold">
                        {buyNowProductDetails?.title || "Loading..."}
                      </h5>
                      <p className="font-medium">
                        $
                        {buyNowProductDetails
                          ? (
                            buyNowProductDetails.discounted_price *
                            buyNowQuantity
                          ).toFixed(2)
                          : "0.00"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-normal">
                    <div className="flex items-center rounded">
                      <button
                        onClick={() => handleBuyNowQuantityChange("decrement")}
                        className="bg-primary px-2 py-2 rounded-tl-md rounded-bl-md transition text-white"
                      >
                        -
                      </button>
                      <span className="px-4 py-2 bg-primary text-white">
                        {buyNowQuantity}
                      </span>
                      <button
                        onClick={() => handleBuyNowQuantityChange("increment")}
                        className="bg-primary rounded-tr-md rounded-br-md px-2 py-2 transition text-white"
                      >
                        +
                      </button>
                    </div>
                    <Trash
                      className="cursor-pointer hover:text-red-500 transition"
                      onClick={() => {
                        // Redirect to home or clear buy-now mode
                        window.location.href = "/";
                      }}
                    />
                  </div>
                </div>
                <hr className="border-t border-gray-700" />
              </>
            ) : (
              // Regular Cart Items
              <>
                <div className="flex items-center px-6 py-4 border-b border-gray-700">
                  <input
                    type="checkbox"
                    className="cursor-pointer scale-125 mr-4"
                    checked={
                      localCartData.length > 0 &&
                      selectedItems.length === localCartData.length
                    }
                    onChange={(e) => handleSelectAll(e.target.checked)}
                  />
                  <span>Select all items</span>
                </div>

                {(cartLoading && <Loader />) || (
                  <>
                    {(localCartData.length > 0 &&
                      localCartData.map((item) => (
                        <div key={item.id}>
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-6 py-5">
                            <div className="flex items-center gap-5 w-full sm:w-auto">
                              <input
                                type="checkbox"
                                className="cursor-pointer scale-125 mr-2"
                                checked={selectedItems.includes(item.id)}
                                onChange={() => handleSelectItem(item.id)}
                              />
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-24 h-28 object-cover rounded"
                              />
                              <div className="flex-1">
                                <h5 className="!text-lg font-semibold">
                                  {item.product_name}
                                </h5>
                                <p className="font-medium">
                                  ${item.total_price.toFixed(2)}
                                </p>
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
                      ))) || (
                        <p className="text-center mt-5">
                          No product found in cart
                        </p>
                      )}
                  </>
                )}
              </>
            )}
          </div>

          <Link href={'/'} className="hidden lg:flex m-2 items-center gap-2 !px-5 btn-secondary text-btn">
            <ArrowLeft size={18} />
            <p className="text-white">Continue Shopping</p>
          </Link>
        </div>

        {/* Order Summary Section */}
        <div className="w-full lg:w-1/3">
          <div className="p-6 rounded-lg shadow-sm relative h-full">
            {/* Background gradient circles - positioned at bottom */}
            <div className="absolute inset-0 overflow-hidden -z-10 flex items-end">
              <div
                className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-20 w-40 h-40 rounded-full opacity-70 blur-xl"
                style={{ backgroundColor: "#657e5f" }}
              />
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full opacity-70 blur-xl"
                style={{ backgroundColor: "#74488d" }}
              />
            </div>

            {/* Glass morphism overlay */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl -z-5" />
            <h4 className="text-xl font-bold mb-6">Order Summary</h4>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <p className="">
                  Subtotal (
                  {isBuyNow
                    ? `${buyNowQuantity} item`
                    : `${currentSelectedItems.reduce(
                      (sum, item) => sum + item.quantity,
                      0
                    )} items`}
                  )
                </p>
                <p className="font-semibold">
                  $
                  {isBuyNow
                    ? buyNowProductDetails
                      ? (
                        buyNowProductDetails.discounted_price * buyNowQuantity
                      ).toFixed(2)
                      : "0.00"
                    : subtotal.toFixed(2)}
                </p>
              </div>

              {promoData && (
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <p className="text-green-400 font-medium text-sm">
                        Coupon Applied
                      </p>
                    </div>
                    <p className="text-green-400 font-semibold text-sm">
                      {promoCode}
                    </p>
                  </div>
                  <p className="text-green-300 text-xs">{promoData.message}</p>
                  <div className="flex justify-between items-center">
                    <p className="text-green-400 text-sm">Discount:</p>
                    <p className="font-semibold text-green-400">
                      -${discountAmount.toFixed(2)}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <hr className="border-t border-gray-700 my-4" />

            <div className="flex justify-between items-center mb-6">
              <p className="text-lg font-semibold">Total</p>
              <div className="text-right">
                {promoData && (
                  <p className="text-sm text-gray-400 line-through">
                    $
                    {isBuyNow
                      ? buyNowProductDetails
                        ? (
                          buyNowProductDetails.discounted_price *
                          buyNowQuantity
                        ).toFixed(2)
                        : "0.00"
                      : subtotal.toFixed(2)}
                  </p>
                )}
                <p className="text-lg font-bold text-green-400">
                  $
                  {isBuyNow
                    ? promoData
                      ? parseFloat(promoData.final_amount).toFixed(2)
                      : buyNowProductDetails
                        ? (
                          buyNowProductDetails.discounted_price * buyNowQuantity
                        ).toFixed(2)
                        : "0.00"
                    : finalTotal.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Promo code section - you may want to disable for buy-now or keep it */}
            <div className="mb-2">
              <label
                htmlFor="promo"
                className="block mb-2 text-sm font-medium text-gray-400"
              >
                Promo Code
              </label>
              <div className="flex gap-2 flex-wrap">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter promo code"
                  disabled={promoCodeAppied}
                  className={`h-12 px-4 bg-transparent border !text-[white] rounded focus:outline-none focus:ring-1 flex-1 ${promoCodeAppied
                    ? "border-green-500 bg-green-500/5"
                    : "border-gray-400 focus:ring-primary"
                    }`}
                />
                {promoCodeAppied ? (
                  <button
                    onClick={handleRemovePromo}
                    className="h-12 px-6 bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
                    type="button"
                  >
                    Remove
                  </button>
                ) : (
                  <button
                    onClick={handleApplyPromo}
                    disabled={promoCodeLoading}
                    className="h-12 px-6 bg-white hover:bg-gray-100 text-[black] rounded transition-colors disabled:opacity-50"
                    type="button"
                  >
                    {promoCodeLoading ? "Applying..." : "Apply"}
                  </button>
                )}
              </div>
            </div>

            <button
              className="btn !w-full mt-2"
              onClick={handleProceedToCheckout}
              disabled={isBuyNow ? false : currentSelectedItems.length === 0}
            >
              {isBuyNow ? "Proceed to Checkout" : "Proceed to Checkout"}
              {console.log(localCartData)}
            </button>

            <div className="mt-4 text-xs text-center text-gray-400">
              <small className="flex text-xs items-center justify-center gap-1">
                Secure fast shipping • Easy returns • 30-day guarantee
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
            {isBuyNow
              ? `1 Item selected (Buy Now)`
              : `${selectedItems.length} Items selected`}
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
                style={{ backgroundColor: "#657e5f" }}
              />
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full opacity-70 blur-xl"
                style={{ backgroundColor: "#74488d" }}
              />
            </div>

            {/* Glass morphism overlay */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl -z-5" />

            <h4 className="text-lg font-bold mb-4">
              {isBuyNow ? "Product Details" : "Selected Items"}
            </h4>

            {isBuyNow ? (
              <div className="space-y-4">
                {buyNowProductDetails && (
                  <div className="flex items-center gap-4 py-4 border-b border-gray-700">
                    <img
                      src={buyNowProductDetails.image}
                      alt={buyNowProductDetails.product_name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h5 className="font-medium">
                        {buyNowProductDetails.product_name}
                      </h5>
                      <p className="text-sm text-gray-400">
                        Qty: {buyNowQuantity}
                      </p>
                      <p className="text-sm text-gray-400">
                        Price: ${buyNowProductDetails.discounted_price} ×{" "}
                        {buyNowQuantity} = $
                        {(
                          buyNowProductDetails.discounted_price * buyNowQuantity
                        ).toFixed(2)}
                      </p>
                    </div>
                    <p className="font-medium">
                      $
                      {(
                        buyNowProductDetails.discounted_price * buyNowQuantity
                      ).toFixed(2)}
                    </p>
                  </div>
                )}
                {!buyNowProductDetails && (
                  <div className="text-center py-8">
                    <p className="text-gray-400">Loading product details...</p>
                  </div>
                )}
              </div>
            ) : (
              localCartData
                .filter((item) => selectedItems.includes(item.id))
                .map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 py-4 border-b border-gray-700 last:border-0"
                  >
                    <img
                      src={item.image}
                      alt={item.product_name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h5 className="font-medium">{item.product_name}</h5>
                      <p className="text-sm text-gray-400">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="font-medium">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))
            )}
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
              {selectedAddress ? "Change Address" : "Add Address"}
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
                style={{ backgroundColor: "#657e5f" }}
              />
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full opacity-70 blur-xl"
                style={{ backgroundColor: "#74488d" }}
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
                  <p>{selectedAddress.full_name}</p>
                  <p className="text-gray-400">
                    {selectedAddress.street_address}
                  </p>
                  <p className="text-gray-400">
                    {selectedAddress.city}, {selectedAddress.zipcode}
                  </p>
                  <p className="text-gray-400">{selectedAddress.phone_no}</p>
                </div>
              </div>
            )}

            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <p className="">Subtotal</p>
                <p className="font-semibold">
                  $
                  {isBuyNow
                    ? buyNowProductDetails
                      ? (
                        buyNowProductDetails.discounted_price * buyNowQuantity
                      ).toFixed(2)
                      : "0.00"
                    : subtotal.toFixed(2)}
                </p>
              </div>

              {promoData && (
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <p className="text-green-400 font-medium text-sm">
                        Coupon Applied
                      </p>
                    </div>
                    <p className="text-green-400 font-semibold text-sm">
                      {promoCode}
                    </p>
                  </div>
                  <p className="text-green-300 text-xs">{promoData.message}</p>
                  <div className="flex justify-between items-center">
                    <p className="text-green-400 text-sm">
                      Discount ({promoData.discount_value}% off)
                    </p>
                    <p className="font-semibold text-green-400">
                      -${discountAmount.toFixed(2)}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <hr className="border-t border-gray-700 my-4" />

            <div className="flex justify-between items-center mb-6">
              <p className="text-lg font-semibold">Total</p>
              <div className="text-right">
                {promoData && (
                  <p className="text-sm text-gray-400 line-through">
                    $
                    {isBuyNow
                      ? buyNowProductDetails
                        ? (
                          buyNowProductDetails.discounted_price *
                          buyNowQuantity
                        ).toFixed(2)
                        : "0.00"
                      : subtotal.toFixed(2)}
                  </p>
                )}
                <p className="text-lg font-bold text-green-400">
                  ${finalTotal.toFixed(2)}
                </p>
              </div>
            </div>

            <button
              className="btn !w-full mt-4"
              onClick={handleProceedToPayment}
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
                style={{ backgroundColor: "#657e5f" }}
              />
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full opacity-70 blur-xl"
                style={{ backgroundColor: "#74488d" }}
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
              onClick={placeOrder}
              disabled={!selectedPayment}
            >
              {orderStatusLoading
                ? "Processing..."
                : isBuyNow
                  ? "Complete Purchase"
                  : "Confirm Order"}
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
                style={{ backgroundColor: "#657e5f" }}
              />
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full opacity-70 blur-xl"
                style={{ backgroundColor: "#74488d" }}
              />
            </div>

            {/* Glass morphism overlay */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl -z-5" />
            <h4 className="text-xl font-bold mb-6">Order Summary</h4>

            <div className="mb-6 p-4 border border-gray-300 rounded-lg">
              <h5 className="font-medium mb-2">Shipping to:</h5>
              <div className="text-sm">
                <p>{selectedAddress.full_name}</p>
                <p className="text-gray-400">
                  {selectedAddress.street_address}
                </p>
                <p className="text-gray-400">
                  {selectedAddress.city},{selectedAddress.zipCode}
                </p>
                <p className="text-gray-400">{selectedAddress.phone_no}</p>
              </div>
            </div>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <p className="">Subtotal</p>
                <p className="font-semibold">${subtotal.toFixed(2)}</p>
              </div>

              {promoData && (
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <p className="text-green-400 font-medium text-sm">
                        Coupon Applied
                      </p>
                    </div>
                    <p className="text-green-400 font-semibold text-sm">
                      {promoCode}
                    </p>
                  </div>
                  <p className="text-green-300 text-xs">{promoData.message}</p>
                  <div className="flex justify-between items-center">
                    <p className="text-green-400 text-sm">
                      Discount ({promoData.discount_value}% off)
                    </p>
                    <p className="font-semibold text-green-400">
                      -${discountAmount.toFixed(2)}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <hr className="border-t border-gray-700 my-4" />

            <div className="flex justify-between items-center mb-6">
              <p className="text-lg font-semibold">Total</p>
              <div className="text-right">
                {promoData && (
                  <p className="text-sm text-gray-400 line-through">
                    ${subtotal.toFixed(2)}
                  </p>
                )}
                <p className="text-lg font-bold text-green-400">
                  ${finalTotal.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const renderConfirmationView = (orderStatus) => {
    const address = orderStatus.shipping_address;
    const items = orderStatus.items;
    const subtotal = parseFloat(orderStatus.discounted_amount);
    const discount =
      parseFloat(orderStatus.discounted_amount) -
      parseFloat(orderStatus.final_amount);
    const shipping = 0; // Replace with actual shipping if available
    const tax = 0; // Replace with actual tax if needed
    const total = parseFloat(orderStatus.discounted_amount);

    return (
      <div className="max-w-4xl mx-auto py-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-2">
            Order placed successfully!
          </h1>
          <p className="text-lg text-gray-400">Thank you for your order</p>
        </div>

        <div className="relative rounded-lg p-6 mb-8">
          {/* Background gradient circles */}
          <div className="absolute inset-0 overflow-hidden -z-10 flex items-end">
            <div
              className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-20 w-40 h-40 rounded-full opacity-70 blur-xl"
              style={{ backgroundColor: "#657e5f" }}
            />
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full opacity-70 blur-xl"
              style={{ backgroundColor: "#74488d" }}
            />
          </div>

          <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl -z-5" />
          <h2 className="text-xl font-bold mb-6">Order Details</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <p className="text-sm text-gray-400">Order ID</p>
              <p className="font-medium">{orderStatus.order_number}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Estimated Delivery</p>
              <p className="font-medium">
                {orderStatus?.estimated_delivery
                  ? new Intl.DateTimeFormat("en-US", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }).format(new Date(orderStatus.estimated_delivery))
                  : ""}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Payment Status</p>
              <p className="font-medium">
                {orderStatus.payment_status?.toUpperCase()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Shipping Address</p>
              <p className="font-medium">{address.full_name}</p>
              <p className="font-medium text-sm text-gray-400">
                {address.street_address}
              </p>
              <p className="font-medium text-sm text-gray-400">
                {address.zipcode}
              </p>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-6">
            <h3 className="font-bold mb-4">Items Ordered</h3>
            {items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center py-3 border-b border-gray-700 last:border-0"
              >
                <div className="flex items-center gap-4">
                  {/* Replace `item.image` with actual image if available */}
                  <div className="w-16 h-16 bg-gray-200 flex items-center justify-center rounded">
                    <Image
                      src={item.product.images && item.product.images[0] || ""}
                      alt="product image"
                      width={400}
                      height={400}
                      className="object-center"
                    />
                  </div>
                  <div>
                    <p className="font-medium">{item.product_name}</p>
                    <p className="text-sm text-gray-400">
                      Qty: {item.quantity}
                    </p>
                  </div>
                </div>
                <p className="font-medium">
                  ${parseFloat(item.price).toFixed(2)}
                  {console.log(item)}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between items-center">
              <p className="">
                Subtotal (
                {currentSelectedItems.reduce(
                  (sum, item) => sum + item.quantity, 0
                )}{" "}
                items)
              </p>
              <p className="font-semibold">${subtotal.toFixed(2)}</p>
            </div>


            {discount !== 0 &&
              (subtotal.toFixed(2) !== promoData
                ? promoData?.final_amount
                : total.toFixed(2)) && (
                <div className="flex justify-between items-center">
                  <p className="text-sm text-green-500">Discount: </p>
                  <p className="font-semibold text-red-500">-${discount}</p>
                </div>
              )}
          </div>

          <hr className="border-t border-gray-700 my-4" />

          <div className="flex justify-between items-center mb-6">
            <p className="text-lg font-semibold">Total</p>
            <p className="text-lg font-bold">
              $
              {promoData
                ? Number(promoData.final_amount).toFixed(2)
                : total.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={`/order-tracking?order_id=${orderStatus.order_number}`}
            className="btn"
          >
            Track My Order
          </Link>
          <Link
            href={"/"}
            className="btn-secondary"
            onClick={() => setView("cart")}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  };

  return (
    <div className="p-4 md:p-6 text-gray-100">
      {/* Render current view */}
      {view === "cart" && renderCartView()}
      {view === "checkout" && renderCheckoutView()}
      {view === "payment" && renderPaymentView()}
      {view === "confirmation" && renderConfirmationView(orderStatus)}

      {/* Delete Modal */}
      <DeleteModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => deleteCartItem(itemToDelete?.id)}
        itemName={itemToDelete?.name}
      />

      {/* Address Modal */}
      {showAddressModal && (
        <div className="fixed inset-0 bg-[black]/60 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-lg admin p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4 ">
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
              <>
                <AddressForm
                  onSave={handleSaveAddress}
                  onCancel={() => {
                    setShowAddressForm(false);
                    setEditingAddress(null);
                  }}
                  initialData={editingAddress || {}}
                  loading={loading}
                />
              </>
            ) : (
              <>
                {addresses.length > 0 ? (
                  <>
                    {addresses.map((address) => (
                      <AddressCard
                        key={address.id}
                        setShowAddressModal={setShowAddressForm}
                        address={address}
                        isSelected={
                          selectedAddress &&
                          selectedAddress.shipping_id === address.shipping_id
                        }
                        onSelect={setSelectedAddress}
                        onEdit={() => {
                          setEditingAddress(address);
                          setShowAddressForm(true);

                          console.log("address edinting", showAddressForm)
                        }}
                        onDelete={handleDeleteAddress}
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
