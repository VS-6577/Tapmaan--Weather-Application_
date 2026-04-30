import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWeather, useCitySearch } from './hooks/useWeather';
import { getWeatherVibe, getOrbColors } from './utils/weather';

import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import HourlyForecast from './components/HourlyForecast';
import DetailCards from './components/DetailCards';
import Forecast from './components/Forecast';
import WeeklyForecast from './components/WeeklyForecast';
import { LoadingScreen, ErrorScreen } from './components/StatusScreens';

export default function App() {
  const { weather, loading, error, location, lastUpdated, selectCity, refresh, fetchCurrentLocation } = useWeather();
  const { query, results, searching, search, clear } = useCitySearch();
  const [showWeekly, setShowWeekly] = useState(false);

  const isDay = weather?.current?.is_day === 1;

  const themeClass = useMemo(() => {
    return getWeatherVibe(weather?.current?.weather_code, isDay);
  }, [weather?.current?.weather_code, isDay]);

  const orbColors = useMemo(() => getOrbColors(themeClass), [themeClass]);
  const isLight = ['theme-sunny', 'theme-cloudy'].includes(themeClass);
  const isLowLuminosity = ['theme-night', 'theme-storm', 'theme-frost'].includes(themeClass);

  if (loading && !weather) return <LoadingScreen />;
  if (error && !weather) return <ErrorScreen message={error} onRetry={refresh} />;

  return (
    <AnimatePresence mode="wait">
      <motion.div 
        key={themeClass}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className={`min-h-screen flex flex-col justify-center ${themeClass} ${isLight ? 'high-contrast' : ''} ${isLowLuminosity ? 'low-luminosity' : ''} relative overflow-hidden`}
      >
      {/* ── Dynamic Mesh Gradient Orbs ── */}
      <div className="orb-drift w-[420px] h-[420px] top-[-12%] left-[-8%]"
        style={{ background: orbColors[0] }} />
      <div className="orb-drift w-[350px] h-[350px] top-[40%] right-[-10%]"
        style={{ background: orbColors[1], animationDelay: '-6s' }} />
      <div className="orb-drift w-[300px] h-[300px] bottom-[-10%] left-[30%]"
        style={{ background: orbColors[2], animationDelay: '-12s' }} />

      {/* ── Main Content ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 py-10 w-full">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10"
        >
          <div className="flex items-center gap-3.5">
            {/* Soft Tech Logo */}
            <motion.div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
              style={{ background: 'linear-gradient(135deg, #FF8C42, #F47B8A)' }}
              whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-lg font-extrabold font-outfit text-white tracking-tight">T</span>
            </motion.div>
            <div>
              <h1 className="text-2xl font-extrabold font-outfit text-text-hero tracking-tight leading-none">
                Tapmaan
              </h1>
              <p className="text-[11px] font-quicksand text-text-muted tracking-widest uppercase mt-0.5 font-medium">
                Live Weather
              </p>
            </div>
          </div>
          <SearchBar
            query={query}
            results={results}
            searching={searching}
            onSearch={search}
            onSelect={(city) => {
              selectCity(city);
              clear();
            }}
          />
        </motion.header>

        {/* ── Page Content ── */}
        <AnimatePresence mode="wait">
          {showWeekly ? (
            <motion.div
              key="weekly"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <WeeklyForecast weather={weather} onBack={() => setShowWeekly(false)} />
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-5 md:space-y-6">
                  <CurrentWeather
                    weather={weather}
                    location={location}
                    lastUpdated={lastUpdated}
                    onRefresh={refresh}
                    onLocationReset={fetchCurrentLocation}
                  />
                  <HourlyForecast weather={weather} />
                  <DetailCards weather={weather} />
                </div>

                {/* Right Column */}
                <div className="space-y-5 md:space-y-6">
                  <Forecast weather={weather} onViewAll={() => setShowWeekly(true)} />
                  <WindDirectionCard weather={weather} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-14 pb-8 text-center"
        >
          <p className="text-xs text-text-muted font-quicksand font-medium">
            Powered by{' '}
            <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer"
              className="text-primary hover:text-primary-deep transition-colors font-semibold">
              Open-Meteo
            </a>
            {' '}· Data refreshes every 5 minutes
          </p>
        </motion.footer>
      </div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ── Wind Direction Compass ── */
function WindDirectionCard({ weather }) {
  if (!weather?.current) return null;

  const direction = weather.current.wind_direction_10m;
  const speed = weather.current.wind_speed_10m;

  const compassLabel = (deg) => {
    const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return dirs[Math.round(deg / 22.5) % 16];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="soft-card p-6 sm:p-7"
      id="wind-direction-card"
    >
      <h2 className="text-xs font-bold text-text-muted font-quicksand uppercase tracking-widest mb-6">
        Wind Direction
      </h2>
      <div className="flex items-center justify-center">
        <div className="relative w-40 h-40">
          <svg viewBox="0 0 160 160" className="w-full h-full">
            <circle cx="80" cy="80" r="68" fill="none" stroke="rgba(255,140,66,0.10)" strokeWidth="2" />
            <circle cx="80" cy="80" r="50" fill="none" stroke="rgba(179,157,219,0.08)" strokeWidth="1" strokeDasharray="4 4" />
            {['N', 'E', 'S', 'W'].map((label, i) => {
              const angle = i * 90 - 90;
              const rad = (angle * Math.PI) / 180;
              const x = 80 + 60 * Math.cos(rad);
              const y = 80 + 60 * Math.sin(rad);
              return (
                <text key={label} x={x} y={y} textAnchor="middle" dominantBaseline="central"
                  fill="#A09DAE" fontSize="11" fontFamily="Quicksand" fontWeight="700">
                  {label}
                </text>
              );
            })}
          </svg>
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: direction }}
            transition={{ type: 'spring', stiffness: 80, damping: 15 }}
          >
            <div className="w-1.5 h-16 rounded-full relative" style={{ background: 'linear-gradient(to top, transparent, #FF8C42)' }}>
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full shadow-lg"
                style={{ background: '#FF8C42', boxShadow: '0 0 14px rgba(255,140,66,0.45)' }} />
            </div>
          </motion.div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-xl font-bold text-text-hero font-outfit">{Math.round(speed)}</p>
              <p className="text-[10px] text-text-muted font-quicksand">km/h</p>
            </div>
          </div>
        </div>
      </div>
      <p className="text-center mt-5 text-sm text-text-secondary font-quicksand font-medium">
        {compassLabel(direction)} · {Math.round(direction)}°
      </p>
    </motion.div>
  );
}
