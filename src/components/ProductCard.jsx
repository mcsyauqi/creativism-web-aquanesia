import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { formatPrice } from '../data/products';

export default function ProductCard({ product, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Quick Actions */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-center space-x-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-full bg-white text-gray-700 flex items-center justify-center hover:bg-cyan-water hover:text-white transition-colors"
          >
            <Eye className="w-5 h-5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-full bg-white text-gray-700 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"
          >
            <Heart className="w-5 h-5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-full bg-cyan-water text-white flex items-center justify-center hover:bg-cyan-water-dark transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col space-y-2">
          {product.bestSeller && (
            <span className="px-3 py-1 text-xs font-medium bg-gold-premium text-white rounded-full">
              Best Seller
            </span>
          )}
          {!product.inStock && (
            <span className="px-3 py-1 text-xs font-medium bg-gray-800 text-white rounded-full">
              Out of Stock
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        <span className="text-xs font-medium text-cyan-water uppercase tracking-wide">
          {product.subcategory || product.category}
        </span>

        {/* Name */}
        <h3 className="mt-1 text-lg font-heading font-semibold text-gray-900 group-hover:text-cyan-water transition-colors">
          {product.name}
        </h3>

        {/* Description */}
        <p className="mt-1 text-sm text-gray-500 line-clamp-2">
          {product.description}
        </p>

        {/* Plant specific info */}
        {product.difficulty && (
          <div className="mt-3 flex flex-wrap gap-2">
            <span className={`px-2 py-0.5 text-xs rounded-full ${
              product.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
              product.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              {product.difficulty}
            </span>
            {product.co2 && (
              <span className="px-2 py-0.5 text-xs rounded-full bg-blue-100 text-blue-700">
                CO2: {product.co2}
              </span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="mt-4 flex items-center justify-between">
          <div>
            <span className="text-xl font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
            <span className="text-sm text-gray-500">/{product.unit}</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={!product.inStock}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              product.inStock
                ? 'bg-cyan-water text-white hover:bg-cyan-water-dark'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
          >
            {product.inStock ? 'Add to Cart' : 'Sold Out'}
          </motion.button>
        </div>
      </div>

      {/* Water Ripple Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="ripple-effect w-full h-full" />
      </div>
    </motion.div>
  );
}
