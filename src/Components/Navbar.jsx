import { Link } from "react-router-dom";
import { Home, ShoppingBag } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center max-w-6xl">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
            <ShoppingBag className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900">ShopEasy</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-700 hover:text-purple-600"
          >
            <Home className="w-4 h-4" />
            Home
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
