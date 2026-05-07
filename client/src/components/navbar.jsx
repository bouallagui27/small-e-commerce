import { Search, ShoppingCart } from 'lucide-react';

const Navbar = () => {
  return (
    /* زدت هوني: sticky, top-0, z-40 والـ bg ركحتو باش يولي شفاف شوية */
    <nav className="sticky top-0 z-40 flex items-center justify-between px-12 py-4 bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 transition-all">
      <div className="flex items-center gap-2">
        <div className="bg-pink-100 p-2 rounded-full">
           <img src="/images/lo.jpg" className="w-6 h-6 object-contain" alt="logo" />
        </div>
        <span className="text-2xl font-semibold text-gray-800 tracking-tight">Bloom</span>
      </div>

      <div className="relative w-1/3">
        <input 
          type="text" 
          placeholder="Search flowers..." 
          className="w-full bg-gray-50 border-none rounded-full py-2 px-10 text-sm focus:ring-1 focus:ring-pink-200"
        />
        <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
      </div>

      <div className="flex items-center gap-6">
        <button className="bg-blue-100 text-blue-800 px-4 py-1.5 rounded-full text-xs font-medium hover:bg-blue-200 transition-colors">
          Admin
        </button>
        <div className="relative cursor-pointer group">
          <ShoppingCart className="w-6 h-6 text-gray-600 group-hover:text-pink-500 transition-colors" />
          <span className="absolute -top-2 -right-2 bg-pink-400 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full animate-pulse">
            0
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;