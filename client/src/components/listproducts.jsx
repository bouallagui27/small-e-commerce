import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from './productcard';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // 1. ستيت الفلترة (Default: ALL)
  const [activeFilter, setActiveFilter] = useState('ALL');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:3000/products');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);

  // ليستة الأنواع اللي عندك
  const categories = ['ALL', 'WEDDING', 'ANNIVERSARY', 'GIFTS'];

  return (
    <div className="relative min-h-screen bg-gray-50/50 px-4 md:px-10">
      
      {/* 2. الـ Buttons متاع الفلترة */}
      <div className="flex justify-center gap-4 py-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
              activeFilter === cat 
              ? 'bg-pink-500 text-white shadow-md' 
              : 'bg-white text-gray-500 hover:bg-pink-50 border border-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* الـ Grid متاع الورد */}
      <div className="flex flex-wrap justify-center gap-6 py-8">
        {products
          // 3. الغربال (Filter Logic)
          .filter(flower => activeFilter === 'ALL' || flower.category === activeFilter)
          .map((flower) => (
            <div 
              key={flower.id} 
              onClick={() => setSelectedProduct(flower)} 
              className="cursor-pointer contents"
            >
              <ProductCard
                name={flower.name}
                price={flower.price}
                category={flower.category}
                image={flower.image}
              />
            </div>
          ))}
      </div>

      {/* 4. الـ Modal (نفس الـ Design متاعك) */}
      {selectedProduct && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-all"
          onClick={() => setSelectedProduct(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl flex flex-col md:flex-row animate-in zoom-in duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
              <img 
                src={selectedProduct.image} 
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:w-1/2 p-8 relative">
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl"
              >✕</button>
              
              <span className="text-pink-500 font-bold text-xs uppercase tracking-widest">
                {selectedProduct.category}
              </span>
              <h2 className="text-3xl font-serif text-gray-900 mt-2 mb-4">{selectedProduct.name}</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                High-quality fresh flowers handpicked for your special moments. 
                Experience the beauty of nature with our exclusive Bloom collection.
              </p>

              <div className="flex items-center justify-between mt-auto">
                <div>
                  <span className="text-3xl font-bold text-gray-900">{selectedProduct.price}</span>
                  <span className="text-sm text-gray-400 ml-1">TND</span>
                </div>
                <button className="bg-gray-900 text-white px-8 py-3 rounded-full hover:bg-pink-600 transition-colors font-medium">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;