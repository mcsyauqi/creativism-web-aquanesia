import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Fish, Mountain, Settings, Square, Package } from 'lucide-react';

const icons = {
  Leaf,
  Fish,
  Mountain,
  Settings,
  Square,
  Package,
};

export default function CategoryCard({ category, index = 0 }) {
  const Icon = icons[category.icon] || Leaf;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        to={`/shop?category=${category.id}`}
        className="group block relative aspect-[4/3] rounded-2xl overflow-hidden"
      >
        {/* Image */}
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <div className="flex items-center mb-2">
            <div className="w-10 h-10 rounded-full bg-cyan-water/90 flex items-center justify-center mr-3 group-hover:bg-cyan-water transition-colors">
              <Icon className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-heading font-semibold text-white">
              {category.name}
            </h3>
          </div>
          <p className="text-white/80 text-sm transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            {category.description}
          </p>
        </div>

        {/* Hover Border Effect */}
        <div className="absolute inset-0 border-4 border-transparent group-hover:border-cyan-water/50 rounded-2xl transition-colors duration-300" />
      </Link>
    </motion.div>
  );
}
