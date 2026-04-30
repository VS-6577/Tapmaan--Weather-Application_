import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Animated temperature with Outfit font weight hierarchy.
 * Hero-level text-9xl with warm gradient for high contrast.
 */
export default function AnimatedTemperature({ value, unit = '°', className = '' }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (value === null || value === undefined) return;

    const target = Math.round(value);
    const start = displayValue;
    const diff = target - start;
    const duration = 1000;
    const steps = 28;
    const stepDuration = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(start + diff * eased));

      if (step >= steps) {
        clearInterval(timer);
        setDisplayValue(target);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  const digits = String(Math.abs(displayValue)).split('');
  const isNegative = displayValue < 0;

  return (
    <div className={`flex items-baseline ${className}`}>
      <AnimatePresence mode="popLayout">
        {isNegative && (
          <motion.span
            key="negative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="font-outfit text-text-hero"
          >
            −
          </motion.span>
        )}
        {digits.map((digit, i) => (
          <motion.span
            key={`${i}-${digit}`}
            initial={{ opacity: 0, y: 30, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{
              type: 'spring',
              stiffness: 280,
              damping: 22,
              delay: i * 0.04,
            }}
            className="inline-block font-outfit text-text-hero"
            style={{ textShadow: '0 10px 20px rgba(0,0,0,0.05)' }}
          >
            {digit}
          </motion.span>
        ))}
      </AnimatePresence>
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 0.3 }}
        className="font-outfit font-light text-text-muted"
      >
        {unit}
      </motion.span>
    </div>
  );
}
