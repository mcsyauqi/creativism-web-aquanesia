import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Section, { SectionHeader } from '../components/Section';
import PortfolioCard from '../components/PortfolioCard';
import { portfolioProjects, portfolioStyles } from '../data/portfolio';

export default function Portfolio() {
  const [selectedStyle, setSelectedStyle] = useState('All');

  const filteredProjects = useMemo(() => {
    if (selectedStyle === 'All') return portfolioProjects;
    return portfolioProjects.filter((p) => p.style === selectedStyle);
  }, [selectedStyle]);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=1920"
            alt="Portfolio hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-heading font-semibold text-white mb-4"
          >
            Our Aquascape Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/80 max-w-2xl mx-auto"
          >
            10+ years of creating underwater gardens
          </motion.p>
        </div>
      </section>

      <Section>
        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {portfolioStyles.map((style) => (
            <button
              key={style}
              onClick={() => setSelectedStyle(style)}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                selectedStyle === style
                  ? 'bg-cyan-water text-white shadow-lg shadow-cyan-water/25'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {style}
            </button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <PortfolioCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No projects found in this category</p>
          </div>
        )}
      </Section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-semibold text-white mb-4"
          >
            Want Your Own Custom Aquascape?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400 mb-8"
          >
            Let's create something beautiful together. Book a consultation today.
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-cyan-water text-white rounded-full font-medium hover:bg-cyan-water-dark transition-colors"
          >
            Start Your Project
          </motion.a>
        </div>
      </section>
    </div>
  );
}
