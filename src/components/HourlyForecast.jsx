import { useRef } from 'react';
import { motion } from 'framer-motion';
import { MiniMascot } from './WeatherMascot';
import { getWeatherInfo } from '../utils/weather';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Soft Tech hourly forecast with neumorphic bubbles and mini 3D mascots.
 */
export default function HourlyForecast({ weather }) {
  if (!weather?.hourly) return null;

  const scrollRef = useRef(null);
  const { hourly } = weather;

  const now = new Date();
  const currentHourISO = now.toISOString().slice(0, 13);
  let startIndex = hourly.time?.findIndex(t => t.startsWith(currentHourISO));
  if (startIndex < 0) startIndex = 0;

  const hours = [];
  for (let i = startIndex; i < Math.min(startIndex + 24, hourly.time.length); i++) {
    hours.push({
      time: hourly.time[i],
      temp: hourly.temperature_2m[i],
      code: hourly.weather_code[i],
      precip: hourly.precipitation_probability?.[i],
    });
  }

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 220, behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="soft-card p-5 sm:p-6"
      id="hourly-forecast-card"
    >
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xs font-bold text-text-muted font-quicksand uppercase tracking-widest">
          Hourly Forecast
        </h2>
        <div className="flex gap-1.5">
          <motion.button whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}
            onClick={() => scroll(-1)}
            className="p-1.5 rounded-xl hover:bg-primary-glow transition-colors" aria-label="Scroll left">
            <ChevronLeft size={16} className="text-primary" />
          </motion.button>
          <motion.button whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}
            onClick={() => scroll(1)}
            className="p-1.5 rounded-xl hover:bg-primary-glow transition-colors" aria-label="Scroll right">
            <ChevronRight size={16} className="text-primary" />
          </motion.button>
        </div>
      </div>

      <div ref={scrollRef} className="flex gap-3 overflow-x-auto pb-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {hours.map((hour, index) => {
          const info = getWeatherInfo(hour.code);
          const d = new Date(hour.time);
          const label = index === 0 ? 'Now' : d.toLocaleTimeString([], { hour: '2-digit', hour12: true });
          const isActive = index === 0;

          return (
            <motion.div
              key={hour.time}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + index * 0.02 }}
              className="shrink-0 flex flex-col items-center gap-2.5 py-4 px-3.5 rounded-3xl transition-all"
              style={{
                minWidth: '74px',
                background: isActive
                  ? 'linear-gradient(135deg, rgba(255,140,66,0.12), rgba(244,123,138,0.08))'
                  : 'rgba(255,255,255,0.35)',
                border: isActive ? '1.5px solid rgba(255,140,66,0.20)' : '1px solid rgba(0,0,0,0.02)',
                boxShadow: isActive
                  ? 'inset 0 1px 3px rgba(255,255,255,0.3), 0 4px 12px rgba(255,140,66,0.08)'
                  : 'inset 0 1px 2px rgba(255,255,255,0.2)',
              }}
            >
              <span className="text-xs text-text-muted font-quicksand font-semibold whitespace-nowrap">
                {label}
              </span>
              <MiniMascot weatherCode={hour.code} size={32} />
              <span className="text-sm font-bold text-text-hero font-outfit">
                {Math.round(hour.temp)}°
              </span>
              {hour.precip != null && hour.precip > 0 && (
                <span className="text-[10px] text-sky-deep font-quicksand font-semibold">
                  {hour.precip}%
                </span>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
