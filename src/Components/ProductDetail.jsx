import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Package, Truck } from "lucide-react";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🎯 TEACHING: Fetch single product by ID
  useEffect(() => {
    console.log(`📡 Fetching product with ID: ${id}`);

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `https://fakestoreapi.com/products/${id}`,
        );
        setProduct(response.data);
        console.log("✅ Product fetched:", response.data.title);
        setError(null);
      } catch (err) {
        console.error("❌ Error fetching product:", err);
        setError("Product not found or network error");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]); // Dependency: re-fetch when ID changes

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        <span className="ml-3">Loading product details...</span>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          {error || "Product not found"}
        </h2>
        <Link to="/" className="text-purple-600 hover:underline">
          ← Back to products
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Navigation */}
      <Link
        to="/"
        className="inline-flex items-center text-gray-600 hover:text-purple-600 mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Products
      </Link>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="md:flex">
          {/* Image section */}
          <div className="md:w-1/2 p-8">
            <div className="h-96 flex items-center justify-center bg-gray-50 rounded-lg">
              <img
                src={product.image}
                alt={product.title}
                className="h-72 object-contain"
              />
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <Truck className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <span className="text-sm font-medium">Free Shipping</span>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <Package className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <span className="text-sm font-medium">30-Day Returns</span>
              </div>
            </div>
          </div>

          {/* Product info */}
          <div className="md:w-1/2 p-8">
            <div className="mb-4">
              <span className="bg-purple-100 text-purple-800 text-sm font-medium px-3 py-1 rounded-full">
                {product.category}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {product.title}
            </h1>

            <div className="flex items-center mb-6">
              <div className="flex text-yellow-400 mr-2">
                {"★".repeat(Math.floor(product.rating.rate))}
                {"☆".repeat(5 - Math.floor(product.rating.rate))}
              </div>
              <span className="text-gray-600">
                {product.rating.rate} ({product.rating.count} reviews)
              </span>
            </div>

            <div className="text-4xl font-bold text-gray-900 mb-6">
              ${product.price}
            </div>

            <p className="text-gray-700 mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Add to cart button (simplified) */}
            <button className="w-full bg-purple-600 text-white py-3 px-6 rounded-lg font-bold text-lg hover:bg-purple-700 transition mb-4">
              Add to Cart
            </button>

            {/* Product details */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="font-bold text-lg mb-4">Product Details</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Category: {product.category}</li>
                <li>• Rating: {product.rating.rate} stars</li>
                <li>• Reviews: {product.rating.count} customer reviews</li>
                <li>• 100% satisfaction guarantee</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
