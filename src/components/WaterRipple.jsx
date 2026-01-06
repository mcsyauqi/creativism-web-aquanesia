import { motion } from 'framer-motion';

export default function WaterRipple({ className = '' }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Animated water ripples */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-cyan-water/20"
          style={{
            top: '50%',
            left: '50%',
            width: '100%',
            height: '100%',
          }}
          initial={{ scale: 0, opacity: 0.5, x: '-50%', y: '-50%' }}
          animate={{
            scale: [0, 2],
            opacity: [0.5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 1.3,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}

export function PlantSway({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      animate={{
        rotate: [-1, 1, -1],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.div>
  );
}

export function FloatingBubbles({ count = 10 }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(count)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-white/20"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: 0,
          }}
          animate={{
            y: [0, -window.innerHeight],
            x: [0, Math.random() * 50 - 25],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}
