import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { MiniMascot } from './WeatherMascot';
import { getWeatherInfo, formatTemp, formatDay } from '../utils/weather';

/**
 * Soft Tech 7-day forecast — warm gradient temperature bars.
 */
export default function Forecast({ weather, onViewAll }) {
  if (!weather?.daily) return null;

  const { daily } = weather;
  const days = daily.time?.length || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="soft-card p-5 sm:p-6"
      id="forecast-card"
    >
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xs font-bold text-text-muted font-quicksand uppercase tracking-widest">
          7-Day Forecast
        </h2>
        {onViewAll && (
          <motion.button
            whileHover={{ x: 3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onViewAll}
            className="flex items-center gap-1 text-xs text-primary font-quicksand font-bold hover:text-primary-deep transition-colors"
            id="view-weekly-button"
          >
            View All
            <ChevronRight size={14} />
          </motion.button>
        )}
      </div>

      <div className="space-y-0.5">
        {Array.from({ length: days }).map((_, i) => {
          const code = daily.weather_code?.[i];
          const info = getWeatherInfo(code);
          const max = daily.temperature_2m_max?.[i];
          const min = daily.temperature_2m_min?.[i];
          const precip = daily.precipitation_probability_max?.[i];

          return (
            <motion.div
              key={daily.time[i]}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + i * 0.04 }}
              whileHover={{ x: 3, background: 'rgba(255,140,66,0.03)' }}
              className="flex items-center gap-3 py-3 px-3 rounded-2xl transition-colors"
            >
              <span className="w-20 sm:w-24 text-sm font-semibold text-text-primary font-quicksand shrink-0">
                {formatDay(daily.time[i])}
              </span>

              <div className="w-8 shrink-0 flex justify-center">
                <MiniMascot weatherCode={code} size={22} />
              </div>

              <span className="w-10 text-xs text-sky font-quicksand text-right shrink-0 font-semibold">
                {precip != null && precip > 0 ? `${precip}%` : ''}
              </span>

              <div className="flex-1 flex items-center gap-2 sm:gap-3">
                <span className="w-8 sm:w-10 text-right text-sm text-text-muted font-quicksand">
                  {formatTemp(min)}
                </span>
                <div className="flex-1 h-2 rounded-full overflow-hidden relative"
                  style={{ background: 'rgba(0,0,0,0.03)' }}>
                  <TemperatureBar min={min} max={max} dayMin={daily.temperature_2m_min} dayMax={daily.temperature_2m_max} />
                </div>
                <span className="w-8 sm:w-10 text-sm font-bold text-text-hero font-outfit">
                  {formatTemp(max)}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

function TemperatureBar({ min, max, dayMin, dayMax }) {
  const absMin = Math.min(...(dayMin || []).filter(v => v != null));
  const absMax = Math.max(...(dayMax || []).filter(v => v != null));
  const range = absMax - absMin || 1;

  const left = ((min - absMin) / range) * 100;
  const right = ((max - absMin) / range) * 100;
  const width = right - left;

  return (
    <motion.div
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="absolute h-full rounded-full temp-bar-soft"
      style={{
        left: `${left}%`,
        width: `${Math.max(width, 4)}%`,
        transformOrigin: 'left',
      }}
    />
  );
}
