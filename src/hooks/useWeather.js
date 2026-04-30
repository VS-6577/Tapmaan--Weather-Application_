import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchWeatherData, searchCities } from '../services/api';

const POLL_INTERVAL = 5 * 60 * 1000; // 5 minutes

/**
 * Custom hook for managing weather data with real-time polling.
 * Handles geolocation, city search, and automatic data refresh.
 */
export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const intervalRef = useRef(null);

  // ── Fetch Weather for a Given Location ──
  const fetchWeather = useCallback(async (lat, lon, name) => {
    try {
      setError(null);
      const data = await fetchWeatherData(lat, lon);
      setWeather(data);
      setLocation({ lat, lon, name: name || 'Current Location' });
      setLastUpdated(new Date());
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
      console.error('Weather fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Set Up Polling ──
  const startPolling = useCallback((lat, lon, name) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    fetchWeather(lat, lon, name);
    intervalRef.current = setInterval(() => {
      fetchWeather(lat, lon, name);
    }, POLL_INTERVAL);
  }, [fetchWeather]);

  // ── Fetch Current Location Explicitly ──
  const fetchCurrentLocation = useCallback(() => {
    setLoading(true);
    localStorage.removeItem('tapmaan_saved_city');
    
    const fallbackToIP = () => {
      fetch('https://get.geojs.io/v1/ip/geo.json')
        .then(res => res.json())
        .then(data => {
          if (data.latitude && data.longitude) {
            startPolling(parseFloat(data.latitude), parseFloat(data.longitude), `${data.city}, ${data.country}`);
          } else {
            startPolling(51.5074, -0.1278, 'London, United Kingdom');
          }
        })
        .catch((e) => {
          console.warn('IP Geolocation failed:', e);
          startPolling(51.5074, -0.1278, 'London, United Kingdom');
        });
    };

    if (!navigator.geolocation) {
      fallbackToIP();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`);
          const data = await res.json();
          const name = data.city || data.locality || data.principalSubdivision || 'Current Location';
          startPolling(latitude, longitude, name);
        } catch (e) {
          startPolling(latitude, longitude, 'Current Location');
        }
      },
      (geoError) => {
        console.warn('Geolocation denied or failed, falling back to IP:', geoError.message);
        fallbackToIP();
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
    );
  }, [startPolling]);

  // ── Select a City (from search) ──
  const selectCity = useCallback((city) => {
    setLoading(true);
    const name = [city.name, city.admin1, city.country].filter(Boolean).join(', ');
    
    try {
      localStorage.setItem('tapmaan_saved_city', JSON.stringify({
        lat: city.latitude,
        lon: city.longitude,
        name: name
      }));
    } catch (e) {
      console.warn('Failed to save city to localStorage', e);
    }

    startPolling(city.latitude, city.longitude, name);
  }, [startPolling]);

  // ── Initialization (LocalStorage & Geolocation) ──
  useEffect(() => {
    try {
      const savedCity = localStorage.getItem('tapmaan_saved_city');
      if (savedCity) {
        const { lat, lon, name } = JSON.parse(savedCity);
        startPolling(lat, lon, name);
        return () => {
          if (intervalRef.current) clearInterval(intervalRef.current);
        };
      }
    } catch (e) {
      console.warn('Failed to read saved city from localStorage', e);
    }

    fetchCurrentLocation();

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchCurrentLocation, startPolling]);

  // ── Manual Refresh ──
  const refresh = useCallback(() => {
    if (location) {
      setLoading(true);
      fetchWeather(location.lat, location.lon, location.name);
    }
  }, [location, fetchWeather]);

  return {
    weather,
    loading,
    error,
    location,
    lastUpdated,
    selectCity,
    refresh,
    fetchCurrentLocation,
  };
}

/**
 * Custom hook for city search with debouncing.
 */
export function useCitySearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const debounceRef = useRef(null);

  const search = useCallback((value) => {
    setQuery(value);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (!value || value.trim().length < 2) {
      setResults([]);
      setSearching(false);
      return;
    }

    setSearching(true);

    debounceRef.current = setTimeout(async () => {
      try {
        const cities = await searchCities(value);
        setResults(cities);
      } catch (err) {
        console.error('City search error:', err);
        setResults([]);
      } finally {
        setSearching(false);
      }
    }, 350);
  }, []);

  const clear = useCallback(() => {
    setQuery('');
    setResults([]);
    setSearching(false);
  }, []);

  return { query, results, searching, search, clear };
}
