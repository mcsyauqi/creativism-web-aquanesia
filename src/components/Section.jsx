import { motion } from 'framer-motion';

export default function Section({
  children,
  className = '',
  id,
  dark = false,
  noPadding = false,
}) {
  return (
    <section
      id={id}
      className={`
        ${noPadding ? '' : 'py-20 lg:py-28'}
        ${dark ? 'bg-gray-900 text-white' : 'bg-aqua-bg'}
        ${className}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({
  tag,
  title,
  description,
  centered = true,
  light = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 lg:mb-16 ${centered ? 'text-center' : ''}`}
    >
      {tag && (
        <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-cyan-water bg-cyan-water/10 rounded-full">
          {tag}
        </span>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-heading font-semibold mb-4 ${
          light ? 'text-white' : 'text-gray-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-lg max-w-2xl ${centered ? 'mx-auto' : ''} ${
            light ? 'text-gray-300' : 'text-gray-600'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
