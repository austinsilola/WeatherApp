import { useState } from 'react';
import { fetchWeatherByCoords, fetchWeatherByCity } from '../services/weatherApi';
import { WeatherData } from '../types';

export function useWeather() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  async function fetchWeather(location: any) {
    let data;
    if (location.lat && location.lon) {
      data = await fetchWeatherByCoords(location.lat, location.lon);
    } else if (location.name) {
      data = await fetchWeatherByCity(location.name);
    } else if (typeof location === 'string') {
      data = await fetchWeatherByCity(location);
    }
    setWeatherData(data);
  }

  return { weatherData, fetchWeather };
}