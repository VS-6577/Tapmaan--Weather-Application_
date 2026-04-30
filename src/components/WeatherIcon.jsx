import {
  KawaiiSun, KawaiiMoon, KawaiiCloud, KawaiiCloudSun, KawaiiCloudMoon,
  KawaiiRainCloud, KawaiiDrizzle, KawaiiSnowCloud, KawaiiThunder, KawaiiFog,
} from './KawaiiAssets';

const kawaiiMap = {
  Sun: KawaiiSun,
  Moon: KawaiiMoon,
  Cloud: KawaiiCloud,
  CloudSun: KawaiiCloudSun,
  CloudMoon: KawaiiCloudMoon,
  CloudRain: KawaiiRainCloud,
  CloudRainWind: KawaiiRainCloud,
  CloudDrizzle: KawaiiDrizzle,
  CloudSnow: KawaiiSnowCloud,
  CloudLightning: KawaiiThunder,
  CloudFog: KawaiiFog,
  Snowflake: KawaiiSnowCloud,
};

/**
 * Renders a kawaii weather mascot SVG with optional drift animation.
 */
export default function WeatherIcon({ name, size = 48, className = '', drift = false }) {
  const MascotComponent = kawaiiMap[name];
  if (!MascotComponent) return null;

  return (
    <div className={`inline-flex ${drift ? 'kawaii-drift' : ''}`}>
      <MascotComponent size={size} className={className} />
    </div>
  );
}
