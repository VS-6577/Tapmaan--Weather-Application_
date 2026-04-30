import { motion } from 'framer-motion';
import {
  Droplets, Wind, Eye, Gauge, Sunrise, Sunset, Thermometer, ShieldAlert,
} from 'lucide-react';
import { formatTime, formatWind, getUVLabel } from '../utils/weather';

/**
 * Soft Tech detail metric cards — neumorphic glass with warm-tint accents.
 */

const cardAccents = [
  { bg: 'rgba(255,140,66,0.06)', icon: '#FF8C42' },
  { bg: 'rgba(100,181,246,0.06)', icon: '#64B5F6' },
  { bg: 'rgba(179,157,219,0.06)', icon: '#B39DDB' },
  { bg: 'rgba(244,123,138,0.06)', icon: '#F47B8A' },
  { bg: 'rgba(255,213,79,0.06)', icon: '#FFD54F' },
  { bg: 'rgba(91,214,162,0.06)', icon: '#5BD6A2' },
  { bg: 'rgba(255,184,140,0.06)', icon: '#FFB88C' },
  { bg: 'rgba(100,181,246,0.06)', icon: '#64B5F6' },
];

export default function DetailCards({ weather }) {
  if (!weather?.current || !weather?.daily) return null;

  const { current, daily } = weather;

  const cards = [
    { Icon: Droplets, label: 'Humidity', value: `${current.relative_humidity_2m}%`, id: 'humidity-card' },
    { Icon: Wind, label: 'Wind', value: formatWind(current.wind_speed_10m), sub: `Gusts ${formatWind(current.wind_gusts_10m)}`, id: 'wind-card' },
    { Icon: Gauge, label: 'Pressure', value: `${Math.round(current.pressure_msl)} hPa`, id: 'pressure-card' },
    { Icon: Eye, label: 'Cloud Cover', value: `${current.cloud_cover}%`, id: 'cloud-card' },
    { Icon: Sunrise, label: 'Sunrise', value: formatTime(daily.sunrise?.[0]), id: 'sunrise-card' },
    { Icon: Sunset, label: 'Sunset', value: formatTime(daily.sunset?.[0]), id: 'sunset-card' },
    { Icon: ShieldAlert, label: 'UV Index', value: daily.uv_index_max?.[0]?.toFixed(1) ?? '--', sub: getUVLabel(daily.uv_index_max?.[0] ?? 0), id: 'uv-card' },
    { Icon: Thermometer, label: 'Feels Like', value: `${Math.round(current.apparent_temperature)}°`, id: 'feelslike-card' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
      {cards.map((card, index) => {
        const accent = cardAccents[index % cardAccents.length];
        return (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.12 + index * 0.05, duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
            className="soft-card p-5 flex flex-col gap-3.5"
            style={{ background: accent.bg }}
            id={card.id}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: `${accent.icon}15` }}>
                <card.Icon size={16} style={{ color: accent.icon }} />
              </div>
              <span className="text-[10px] text-text-muted font-quicksand uppercase tracking-widest font-bold">
                {card.label}
              </span>
            </div>
            <div>
              <p className="text-xl font-bold text-text-hero font-outfit">
                {card.value}
              </p>
              {card.sub && (
                <p className="text-xs text-text-muted font-quicksand mt-0.5 font-medium">
                  {card.sub}
                </p>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
