import { ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ name, price, category, image }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="group w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(15%-1rem)] bg-white border border-gray-100 rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1 hover:border-gray-200 transition-all duration-300"
    >
      <div className="relative h-80 overflow-hidden bg-gray-50">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm border border-gray-100 px-3 py-1 rounded-full">
          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">
            {category}
          </span>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-serif text-gray-900 text-xl leading-snug mb-5 line-clamp-2">{name}</h3>

        <div className="flex justify-between items-center mt-auto">
          <div>
            <span className="text-lg font-medium text-gray-900">{price}</span>
            <span className="text-xs text-gray-400 ml-1">TND</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 hover:border-gray-300 transition-all"
          >
            <ShoppingCart className="w-4 h-4 text-gray-700" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;