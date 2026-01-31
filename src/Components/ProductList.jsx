import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";
import { Loader2, Filter } from "lucide-react";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState("all");

  // 🎯 TEACHING POINT: useEffect for fetching data
  useEffect(() => {
    console.log("📡 useEffect started: Fetching products...");

    const fetchProducts = async () => {
      try {
        setLoading(true);

        // OPTION 1: Using fetch (built-in)
        // const response = await fetch('https://fakestoreapi.com/products')
        // const data = await response.json()
        // setProducts(data)

        // OPTION 2: Using axios (easier)
        const response = await axios.get("https://fakestoreapi.com/products");
        setProducts(response.data);

        console.log(
          "✅ Data fetched successfully:",
          response.data.length,
          "products",
        );
        setError(null);
      } catch (err) {
        console.error("❌ Error fetching products:", err);
        setError(
          "Failed to load products. Please check your internet connection.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();

    // Cleanup function (optional)
    return () => {
      console.log("🧹 Cleaning up ProductList");
    };
  }, []); // Empty array = run once when component mounts

  // Filter products by category
  const filteredProducts =
    category === "all"
      ? products
      : products.filter((product) => product.category === category);

  // 🎯 TEACHING: Loading state
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-64">
        <Loader2 className="w-12 h-12 animate-spin text-purple-600 mb-4" />
        <p className="text-lg text-gray-600">Fetching products from API...</p>
        <p className="text-sm text-gray-500 mt-2">
          API: https://fakestoreapi.com/products
        </p>
      </div>
    );
  }

  // 🎯 TEACHING: Error state
  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 text-xl mb-4">⚠️ {error}</div>
        <button
          onClick={() => window.location.reload()}
          className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h2 className="text-3xl font-bold mb-2 text-gray-800">Our Products</h2>
      <p className="text-gray-600 mb-8">
        Showing {filteredProducts.length} products from FakeStore API
      </p>

      {/* Category filter */}
      <div className="mb-8 flex items-center gap-4 flex-wrap">
        <Filter className="text-gray-500" />
        <button
          onClick={() => setCategory("all")}
          className={`px-4 py-2 rounded-full ${category === "all" ? "bg-purple-600 text-white" : "bg-gray-200 text-gray-700"}`}
        >
          All Products
        </button>
        {["electronics", "jewelery", "men's clothing", "women's clothing"].map(
          (cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full capitalize ${category === cat ? "bg-purple-600 text-white" : "bg-gray-200 text-gray-700"}`}
            >
              {cat}
            </button>
          ),
        )}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Empty state */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No products found in this category.
        </div>
      )}
    </div>
  );
}

export default ProductList;
