import Image from 'next/image';
import './WeatherCard.scss';
export default function WeatherCard({ weatherData }) {
  if (!weatherData) return null;

  return (
    <div className="weather-card bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">{weatherData.name}</h2>
        <div className="flex items-center justify-center mb-4">
          <Image
            src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            alt={weatherData.weather[0].description}
            width={80}
            height={80}
            className="w-20 h-20"
          />
          <div className="text-5xl font-bold temperature">
            {Math.round(weatherData.main.temp)}°C
          </div>
        </div>
        <p className="text-xl capitalize mb-2 description">
          {weatherData.weather[0].description}
        </p>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <p className="text-gray-500">Humidity</p>
            <p className="font-bold humidity">{weatherData.main.humidity}%</p>
          </div>
          <div>
            <p className="text-gray-500">Wind Speed</p>
            <p className="font-bold wind-speed">{weatherData.wind.speed} m/s</p>
          </div>
        </div>
      </div>
    </div>
  );
}