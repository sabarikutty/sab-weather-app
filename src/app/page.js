'use client';

import { useState } from 'react';
import WeatherCard from '../components/WeatherCard/WeatherCard';
import { getWeatherByCity } from '../services/weatherService';
import SearchBar from 'components/SearchBar/SearchBar';

export default function Home() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (city) => {
    try {
      setLoading(true);
      setError('');
      const data = await getWeatherByCity(city);
      setWeather(data);
    } catch (err) {
      setError('City not found. Please try again.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Weather Forecast
          </h1>
          <p className="text-gray-600">
            Enter a city name to get the current weather information
          </p>
        </div>

        <div className="flex flex-col items-center gap-8">
          <SearchBar onSearch={handleSearch} />
          
          {loading && (
            <div className="text-gray-600">Loading weather data...</div>
          )}
          
          {error && (
            <div className="text-red-500">{error}</div>
          )}
          
          {weather && <WeatherCard weatherData={weather} />}
        </div>
      </div>
    </div>
  );
}
