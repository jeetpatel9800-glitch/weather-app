import React, { useState, useEffect } from 'react';
import './style.css';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import WeatherForecast from './components/WeatherForecast';

const API_KEY = process.env.REACT_APP_API || 'f36e16f1f93ef9045f4cf8b61f3c5a3b';

function App() {
  const [, setCity] = useState('london');
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [isCelsius, setIsCelsius] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchWeatherData = async (searchCity) => {
    if (!searchCity.trim()) {
      setError('Please enter a city name');
      return;
    } 

    setLoading(true);
    setError('');
  
    if (!API_KEY) {
      setError("Api is not calling");
      setLoading(false);
      return;
    }

    try {

      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${API_KEY}&units=metric`;
      const weatherRes = await fetch(weatherUrl);

      if (!weatherRes.ok) {
        let apiMsg = '';
        try {
          const errJson = await weatherRes.json();
          if (errJson && errJson.message) apiMsg = ` - ${errJson.message}`;
        } catch (e){} 
        
        if (weatherRes.status === 404) {
          throw new Error(`City "${searchCity}" not found. Please check the spelling.${apiMsg}`);
        } else if (weatherRes.status === 401) {
          throw new Error('API authentication failed. Please verify your API key.' + apiMsg);
        } else if (weatherRes.status === 429) {
          throw new Error('API rate limit exceeded. Please try again later.' + apiMsg);
        } else {
          throw new Error(`HTTP Error: ${weatherRes.status}${apiMsg}`);
        }
      }

      const weather = await weatherRes.json();
      setWeatherData(weather);
      setCity(weather.name);

      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${searchCity}&appid=${API_KEY}&units=metric`;
      const forecastRes = await fetch(forecastUrl);

      if (forecastRes.ok) {
        const forecastJson = await forecastRes.json();

        const dayForecasts = {};
        forecastJson.list.forEach((item) => {
          const date = new Date(item.dt * 1000).toLocaleDateString();
          if (!dayForecasts[date]) {
            dayForecasts[date] = item;
          }
        });

        const nextFiveDays = Object.values(dayForecasts).slice(1, 6);
        setForecastData(nextFiveDays);
      }
    } catch (err) {
      console.error('Weather fetch error:', err);
      setError(err.message || 'An unexpected error occurred while fetching weather data.');
      setWeatherData(null);
      setForecastData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherData('London');
  }, []);

  const handleSearch = (searchCity) => {
    fetchWeatherData(searchCity);
  };

  const handleToggleUnit = () => {
    setIsCelsius(!isCelsius);
  };

  const getThemeClass = () => {
    if (!weatherData) return 'theme-default'; 

    const condition = weatherData.weather[0].main.toLowerCase();
    const clouds = weatherData.clouds.all;

    switch (condition) {
      case 'clear':
      case 'sunny':
        return 'theme-clear';
      case 'rain':
      case 'drizzle':
        return 'theme-rainy';
      case 'snow':
        return 'theme-snow';
      case 'thunderstorm':
        return 'theme-storm';
      case 'clouds':
        return clouds > 70 ? 'theme-cloudy' : 'theme-partly-cloudy';
      case 'Mist':
      case 'Smoke':
      case 'Haze':
      case 'Fog':
        return 'theme-foggy';
      default:
        return 'theme-default';
    }
  };

  return (
    <div className={`app-container ${getThemeClass()}`}>
      <div className="main-content">

        <header className="app-header">
          <h1 className="app-title">⛅ Weather Dashboard</h1>
          <button
            className="temperature-toggle"
            onClick={handleToggleUnit}
            aria-label="Toggle temperature unit"
          >
            °{isCelsius ? 'C' : 'F'} | Switch to °{isCelsius ? 'F' : 'C'}
          </button>
        </header>

        <SearchBar onSearch={handleSearch} isLoading={loading} />

        {error && (
          <div className="error-box">
            {/* <span>⚠️</span> */}
            <p>{error}</p>
          </div>
        )}

        {loading && (
          <div className="loading-box">
            <div className="spinner"></div>
            <p>Loading weather data...</p>
          </div>
        )}

        {weatherData && !loading && (
          <>

            <CurrentWeather
              weatherData={weatherData}
              isCelsius={isCelsius}
            />

            {forecastData.length > 0 && (
              <WeatherForecast
                forecast={forecastData}
                isCelsius={isCelsius}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
