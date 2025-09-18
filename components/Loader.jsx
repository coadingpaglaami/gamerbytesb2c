// components/Common/Loader.jsx
import { motion } from 'framer-motion';

const Loader = ({ size = 'medium', text = 'Loading...', className = '' }) => {
  const sizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-12 h-12',
    large: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  return (
    <div className={`flex flex-col items-center justify-center p-4 ${className}`}>
      <motion.div
        className={`${sizeClasses[size]} border-4 border-gray-300 border-t-green rounded-full`}
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      {text && (
        <motion.p 
          className="mt-3 text-gray-500 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {text}
        </motion.p>
      )}
    </div>
  );
};

// Full page loader variant
export const FullPageLoader = ({ text = 'Loading...' }) => {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-80 backdrop-blur-sm z-50 flex items-center justify-center">
      <Loader size="large" text={text} />
    </div>
  );
};

// Inline loader variant
export const InlineLoader = ({ size = 'small', className = '' }) => {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <motion.div
        className={`${sizeClasses[size]} border-2 border-gray-300 border-t-green rounded-full`}
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </div>
  );
};

// Content loader with skeleton screens
export const ContentLoader = ({ count = 1, type = 'card' }) => {
  const getSkeletonClass = () => {
    switch (type) {
      case 'card':
        return 'h-64 rounded-lg';
      case 'text':
        return 'h-4 rounded';
      case 'title':
        return 'h-6 rounded w-3/4';
      case 'circle':
        return 'h-12 w-12 rounded-full';
      default:
        return 'h-64 rounded-lg';
    }
  };

  return (
    <div className="animate-pulse space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="bg-gray-300 rounded-lg">
          <div className={getSkeletonClass()}></div>
        </div>
      ))}
    </div>
  );
};

export default Loader;