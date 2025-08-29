import { Heart, Star } from "lucide-react";
import Link from "next/link";
import { motion } from 'framer-motion'

export const ProductCard = ({ product, imageId }) => {
  // Generate random image URL between 1-15
  const imageUrl = `/products-image/${imageId}.jpg`;

  async function addToCart() {
    //todo
    window.location.href = "/cart";
  }
  async function buyNow() {
    //todo
    window.location.href = "/cart";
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
      {/* Heart icon in top right corner */}
      <div className="absolute top-3 right-3 z-20">
        <button
          className="p-2 rounded-full bg-black/30 backdrop-blur-sm hover:bg-red-500 transition-colors"
          onClick={() => console.log('Favorite clicked')}
        >
          <Heart size={18} className="text-white" />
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
            className="w-full h-48 object-cover border rounded-lg mb-4"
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
              <span className="ml-2 text-sm text-gray-300 line-through">
                -{product.discount}%
              </span>
            </div>
          </div>
        </Link>

        <div className="flex flex-col sm:flex-row gap-2 mt-auto">
          <motion.button
            onClick={buyNow}
            className="btn !w-full sm:w-1/2 py-2 text-sm font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Buy Now
          </motion.button>
          <motion.button
            onClick={addToCart}
            className="btn-secondary !w-full sm:w-1/2 py-2 text-sm font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Add Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};