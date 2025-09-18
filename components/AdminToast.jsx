import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAdminNotification } from "@/context/AdminNotificationContext";

export const AdminToast = () => {
  const { message, type, visible, hideMessage } = useAdminNotification();

  const getToastConfig = () => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-gradient-to-r from-green-500 to-green-600',
          border: 'border-green-400',
          icon: CheckCircle,
          iconColor: 'text-green-100',
          shadow: 'shadow-green-500/25'
        };
      case 'error':
        return {
          bg: 'bg-gradient-to-r from-red-500 to-red-600',
          border: 'border-red-400',
          icon: AlertCircle,
          iconColor: 'text-red-100',
          shadow: 'shadow-red-500/25'
        };
      case 'warning':
        return {
          bg: 'bg-gradient-to-r from-yellow-500 to-yellow-600',
          border: 'border-yellow-400',
          icon: AlertTriangle,
          iconColor: 'text-yellow-100',
          shadow: 'shadow-yellow-500/25'
        };
      case 'info':
        return {
          bg: 'bg-gradient-to-r from-blue-500 to-blue-600',
          border: 'border-blue-400',
          icon: Info,
          iconColor: 'text-blue-100',
          shadow: 'shadow-blue-500/25'
        };
      default:
        return {
          bg: 'bg-gradient-to-r from-gray-600 to-gray-700',
          border: 'border-gray-500',
          icon: Info,
          iconColor: 'text-gray-100',
          shadow: 'shadow-gray-500/25'
        };
    }
  };

  const config = getToastConfig();
  const IconComponent = config.icon;

  // Animation variants
  const toastVariants = {
    initial: {
      x: 400,
      opacity: 0,
      scale: 0.8,
      rotate: 5,
    },
    animate: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 300,
        duration: 0.6,
      }
    },
    exit: {
      x: 400,
      opacity: 0,
      scale: 0.9,
      rotate: -5,
      transition: {
        type: "spring",
        damping: 30,
        stiffness: 400,
        duration: 0.4,
      }
    }
  };

  const iconVariants = {
    initial: { scale: 0, rotate: -180 },
    animate: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 300,
        delay: 0.2,
      }
    }
  };

  const shimmerVariants = {
    initial: { x: "-100%" },
    animate: {
      x: "100%",
      transition: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 2,
        ease: "linear",
      }
    }
  };

  const progressVariants = {
    initial: { width: "100%" },
    animate: {
      width: "0%",
      transition: {
        duration: 4,
        ease: "linear",
      }
    }
  };


  return (
    <div className="fixed top-20 right-4 z-[5000] pointer-events-none">
      <AnimatePresence mode="wait">
        {visible && (
          <motion.div
            variants={toastVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="pointer-events-auto"
            layout
          >
            <motion.div
              className={`
                ${config.bg} ${config.shadow}
                backdrop-blur-sm
                border ${config.border}
                rounded-xl shadow-2xl
                p-4 pr-3
                min-w-72 max-w-sm
                text-white
                relative
                overflow-hidden
              `}
              whileHover={{
                scale: 1.02,
                y: -2,
                transition: { duration: 0.2 }
              }}
            >
              {/* Animated shimmer effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                variants={shimmerVariants}
                initial="initial"
                animate="animate"
              />

              <div className="relative flex items-start gap-3">
                {/* Animated Icon */}
                <motion.div
                  className={`${config.iconColor} mt-0.5 flex-shrink-0`}
                  variants={iconVariants}
                  initial="initial"
                  animate="animate"
                >
                  <IconComponent size={20} className="drop-shadow-sm" />
                </motion.div>

                {/* Message with stagger animation */}
                <motion.div
                  className="flex-1 pr-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { delay: 0.3, duration: 0.4 }
                  }}
                >
                  <p className="text-sm font-medium leading-relaxed drop-shadow-sm">
                    {message}
                  </p>
                </motion.div>

                {/* Animated close button */}
                <motion.button
                  onClick={hideMessage}
                  className="
                    flex-shrink-0 p-1 rounded-full
                    hover:bg-white/20 active:bg-white/30
                    transition-colors duration-200
                    group focus:outline-none focus:ring-2 focus:ring-white/30
                  "
                  aria-label="Close notification"
                  whileHover={{
                    scale: 1.1,
                    rotate: 90,
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{
                    scale: 0.9,
                    transition: { duration: 0.1 }
                  }}
                  initial={{ opacity: 0, rotate: 180 }}
                  animate={{
                    opacity: 1,
                    rotate: 0,
                    transition: { delay: 0.4, duration: 0.3 }
                  }}
                >
                  <X
                    size={16}
                    className="
                      text-white/80 group-hover:text-white 
                      transition-colors duration-200
                      drop-shadow-sm
                    "
                  />
                </motion.button>
              </div>

              {/* Animated progress bar */}
              <div className="absolute bottom-0 left-0 h-1 bg-white/20 w-full">
                <motion.div
                  className="h-full bg-white/40"
                  variants={progressVariants}
                  initial="initial"
                  animate="animate"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};