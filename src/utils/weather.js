// ── Weather Code → Description & Icon Mappings ──

export const WMO_CODES = {
  0: { description: 'Clear Sky', icon: 'Sun', night: 'Moon', emoji: '☀️' },
  1: { description: 'Mainly Clear', icon: 'Sun', night: 'Moon', emoji: '🌤️' },
  2: { description: 'Partly Cloudy', icon: 'CloudSun', night: 'CloudMoon', emoji: '⛅' },
  3: { description: 'Overcast', icon: 'Cloud', night: 'Cloud', emoji: '☁️' },
  45: { description: 'Foggy', icon: 'CloudFog', night: 'CloudFog', emoji: '🌫️' },
  48: { description: 'Rime Fog', icon: 'CloudFog', night: 'CloudFog', emoji: '🌫️' },
  51: { description: 'Light Drizzle', icon: 'CloudDrizzle', night: 'CloudDrizzle', emoji: '🌦️' },
  53: { description: 'Moderate Drizzle', icon: 'CloudDrizzle', night: 'CloudDrizzle', emoji: '🌦️' },
  55: { description: 'Dense Drizzle', icon: 'CloudDrizzle', night: 'CloudDrizzle', emoji: '🌧️' },
  56: { description: 'Freezing Drizzle', icon: 'CloudSnow', night: 'CloudSnow', emoji: '❄️' },
  57: { description: 'Dense Freezing Drizzle', icon: 'CloudSnow', night: 'CloudSnow', emoji: '❄️' },
  61: { description: 'Slight Rain', icon: 'CloudRain', night: 'CloudRain', emoji: '🌧️' },
  63: { description: 'Moderate Rain', icon: 'CloudRain', night: 'CloudRain', emoji: '🌧️' },
  65: { description: 'Heavy Rain', icon: 'CloudRainWind', night: 'CloudRainWind', emoji: '⛈️' },
  66: { description: 'Freezing Rain', icon: 'CloudSnow', night: 'CloudSnow', emoji: '🌨️' },
  67: { description: 'Heavy Freezing Rain', icon: 'CloudSnow', night: 'CloudSnow', emoji: '🌨️' },
  71: { description: 'Slight Snowfall', icon: 'Snowflake', night: 'Snowflake', emoji: '🌨️' },
  73: { description: 'Moderate Snowfall', icon: 'Snowflake', night: 'Snowflake', emoji: '❄️' },
  75: { description: 'Heavy Snowfall', icon: 'Snowflake', night: 'Snowflake', emoji: '❄️' },
  77: { description: 'Snow Grains', icon: 'Snowflake', night: 'Snowflake', emoji: '❄️' },
  80: { description: 'Slight Showers', icon: 'CloudRain', night: 'CloudRain', emoji: '🌦️' },
  81: { description: 'Moderate Showers', icon: 'CloudRain', night: 'CloudRain', emoji: '🌧️' },
  82: { description: 'Violent Showers', icon: 'CloudRainWind', night: 'CloudRainWind', emoji: '⛈️' },
  85: { description: 'Slight Snow Showers', icon: 'Snowflake', night: 'Snowflake', emoji: '🌨️' },
  86: { description: 'Heavy Snow Showers', icon: 'Snowflake', night: 'Snowflake', emoji: '🌨️' },
  95: { description: 'Thunderstorm', icon: 'CloudLightning', night: 'CloudLightning', emoji: '⛈️' },
  96: { description: 'Thunderstorm with Hail', icon: 'CloudLightning', night: 'CloudLightning', emoji: '⛈️' },
  99: { description: 'Severe Thunderstorm', icon: 'CloudLightning', night: 'CloudLightning', emoji: '⛈️' },
};

/**
 * Returns a mesh-gradient theme class based on weather code and day/night.
 */
