import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

/**
 * Soft Tech loading screen with bobbing sun mascot and shimmer skeleton.
 */
/**
 * Soft Tech loading screen with bobbing sun mascot and shimmer skeleton.
 */
export function LoadingScreen() {
  return (
    <div className="min-h-screen bg-[#FFF5EC] flex flex-col items-center justify-center relative overflow-hidden">
      <motion.div
        className="w-20 h-20 rounded-[2rem] flex items-center justify-center shadow-xl mb-4"
        style={{ background: 'linear-gradient(135deg, #FF8C42, #F47B8A)' }}
        animate={{ scale: [1, 1.1, 1], boxShadow: ['0 10px 25px rgba(255,140,66,0.3)', '0 20px 40px rgba(255,140,66,0.6)', '0 10px 25px rgba(255,140,66,0.3)'] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-4xl font-extrabold font-outfit text-white tracking-tight">T</span>
      </motion.div>
      <motion.h2 
        className="text-2xl font-extrabold font-outfit text-text-hero tracking-tight"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        Tapmaan
      </motion.h2>
    </div>
  );
}

/**
 * Soft Tech error screen with rain mascot.
 */
export function ErrorScreen({ message, onRetry }) {
  return (
    <div className="min-h-screen theme-default flex items-center justify-center px-4 relative overflow-hidden">
      <div className="orb-drift w-[300px] h-[300px] top-[-8%] right-[-5%]" style={{ background: '#64B5F6' }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="soft-card-hero p-10 sm:p-12 max-w-md w-full text-center relative z-10"
      >
        <motion.img
          src="/mascots/rain.png"
          alt="Error"
          className="w-24 h-24 mx-auto mb-8 mascot-img"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <h2 className="text-xl font-bold font-outfit text-text-hero mb-2">
          Something went wrong
        </h2>
        <p className="text-sm text-text-muted font-quicksand mb-8 leading-relaxed font-medium">
          {message || 'Unable to fetch weather data. Please check your connection.'}
        </p>
        {onRetry && (
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onRetry}
            className="soft-button px-8 py-3.5 text-sm"
          >
            Try Again
          </motion.button>
        )}
      </motion.div>
    </div>
  );
}
