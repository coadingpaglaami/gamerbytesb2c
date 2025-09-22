import { Clock, Heart, Star } from "lucide-react";
import Link from "next/link";
import { motion } from 'framer-motion';
import { useState } from 'react';
import { getTokens } from "@/utils/cookies";
import { BASE_API_URL } from "@/utils/static";
import { useUserNotification } from "@/context/UserNotificationContext";

export const ProductCard = ({ product, imageId }) => {
  // Generate random image URL between 1-15
  const imageUrl = product.image;
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isBuyingNow, setIsBuyingNow] = useState(false);
  const { showMessage } = useUserNotification()


  async function toggleWishList(product, isWishlisted = false) {
    try {
      let res;
      let successMessage;

      if (isWishlisted) {
        // Remove from wishlist
        res = await fetch(`${BASE_API_URL}b2c/api/wishlist/${product.id}/delete/`, {
          method: "DELETE",
          headers: {
            "Authorization": "Bearer " + getTokens().access_token,
            "Content-Type": "application/json"
          }
        });
        successMessage = "Removed from wishlist";
      } else {
        // Add to wishlist
        res = await fetch(`${BASE_API_URL}b2c/api/wishlist/`, {
          method: "POST",
          headers: {
            "Authorization": "Bearer " + getTokens().access_token,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            product_id: product.id
          })
        });
        successMessage = "Added to wishlist";
      }

      // Check if the request was successful
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(
          errorData.message ||
          errorData.error ||
          `Request failed with status ${res.status}`
        );
      }

      const data = await res.json();

      // Show success message
      showMessage("success", successMessage);

      // Return the new wishlist state and data
      return {
        isWishlisted: !isWishlisted,
        data: data
      };

    } catch (error) {
      console.error("Wishlist toggle error:", error);
      showMessage("error", error.message || "Something went wrong");

      // Return current state on error
      return {
        isWishlisted: isWishlisted,
        error: error.message
      };
    }
  }

  async function addToCart() {
    setIsAddingToCart(true);
    try {
      // Get access token (you'll need to implement getTokens() function)
      const tokens = getTokens(); // This should be implemented in your auth context
      const accessToken = tokens?.access_token;

      if (!accessToken) {
        // Redirect to login if not authenticated
        window.location.href = "/login";
        return;
      }

      const response = await fetch(BASE_API_URL + 'api/cart/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          product_id: product.id.toString(),
          quantity: 1
        })
      });

      if (response.ok) {
        // Show success feedback (you could add a toast notification here)
        console.log('Product added to cart successfully');
        showMessage("success", 'Product added to cart successfully')

      } else {
        const error = await response.json()
        console.log(error.detail)
        throw new Error(error.detail || 'Failed to add product to cart');
      }
    } catch (error) {
      showMessage("error", error.message || 'Failed to add product to cart. Please try again.')
    } finally {
      setIsAddingToCart(false);
    }
  }

  async function buyNow() {
    setIsBuyingNow(true);
    try {
      // First add to cart
      const tokens = getTokens();
      const accessToken = tokens?.access_token;

      if (!accessToken) {
        window.location.href = "/login";
        return;
      }

      const response = await fetch(BASE_API_URL + 'api/cart/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          product_id: product.id.toString(),
          quantity: 1
        })
      });

      if (response.ok) {
        // Then redirect to cart page
        window.location.href = "/cart";
      } else {
        throw new Error('Failed to add product to cart');
      }
    } catch (error) {
      console.error('Error in buy now:', error);
      alert('Failed to process your request. Please try again.');
    } finally {
      setIsBuyingNow(false);
    }
  }

  return (
    <motion.div
      className="rounded-lg overflow-hidden border border-gray-400 h-full transition-shadow shadow-lg flex flex-col relative"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -20, transition: { duration: 0.2 } }}
    >

      {product.dealEnd && (
        <div className="absolute top-3 left-3 z-20">
          <div className="bg-red-500/90 backdrop-blur-sm text-white px-2 py-1 rounded-md text-xs font-medium">
            <div className="flex items-center gap-1">
              <Clock size={12} />
              <span>Deal Ends</span>
            </div>
            <div className="text-[10px] mt-0.5">
              {new Date(product.dealEnd).toLocaleDateString()}
            </div>
          </div>
        </div>
      )}


      {/* Heart icon in top right corner */}
      <div className="absolute top-3 right-3 z-20" onClick={()=>{
        toggleWishList(product, product.isWishlisted)
      }}>
        <button
          className="p-2 rounded-full bg-black/30 backdrop-blur-sm hover:bg-red-500 transition-colors"
          onClick={() => console.log('Favorite clicked')}
        >
          <Heart size={18} color={product.isWishlisted || 'white'} fill={product.isWishlisted ? 'red' : "gray"} className="text-white" />
        </button>
      </div>

      {/* Background gradient circles - positioned at bottom */}
      <div className="absolute inset-0 overflow-hidden -z-10 flex items-end">
        <div
          className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-20 w-50 h-50 rounded-full opacity-80 blur-xl"
          style={{ backgroundColor: '#657e5f' }}
        />
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-50 h-50 rounded-full opacity-80 blur-xl"
          style={{ backgroundColor: '#74488d' }}
        />
      </div>

      {/* Glass morphism overlay */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl -z-5" />

      <div className="flex flex-col flex-1 p-4 relative z-0">
        <Link href={`/products/${product.id}`} className="flex flex-col flex-1">
          <motion.img
            src={imageUrl}
            alt={product.name}
            className="w-full h-48 object-contain border rounded-lg mb-4"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            loading="lazy"
            decoding="async"
            style={{
              contentVisibility: "auto",
            }}
          />
          <h5 className="font-medium mb-1 text-white line-clamp-2 h-10 overflow-hidden">
            {product.name}
          </h5>

          <div className="flex items-center mb-2">
            <div className="flex items-center mr-2">
              <Star size={16} className="fill-yellow-400 text-yellow-400" />
              <span className="ml-1 text-sm font-medium text-white">
                {product.rating.toFixed(1)}
              </span>
            </div>
            <span className="text-xs text-gray-300">({product.totalRatings})</span>
          </div>

          <p className="text-sm text-gray-300 mb-3 line-clamp-2 flex-1">
            {product.description}
          </p>

          <div className="flex items-end justify-between mb-4 mt-auto">
            <div>
              <span className="text-lg font-bold text-white">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="ml-2 text-sm text-gray-300 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              {product.discount > 0 && (
                <span className="ml-2 text-sm text-green-400">
                  -{product.discount}%
                </span>
              )}
            </div>
          </div>
        </Link>

        <div className="flex flex-col sm:flex-row gap-2 mt-auto">
          <motion.button
            onClick={buyNow}
            disabled={isBuyingNow}
            className="btn !w-full sm:w-1/2 py-2 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: isBuyingNow ? 1 : 1.05 }}
            whileTap={{ scale: isBuyingNow ? 1 : 0.95 }}
          >
            {isBuyingNow ? (
              <div className="flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Processing...
              </div>
            ) : (
              'Buy Now'
            )}
          </motion.button>
          <motion.button
            onClick={addToCart}
            disabled={isAddingToCart}
            className="btn-secondary !w-full sm:w-1/2 py-2 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: isAddingToCart ? 1 : 1.05 }}
            whileTap={{ scale: isAddingToCart ? 1 : 0.95 }}
          >
            {isAddingToCart ? (
              <div className="flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Adding...
              </div>
            ) : (
              'Add Cart'
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};