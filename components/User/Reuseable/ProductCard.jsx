import { Clock, Heart, Star } from "lucide-react";
import Link from "next/link";
import { calcGeneratorDuration, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { getTokens } from "@/utils/cookies";
import { BASE_API_URL } from "@/utils/static";
import { useUserNotification } from "@/context/UserNotificationContext";
import { useRouter } from "next/navigation";


export const ProductCard = ({ product, imageId }) => {
  const imageUrl = product.image;
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isBuyingNow, setIsBuyingNow] = useState(false);
  const [isTogglingWishlist, setIsTogglingWishlist] = useState(false); // Add loading state

  const [localProduct, setLocalProduct] = useState(product); // Add local state
  const { showMessage, getCartItems } = useUserNotification();



  // Update local state when prop changes
  useEffect(() => {
    setLocalProduct(product);
  }, [product]);

  async function toggleWishList(product, isWishlisted = false) {
    if(!getTokens().access_token){
      return showMessage("error", "Please login first")
    }
    setIsTogglingWishlist(true);
    try {
      let res;
      let successMessage;
      if (isWishlisted) {
        res = await fetch(`${BASE_API_URL}api/wishlist/remove/${product.id}/`, {
          method: "DELETE",
          headers: {
            "Authorization": "Bearer " + getTokens().access_token,
            "Content-Type": "application/json"
          }
        });
        successMessage = "Removed from wishlist";
      } else {
        res = await fetch(`${BASE_API_URL}api/wishlist/`, {
          method: "POST",
          headers: {
            "Authorization": "Bearer " + getTokens().access_token,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            product: product.id
          })
        });
        successMessage = "Added to wishlist";
      }

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(
          errorData.message ||
          errorData.error ||
          `Request failed with status ${res.status}`
        );
      }

      const data = await res.json();
      showMessage("success", successMessage);

      // Update local product state immediately
      setLocalProduct(prev => ({
        ...prev,
        in_wishlist: !isWishlisted
      }));

      return {
        isWishlisted: !isWishlisted,
        data: data
      };
    } catch (error) {
      console.error("Wishlist toggle error:", error);
      showMessage("error", error.message || "Something went wrong");
      return {
        isWishlisted: isWishlisted,
        error: error.message
      };
    } finally {
      setIsTogglingWishlist(false); // Stop loading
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
        getCartItems()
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


  return (
    <motion.div
      className="rounded-lg overflow-hidden max-w-[30rem] border border-gray-400 h-full transition-shadow shadow-lg flex flex-col relative"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -10, transition: { duration: 0.2 } }}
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
      <div className="absolute top-3 right-3 z-20">
        <button
          onClick={() => toggleWishList(localProduct, localProduct.in_wishlist)}
          disabled={isTogglingWishlist}
          className="group p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-red-500/90 hover:border-red-500 transition-all duration-300 shadow-lg hover:shadow-red-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isTogglingWishlist ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <Heart
              size={20}
              className={`transition-all duration-300 ${localProduct.in_wishlist
                ? 'fill-red-500 text-red-500'
                : 'text-white group-hover:text-white group-hover:fill-white'
                }`}
            />
          )}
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

          {/* <div className="flex items-center mb-2">
            <div className="flex items-center mr-2">
              <Star size={16} className="fill-yellow-400 text-yellow-400" />
              <span className="ml-1 text-sm font-medium text-white">
                {product.rating.toFixed(1)}
              </span>
            </div>
            <span className="text-xs text-gray-300">({product.totalRatings})</span>
          </div> */}

          <p className="text-sm text-gray-300 mb-3 line-clamp-2 flex-1">
            {product.description}
          </p>

          <div className="flex items-end justify-between mb-4 mt-auto">
            <div>
              <span className="text-lg font-bold text-white">
                ${typeof product.price === 'number' ? product.price.toFixed(2) : parseFloat(product.price || '0').toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="ml-2 text-sm text-gray-300 line-through">
                  ${typeof product.originalPrice === 'number' ? product.originalPrice.toFixed(2) : parseFloat(product.originalPrice || '0').toFixed(2)}
                </span>
              )}
            </div>

            {/* Improved Available Stock Design */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-gray-400">Stock:</span>
              <span className={`text-sm font-semibold px-2 py-0.5 rounded ${product.availableStock > 10
                ? 'bg-green-500/20 text-green-400'
                : product.availableStock > 0
                  ? 'bg-yellow-500/20 text-yellow-400'
                  : 'bg-red-500/20 text-red-400'
                }`}>
                {product.availableStock > 0 ? product.availableStock : 'Out'}
              </span>
            </div>
          </div>
        </Link>

        <div className="flex flex-col sm:flex-row gap-2 mt-auto">
          <Link
            href={product.availableStock > 0 ? `/cart?product_id=${product.id.toString()}&buy_now=true` : '#'}
            onClick={(e) => {
              if (product.availableStock === 0) {
                e.preventDefault();
                showMessage?.('error', 'Product is out of stock');
              }
            }}
            className={`btn !w-full sm:w-1/2 py-2 text-center text-sm font-medium ${product.availableStock === 0 || isBuyingNow
              ? 'opacity-50 cursor-not-allowed pointer-events-none'
              : ''
              }`}
            whileHover={{ scale: (isBuyingNow || product.availableStock === 0) ? 1 : 1.05 }}
            whileTap={{ scale: (isBuyingNow || product.availableStock === 0) ? 1 : 0.95 }}
          >
            {product.availableStock === 0 ? (
              'No stock'
            ) : isBuyingNow ? (
              <div className="flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Processing...
              </div>
            ) : (
              'Buy Now'
            )}
          </Link>

          <motion.button
            onClick={addToCart}
            disabled={isAddingToCart || product.availableStock === 0}
            className={`btn-secondary !w-full sm:w-1/2 py-2 text-sm font-medium ${(isAddingToCart || product.availableStock === 0)
              ? 'opacity-50 cursor-not-allowed'
              : ''
              }`}
            whileHover={{ scale: (isAddingToCart || product.availableStock === 0) ? 1 : 1.05 }}
            whileTap={{ scale: (isAddingToCart || product.availableStock === 0) ? 1 : 0.95 }}
          >
            {product.availableStock === 0 ? (
              'No stock'
            ) : isAddingToCart ? (
              <div className="flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Adding...
              </div>
            ) : (
              'Add to Cart'
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};