import { ShoppingBag, Tag, Truck } from "lucide-react";

function HeroSection() {
  return (
    <div className="bg-linear-to-r from-purple-600 to-blue-600 text-white py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Text content */}
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Welcome to <span className="text-yellow-300">ShopEasy</span>
            </h1>
            <p className="text-lg md:text-xl mb-6 opacity-90">
              Discover amazing products at unbeatable prices.
            </p>

            {/* Features */}
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3">
                <Tag className="w-5 h-5 text-yellow-300" />
                <span>50% OFF on Electronics</span>
              </div>
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-yellow-300" />
                <span>Free Shipping Worldwide</span>
              </div>
            </div>

            <button className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-full font-bold text-lg hover:bg-yellow-300 transition flex items-center gap-2">
              <ShoppingBag /> Start Shopping Now
            </button>
          </div>

          {/* Image/Graphic */}
          <div className="md:w-1/2 flex justify-center">
            <div className="w-64 h-64 bg-white/10 rounded-full backdrop-blur-sm flex items-center justify-center">
              <div className="text-6xl">🛒</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
