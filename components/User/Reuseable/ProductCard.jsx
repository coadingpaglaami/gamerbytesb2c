import { Star } from "lucide-react";
import Link from "next/link";

export const ProductCard = ({ product }) => {

    async function addToCart(){
        //todo
        window.location.href = '/cart'
    }
    async function buyNow(){
        //todo
        window.location.href = '/cart'
    }

  return (
    <div className="rounded-lg overflow-hidden h-full transition-shadow">
      <div className="h-full grid">
        <Link href={`/products/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
          <h5 className="font-medium mb-1">{product.name}</h5>

          <div className="flex items-center mb-2">
            Featured Products
            <div className="flex items-center mr-2">
              <Star size={16} className="fill-yellow-400 text-yellow-400" />
              <span className="ml-1 text-sm font-medium">
                {product.rating.toFixed(1)}
              </span>
            </div>
            <span className="text-xs text-ash">({product.totalRatings})</span>
          </div>

          <p className="text-sm text-ash mb-3">{product.description}</p>

          <div className="flex items-end justify-between mb-4">
            <div>
              <span className="text-lg font-bold">
                ${product.price.toFixed(2)}
              </span>
              <span className="ml-2 text-sm text-ash line-through">
                -{product.discount}%
              </span>
            </div>
          </div>
        </Link>

        <div className="flex gap-2">
          <button onClick={buyNow} className="btn flex-1 py-2 text-sm font-medium">
            Buy Now
          </button>
          <button onClick={addToCart} className="btn-secondary text-sm font-medium">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
