import { motion, AnimatePresence } from 'framer-motion';
import { getMascotPath } from '../utils/weather';

/**
 * Weather Mascot — The central "Soft Tech" visual focal point using 3D assets.
 */
export default function WeatherMascot({ weatherCode, isDay = true, size = 120, className = '' }) {
  const mascotSrcs = getMascotPath(weatherCode, isDay);

  return (
    <motion.div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      animate={{ y: [0, -10, 0] }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <AnimatePresence mode="wait">
        {mascotSrcs.map((src, index) => (
          <motion.img
            key={src}
            src={src}
            alt="Weather Mascot"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            style={{ width: size, height: size, objectFit: 'contain' }}
            className={`mascot-img drop-shadow-xl ${index > 0 ? 'absolute inset-0' : 'relative z-10'}`}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

/**
 * Compact mascot for forecast rows and hourly cards.
 */
export function MiniMascot({ weatherCode, isDay = true, size = 36, className = '' }) {
  const mascotSrcs = getMascotPath(weatherCode, isDay);

  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      {mascotSrcs.map((src, index) => (
        <img 
          key={src}
          src={src} 
          alt="Mini Mascot" 
          style={{ width: size, height: size, objectFit: 'contain' }} 
          className={`mascot-img ${index > 0 ? 'absolute inset-0' : 'relative z-10'}`} 
        />
      ))}
    </div>
  );
}
