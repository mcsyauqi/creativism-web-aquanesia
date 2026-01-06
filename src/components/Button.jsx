import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  className = '',
  icon,
  iconPosition = 'left',
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-300';

  const variants = {
    primary: 'bg-cyan-water text-white hover:bg-cyan-water-dark shadow-lg shadow-cyan-water/25 hover:shadow-cyan-water/40',
    secondary: 'bg-white text-cyan-water border-2 border-cyan-water hover:bg-cyan-water hover:text-white',
    outline: 'border-2 border-white text-white hover:bg-white hover:text-gray-900',
    ghost: 'text-cyan-water hover:bg-cyan-water/10',
    gold: 'bg-gold-premium text-white hover:bg-gold-premium-dark shadow-lg shadow-gold-premium/25',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const buttonContent = (
    <>
      {icon && iconPosition === 'left' && <span className="mr-2">{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span className="ml-2">{icon}</span>}
    </>
  );

  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Link to={to} className={combinedClassName} {...props}>
          {buttonContent}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        href={href}
        className={combinedClassName}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {buttonContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={combinedClassName}
      {...props}
    >
      {buttonContent}
    </motion.button>
  );
}
