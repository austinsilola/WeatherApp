import axios from 'axios';
import { Location } from '../types';

const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY'; // <-- Replace with your API key
const BASE_URL = 'https://api.openweathermap.org/geo/1.0';

export const fetchLocationByName = async (city: string): Promise<Location | null> => {
  try {
    const { data } = await axios.get(`${BASE_URL}/direct`, {
      params: { q: city, limit: 1, appid: API_KEY },
    });
    if (data && data.length > 0) {
      return { name: data[0].name, lat: data[0].lat, lon: data[0].lon };
    }
    return null;
  } catch (error) {
    console.error("Error fetching location by name:", error);
    return null;
  }
};