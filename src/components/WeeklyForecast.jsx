import { motion } from 'framer-motion';
import { ArrowLeft, Droplets, Wind } from 'lucide-react';
import { MiniMascot } from './WeatherMascot';
import { getWeatherInfo, formatTemp, formatDay, formatWind } from '../utils/weather';

/**
 * Soft Tech expanded weekly forecast page.
 */
export default function WeeklyForecast({ weather, onBack }) {
  if (!weather?.daily) return null;

  const { daily } = weather;
  const days = daily.time?.length || 0;

  const allMins = (daily.temperature_2m_min || []).filter(v => v != null);
  const allMaxs = (daily.temperature_2m_max || []).filter(v => v != null);
  const absMin = Math.min(...allMins);
  const absMax = Math.max(...allMaxs);
  const range = absMax - absMin || 1;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <motion.button
          whileHover={{ x: -3, scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          onClick={onBack}
          className="p-2.5 rounded-2xl hover:bg-primary-glow transition-colors"
          aria-label="Back to dashboard"
          id="back-to-dashboard"
        >
          <ArrowLeft size={20} className="text-primary" />
        </motion.button>
        <div>
          <h2 className="text-2xl font-bold font-outfit text-text-hero tracking-tight">
            Weekly Forecast
          </h2>
          <p className="text-xs text-text-muted font-quicksand mt-0.5 font-medium">
            Detailed 7-day outlook
          </p>
        </div>
      </div>

      {/* Day Cards */}
      <div className="space-y-3">
        {Array.from({ length: days }).map((_, i) => {
          const code = daily.weather_code?.[i];
          const info = getWeatherInfo(code);
          const max = daily.temperature_2m_max?.[i];
          const min = daily.temperature_2m_min?.[i];
          const precip = daily.precipitation_probability_max?.[i];
          const wind = daily.wind_speed_10m_max?.[i];
          const left = ((min - absMin) / range) * 100;
          const right = ((max - absMin) / range) * 100;
          const width = right - left;

          return (
            <motion.div
              key={daily.time[i]}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
              className="soft-card p-5 sm:p-6"
            >
              <div className="flex flex-col sm:grid sm:grid-cols-[2fr_1fr_1fr_2fr_1fr] sm:items-center gap-4 sm:gap-5 w-full">
                {/* 1. Day + Mascot (2fr) */}
                <div className="flex items-center gap-3">
                  <MiniMascot weatherCode={code} size={32} />
                  <div>
                    <p className="text-sm font-bold text-text-hero font-outfit">
                      {formatDay(daily.time[i])}
                    </p>
                    <p className="text-xs text-text-muted font-quicksand mt-0.5 font-medium">
                      {info.description}
                    </p>
                  </div>
                </div>

                {/* Mobile: Temp bar container */}
                <div className="flex sm:hidden items-center gap-2 w-full">
                  <span className="w-10 text-right text-sm text-text-muted font-quicksand font-semibold">
                    {formatTemp(min)}
                  </span>
                  <div className="flex-1 h-2.5 rounded-full overflow-hidden relative"
                    style={{ background: 'rgba(0,0,0,0.03)' }}>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.7, delay: i * 0.06, ease: 'easeOut' }}
                      className="absolute h-full rounded-full temp-bar-soft"
                      style={{ left: `${left}%`, width: `${Math.max(width, 4)}%`, transformOrigin: 'left' }}
                    />
                  </div>
                  <span className="w-10 text-sm font-bold text-text-hero font-outfit">
                    {formatTemp(max)}
                  </span>
                </div>

                {/* 2. Min Temp (1fr) - Desktop */}
                <div className="hidden sm:block text-right text-sm text-text-muted font-quicksand font-semibold pr-2">
                  {formatTemp(min)}
                </div>

                {/* 3. Temp bar (1fr) - Desktop */}
                <div className="hidden sm:block h-2.5 rounded-full overflow-hidden relative w-full"
                  style={{ background: 'rgba(0,0,0,0.03)' }}>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, delay: i * 0.06, ease: 'easeOut' }}
                    className="absolute h-full rounded-full temp-bar-soft"
                    style={{ left: `${left}%`, width: `${Math.max(width, 4)}%`, transformOrigin: 'left' }}
                  />
                </div>

                {/* 4. Max Temp (2fr) - Desktop */}
                <div className="hidden sm:block text-left text-sm font-bold text-text-hero font-outfit pl-2">
                  {formatTemp(max)}
                </div>

                {/* 5. Desktop extra stats (1fr) */}
                <div className="hidden md:flex items-center justify-end gap-3">
                  {precip != null && precip > 0 && (
                    <div className="flex items-center gap-1">
                      <Droplets size={14} className="text-sky" />
                      <span className="text-xs text-text-muted font-quicksand font-semibold">{precip}%</span>
                    </div>
                  )}
                  {wind != null && (
                    <div className="flex items-center gap-1">
                      <Wind size={14} className="text-lavender" />
                      <span className="text-xs text-text-muted font-quicksand font-semibold">{formatWind(wind)}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Mobile extra stats */}
              <div className="flex sm:hidden items-center gap-4 mt-3 pt-3"
                style={{ borderTop: '1px solid rgba(0,0,0,0.04)' }}>
                {precip != null && (
                  <div className="flex items-center gap-1.5">
                    <Droplets size={12} className="text-sky" />
                    <span className="text-[11px] text-text-muted font-quicksand font-medium">Rain {precip}%</span>
                  </div>
                )}
                {wind != null && (
                  <div className="flex items-center gap-1.5">
                    <Wind size={12} className="text-lavender" />
                    <span className="text-[11px] text-text-muted font-quicksand font-medium">{formatWind(wind)}</span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Temperature Trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="soft-card p-5 sm:p-6"
      >
        <h3 className="text-xs font-bold text-text-muted font-quicksand uppercase tracking-widest mb-6">
          Temperature Trend
        </h3>
        <div className="h-36 flex items-end gap-2.5">
          {Array.from({ length: days }).map((_, i) => {
            const max = daily.temperature_2m_max?.[i] ?? 0;
            const maxHeight = ((max - absMin) / range) * 100;
            const barColors = ['#FF8C42', '#F47B8A', '#64B5F6', '#5BD6A2', '#B39DDB', '#FFD54F', '#FFB88C'];

            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                <span className="text-[10px] text-text-secondary font-outfit font-bold">
                  {Math.round(max)}°
                </span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${maxHeight}%` }}
                  transition={{ delay: 0.5 + i * 0.06, duration: 0.55 }}
                  className="w-full rounded-t-2xl rounded-b-lg"
                  style={{
                    background: `linear-gradient(to top, ${barColors[i % barColors.length]}30, ${barColors[i % barColors.length]}90)`,
                    minHeight: '6px',
                  }}
                />
                <span className="text-[10px] text-text-muted font-quicksand font-semibold">
                  {formatDay(daily.time[i]).slice(0, 3)}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
