import { useState, useEffect } from 'react';
import type { Location, WeatherData, ForecastData } from './types';
import { useLocation } from './hooks/useLocation';
import { fetchWeather, fetchForecast } from './services/weatherApi';
import { fetchLocationByName } from './services/locationApi';

import WeatherDisplay from './components/WeatherDisplay';
import LocationSearch from './components/LocationSearch';
import LocationList from './components/LocationList';
import UnitSwitcher from './components/UnitSwitcher';
import './App.css';

function App() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [units, setUnits] = useState<'metric' | 'imperial'>(() => (localStorage.getItem('units') as 'metric' | 'imperial') || 'metric');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const { currentLocation, savedLocations, addSavedLocation } = useLocation();

  useEffect(() => {
    const locationToFetch = selectedLocation || currentLocation;

    if (locationToFetch) {
      setLoading(true);
      setError(null);
      Promise.all([
        fetchWeather({ lat: locationToFetch.lat, lon: locationToFetch.lon }, units),
        fetchForecast({ lat: locationToFetch.lat, lon: locationToFetch.lon }, units)
      ]).then(([weatherData, forecastData]) => {
        setWeather(weatherData);
        setForecast(forecastData);
      }).catch(() => {
        setError('Failed to fetch weather data. Please try again.');
      }).finally(() => {
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, [selectedLocation, currentLocation, units]);

  const handleSearch = async (city: string) => {
    setLoading(true);
    setError(null);
    const foundLocation = await fetchLocationByName(city);
    if (foundLocation) {
      addSavedLocation(foundLocation);
      setSelectedLocation(foundLocation);
    } else {
      setError(`Could not find location: ${city}`);
      setLoading(false);
    }
  };

  const handleUnitChange = (newUnits: 'metric' | 'imperial') => {
    setUnits(newUnits);
    localStorage.setItem('units', newUnits);
  };

  return (
    <div className="app">
      <header>
        <h1>Weather App</h1>
        <div className="controls">
          <LocationSearch onSearch={handleSearch} />
          <UnitSwitcher units={units} onUnitChange={handleUnitChange} />
        </div>
      </header>
      <main>
        <aside>
          <LocationList
            locations={savedLocations}
            onLocationSelect={setSelectedLocation}
            currentLocation={currentLocation}
          />
        </aside>
        <section className="weather-content">
          {loading && <p>Loading...</p>}
          {error && <p className="error">{error}</p>}
          {weather && forecast && !loading && !error && (
            <WeatherDisplay weatherData={weather} forecastData={forecast} units={units} />
          )}
          {!weather && !loading && !error && (
            <div className="welcome-panel">
              <img src="/src/assets/react.svg" alt="Weather" style={{ width: 80, marginBottom: 16 }} />
              <h2>Welcome to Weather App!</h2>
              <p>
                Search for a city above or allow location access to see your local weather.<br />
                You can save locations and switch units anytime.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;