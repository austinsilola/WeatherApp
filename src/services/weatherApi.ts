import axios from 'axios';
import { WeatherData, ForecastData } from '../types';

const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY'; // <-- Replace with your API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const fetchWeather = async (
  location: { lat: number; lon: number },
  units: string
): Promise<WeatherData> => {
  const { data } = await axios.get(`${BASE_URL}/weather`, {
    params: { ...location, units, appid: API_KEY },
  });
  return data;
};

export const fetchForecast = async (
  location: { lat: number; lon: number },
  units: string
): Promise<ForecastData> => {
  const { data } = await axios.get(`${BASE_URL}/forecast`, {
    params: { ...location, units, appid: API_KEY },
  });
  return data;
};