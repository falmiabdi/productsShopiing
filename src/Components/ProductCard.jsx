import { Link } from "react-router-dom";
import { Star } from "lucide-react";

function ProductCard({ product }) {
  // Helper function to shorten text
  const truncateText = (text, maxLength) => {
    return text.length > maxLength
      ? text.substring(0, maxLength) + "..."
      : text;
  };

  // Render star rating
  const renderRating = (rate) => {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${i < Math.floor(rate) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
          />
        ))}
        <span className="ml-1 text-sm text-gray-600">({rate})</span>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
      {/* Product image */}
      <div className="h-48 bg-gray-100 flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-40 object-contain"
        />
      </div>

      {/* Product info */}
      <div className="p-4">
        <div className="mb-2">
          <span className="text-xs font-medium text-purple-600 bg-purple-100 px-2 py-1 rounded">
            {product.category}
          </span>
        </div>

        <h3 className="font-semibold text-lg mb-2 text-gray-800">
          {truncateText(product.title, 40)}
        </h3>

        {renderRating(product.rating.rate)}

        {/* Price */}
        <div className="flex items-center justify-between mt-4">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              ${product.price}
            </span>
            {product.price > 100 && (
              <span className="ml-2 text-sm text-green-600">Free Shipping</span>
            )}
          </div>

          <Link
            to={`/product/${product.id}`}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