export function getWeatherVibe(weatherCode, isDay = true) {
  if (!isDay) return 'theme-night';
  if (weatherCode === undefined || weatherCode === null) return 'theme-sunny';
  if (weatherCode <= 1) return 'theme-sunny';
  if (weatherCode === 2 || weatherCode === 3) return 'theme-cloudy';
  if ((weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 82)) return 'theme-rain';
  if ((weatherCode >= 71 && weatherCode <= 77) || (weatherCode >= 85 && weatherCode <= 86)) return 'theme-frost';
  if (weatherCode >= 95 && weatherCode <= 99) return 'theme-storm';
  return 'theme-sunny';
}

/**
 * Returns the 3D mascot image path for a weather code.
 */
export function getMascotPath(weatherCode, isDay = true) {
  let base = [];
  if (weatherCode === undefined || weatherCode === null) return ['/mascots/sun.png'];
  if (weatherCode <= 1) base = isDay ? ['/mascots/sun.png'] : ['/mascots/moon.png'];
  else if (weatherCode === 2 || weatherCode === 3) base = isDay ? ['/mascots/cloud.png'] : ['/mascots/moon.png', '/mascots/cloud.png'];
  else if ((weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 82)) base = isDay ? ['/mascots/rain.png'] : ['/mascots/moon.png', '/mascots/rain.png'];
  else if ((weatherCode >= 71 && weatherCode <= 77) || (weatherCode >= 85 && weatherCode <= 86)) base = isDay ? ['/mascots/snow.png'] : ['/mascots/moon.png', '/mascots/snow.png'];
  else if (weatherCode >= 95 && weatherCode <= 99) base = isDay ? ['/mascots/storm.png'] : ['/mascots/moon.png', '/mascots/storm.png'];
  else base = isDay ? ['/mascots/sun.png'] : ['/mascots/moon.png'];
  return base;
}

export function getWeatherInfo(code) {
  return WMO_CODES[code] || { description: 'Unknown', icon: 'Cloud', night: 'Cloud', emoji: '🌈' };
}

export function isNighttime(currentTime, sunrise, sunset) {
  if (!currentTime || !sunrise || !sunset) return false;
  const now = new Date(currentTime);
  const rise = new Date(sunrise);
  const set = new Date(sunset);
  return now < rise || now > set;
}

export function formatTemp(temp, unit = '°C') {
  if (temp === undefined || temp === null) return '--';
  return `${Math.round(temp)}${unit}`;
}

export function formatWind(speed) {
  if (speed === undefined || speed === null) return '--';
  return `${Math.round(speed)} km/h`;
}

export function getUVLabel(uv) {
  if (uv <= 2) return 'Low';
  if (uv <= 5) return 'Moderate';
  if (uv <= 7) return 'High';
  if (uv <= 10) return 'Very High';
  return 'Extreme';
}

export function formatTime(isoString) {
  if (!isoString) return '--:--';
  const d = new Date(isoString);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function formatDay(dateString) {
  if (!dateString) return '';
  const d = new Date(dateString + 'T00:00:00');
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (d.toDateString() === today.toDateString()) return 'Today';
  if (d.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
  return d.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
}

/**
 * Mesh gradient orb colors per theme
 */
export function getOrbColors(themeClass) {
  switch (themeClass) {
    case 'theme-sunny':
      return ['#FFD54F', '#FF8C42', '#F47B8A'];
    case 'theme-night':
      return ['#311B92', '#512DA8', '#1A237E'];
    case 'theme-rain':
      return ['#64B5F6', '#B39DDB', '#BBDEFB'];
    case 'theme-cloudy':
      return ['#E8E4F0', '#C8F7DC', '#F0ECF6'];
    case 'theme-frost':
      return ['#E0F7FA', '#B2EBF2', '#80DEEA'];
    case 'theme-storm':
      return ['#4A148C', '#37474F', '#7E57C2'];
    default:
      return ['#FFB88C', '#C8F7DC', '#F47B8A'];
  }
}
