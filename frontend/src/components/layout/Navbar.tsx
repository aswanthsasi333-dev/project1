import { ShoppingCart, Search } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex items-center justify-between">
      <h1 className="text-2xl font-bold">ShopMart</h1>

      <div className="flex items-center w-1/2">
        <input
          type="text"
          placeholder="Search for products..."
          className="w-full px-4 py-2 text-black rounded-l-md outline-none"
        />
        <button className="bg-yellow-400 px-4 py-2 rounded-r-md">
          <Search size={18} />
        </button>
      </div>

      <div className="flex items-center gap-6">
        <p className="cursor-pointer">Login</p>
        <div className="relative cursor-pointer">
          <ShoppingCart />
          <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-1 rounded-full">
            2
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;