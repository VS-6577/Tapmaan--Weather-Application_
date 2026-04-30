import { motion } from 'framer-motion';
import { RefreshCw, Clock, MapPin } from 'lucide-react';
import AnimatedTemperature from './AnimatedTemperature';
import WeatherMascot from './WeatherMascot';
import { getWeatherInfo, isNighttime, formatTemp } from '../utils/weather';

/**
 * Hero card — Soft Tech style with prominent 3D mascot.
 * Ultra-rounded neumorphic glass with massive temperature contrast.
 */
export default function CurrentWeather({ weather, location, lastUpdated, onRefresh, onLocationReset }) {
  if (!weather?.current) return null;

  const current = weather.current;
  const daily = weather.daily;
  const code = current.weather_code;
  const info = getWeatherInfo(code);
  const night = isNighttime(current.time, daily?.sunrise?.[0], daily?.sunset?.[0]);
  const isDay = !night;

  const now = new Date();
  const currentHourISO = now.toISOString().slice(0, 13);
  let startIndex = weather?.hourly?.time?.findIndex(t => t.startsWith(currentHourISO));
  if (startIndex < 0 || startIndex == null) startIndex = 0;
  const currentPrecip = weather?.hourly?.precipitation?.[startIndex] ?? 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="soft-card-hero p-8 md:p-10 relative overflow-hidden"
      id="current-weather-card"
    >
      {/* Subtle radial glow behind mascot */}
      <div className="absolute top-1/2 left-[65%] md:left-[70%] -translate-x-1/2 -translate-y-1/2 w-80 h-80 pointer-events-none"
        style={{
          background: isDay
            ? 'radial-gradient(circle, rgba(255,213,79,0.15) 0%, rgba(255,140,66,0.08) 40%, transparent 70%)'
            : 'radial-gradient(circle, rgba(179,157,219,0.15) 0%, rgba(100,181,246,0.08) 40%, transparent 70%)',
        }} />

      {/* Location & Refresh */}
      <div className="flex items-start justify-between mb-8 relative z-10">
        <div className="flex items-center gap-2.5">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onLocationReset}
            className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer hover:bg-primary/20 transition-colors"
            style={{ background: 'rgba(255,140,66,0.10)' }}
            title="Use Current Location"
          >
            <MapPin size={16} className="text-primary" />
          </motion.button>
          <div>
            <h1 className="text-lg md:text-xl font-bold font-outfit text-text-hero tracking-tight">
              {location?.name || 'Loading...'}
            </h1>
            {lastUpdated && (
              <div className="flex items-center gap-1.5 mt-0.5">
                <Clock size={11} className="text-text-muted" />
                <span className="text-[11px] text-text-muted font-quicksand font-medium">
                  Updated {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            )}
          </div>
        </div>
        <motion.button
          whileHover={{ rotate: 180, scale: 1.1 }}
          whileTap={{ scale: 0.85 }}
          transition={{ duration: 0.5 }}
          onClick={onRefresh}
          className="p-2.5 rounded-2xl hover:bg-primary-glow transition-colors"
          aria-label="Refresh weather"
          id="refresh-button"
        >
          <RefreshCw size={18} className="text-primary" />
        </motion.button>
      </div>

      {/* Main: Temperature + 3D Mascot */}
      <div className="flex items-center justify-between gap-4 relative z-10">
        <div className="flex-1 flex flex-col items-center text-center justify-center min-w-[200px]">
          <div className="flex items-center justify-center min-w-[160px] sm:min-w-[200px] aspect-[4/3] bg-white/5 rounded-3xl border border-white/10 shadow-sm mb-4">
            <AnimatedTemperature
              value={current.temperature_2m}
              unit="°"
              className="text-7xl sm:text-8xl md:text-9xl font-extrabold tracking-[-0.04em] leading-none"
            />
          </div>
          <p className="text-base md:text-lg text-text-secondary font-quicksand font-medium px-2">
            {info.description}
          </p>
          <p className="text-sm text-text-muted font-quicksand mt-1 px-2">
            Feels like {formatTemp(current.apparent_temperature)}
          </p>
        </div>

        {/* 3D MASCOT — Central focal point */}
        <WeatherMascot
          weatherCode={code}
          isDay={isDay}
          size={140}
          className="shrink-0 hidden sm:flex"
        />
        <WeatherMascot
          weatherCode={code}
          isDay={isDay}
          size={90}
          className="shrink-0 sm:hidden"
        />
      </div>

      {/* Quick stats row */}
      <div className="grid grid-cols-3 gap-4 mt-10 pt-6 relative z-10"
        style={{ borderTop: '1.5px solid rgba(0,0,0,0.04)' }}>
        <QuickStat label="High" value={formatTemp(daily?.temperature_2m_max?.[0])} />
        <QuickStat label="Low" value={formatTemp(daily?.temperature_2m_min?.[0])} />
        <QuickStat label="Rain" value={`${currentPrecip} mm`} />
      </div>
    </motion.div>
  );
}

function QuickStat({ label, value }) {
  return (
    <div className="text-center">
      <p className="text-[10px] text-text-muted font-quicksand uppercase tracking-widest font-bold mb-1.5">
        {label}
      </p>
      <p className="text-base font-bold text-text-hero font-outfit">{value}</p>
    </div>
  );
}
