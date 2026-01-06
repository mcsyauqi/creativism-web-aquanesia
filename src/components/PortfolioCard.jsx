import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Ruler, Palette, ChevronLeft, ChevronRight } from 'lucide-react';

export default function PortfolioCard({ project, index = 0 }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        onClick={() => setIsOpen(true)}
        className="group cursor-pointer"
      >
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
          <img
            src={project.mainImage}
            alt={project.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

          {/* Content */}
          <div className="absolute inset-0 p-6 flex flex-col justify-end">
            <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              <span className="inline-block px-3 py-1 text-xs font-medium bg-cyan-water text-white rounded-full mb-2">
                {project.style}
              </span>
              <h3 className="text-xl md:text-2xl font-heading font-semibold text-white mb-2">
                {project.name}
              </h3>
              <div className="flex items-center space-x-4 text-white/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="flex items-center">
                  <Ruler className="w-4 h-4 mr-1" />
                  {project.size}
                </span>
                <span className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {project.locationType}
                </span>
              </div>
            </div>
          </div>

          {/* Featured Badge */}
          {project.featured && (
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 text-xs font-medium bg-gold-premium text-white rounded-full">
                Featured
              </span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Gallery */}
              <div className="relative aspect-video">
                <img
                  src={project.images[currentImage]}
                  alt={project.name}
                  className="w-full h-full object-cover"
                />

                {project.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                      {project.images.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImage(idx)}
                          className={`w-2 h-2 rounded-full transition-colors ${
                            idx === currentImage ? 'bg-white' : 'bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="px-3 py-1 text-sm font-medium bg-cyan-water text-white rounded-full">
                    {project.style}
                  </span>
                  <span className="flex items-center text-gray-600">
                    <Ruler className="w-4 h-4 mr-1" />
                    {project.size}
                  </span>
                  <span className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-1" />
                    {project.location}
                  </span>
                </div>

                <h2 className="text-3xl font-heading font-semibold text-gray-900 mb-4">
                  {project.name}
                </h2>

                <p className="text-gray-600 mb-6">{project.description}</p>

                {/* Highlights */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Highlights</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-center text-gray-600">
                        <span className="w-2 h-2 bg-cyan-water rounded-full mr-2" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  {/* Equipment */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Equipment</h3>
                    <ul className="space-y-1">
                      {project.equipment.map((item, idx) => (
                        <li key={idx} className="text-sm text-gray-600">{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Plants */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Plants</h3>
                    <ul className="space-y-1">
                      {project.plants.map((item, idx) => (
                        <li key={idx} className="text-sm text-gray-600">{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Fish */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Livestock</h3>
                    <ul className="space-y-1">
                      {project.fish.map((item, idx) => (
                        <li key={idx} className="text-sm text-gray-600">{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Testimonial */}
                {project.testimonial && (
                  <div className="bg-aqua-bg rounded-xl p-6">
                    <p className="text-gray-700 italic mb-3">"{project.testimonial.text}"</p>
                    <div className="flex items-center">
                      <div>
                        <p className="font-semibold text-gray-900">{project.testimonial.author}</p>
                        <p className="text-sm text-gray-500">{project.testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
