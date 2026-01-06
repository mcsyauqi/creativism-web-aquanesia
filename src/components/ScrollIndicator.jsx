import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.6 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
    >
      <span className="text-white/70 text-sm mb-2">Scroll to explore</span>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        {/* Ripple Effect */}
        <div className="absolute inset-0 w-10 h-10 rounded-full bg-white/20 animate-ripple" />
        <div className="absolute inset-0 w-10 h-10 rounded-full bg-white/20 animate-ripple" style={{ animationDelay: '0.5s' }} />
        <div className="w-10 h-10 rounded-full border-2 border-white/50 flex items-center justify-center">
          <ChevronDown className="w-5 h-5 text-white" />
        </div>
      </motion.div>
    </motion.div>
  );
}
