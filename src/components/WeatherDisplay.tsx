import React from 'react';
import type { WeatherData, ForecastData } from '../types';

interface Props {
  weatherData: WeatherData;
  forecastData: ForecastData;
  units: 'metric' | 'imperial';
}

const WeatherDisplay: React.FC<Props> = ({ weatherData, forecastData, units }) => {
  const unitSymbol = units === 'metric' ? '°C' : '°F';
  const speedSymbol = units === 'metric' ? 'm/s' : 'mph';
  const dailyForecasts = forecastData.list.filter((_, index) => index % 8 === 0);

  return (
    <div className="weather-display">
      <div className="current-weather">
        <h2>{weatherData.name}</h2>
        <img 
          src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`} 
          alt={weatherData.weather[0].description} 
        />
        <p className="temp">{weatherData.main.temp.toFixed(1)} {unitSymbol}</p>
        <p className="description">{weatherData.weather[0].description}</p>
        <p>Humidity: {weatherData.main.humidity}%</p>
        <p>Wind: {weatherData.wind.speed.toFixed(1)} {speedSymbol}</p>
      </div>
      <h3>5-Day Forecast</h3>
      <div className="forecast-container">
        {dailyForecasts.map(item => (
          <div key={item.dt} className="forecast-item">
            <p>{new Date(item.dt * 1000).toLocaleDateString(undefined, { weekday: 'short' })}</p>
            <img 
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`} 
              alt={item.weather[0].description} 
            />
            <p>{item.main.temp.toFixed(1)} {unitSymbol}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherDisplay;