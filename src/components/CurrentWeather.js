import React from 'react';
import '../style.css';

function CurrentWeather({ weatherData, isCelsius }) {

  const getTemp = (kelvin) => {
    if (isCelsius) {
      return Math.round(kelvin);
    }
    return Math.round((kelvin * 9) / 5 + 32);
  };

  const currentTemp = getTemp(weatherData.main.temp);
  const feelsLike = getTemp(weatherData.main.feels_like);
  const tempMin = getTemp(weatherData.main.temp_min);
  const tempMax = getTemp(weatherData.main.temp_max);

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
  };

  const formatDate = () => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section className="current-weather-section">

      <div className="weather-header">
        <div className="location-details">
          <h2 className="city-name">
            {weatherData.name}, {weatherData.sys.country}
          </h2>
          <p className="weather-description">
            {weatherData.weather[0].main}
          </p>
          <p className="current-date">{formatDate()}</p>
        </div>

        <div className="temperature-display">
          <img
            src={getWeatherIcon(weatherData.weather[0].icon)}
            alt={weatherData.weather[0].main}
            className="weather-icon-large"
          />
          <div className="temp-info">
            <span className="current-temp">{currentTemp}°</span>
            <span className="feels-like">Feels like {feelsLike}°</span>
          </div>
        </div>
      </div>

      <div className="weather-details-grid">

        <div className="detail-card">
          <div className="detail-icon">💧</div>
          <div className="detail-info">
            <p className="detail-label">Humidity</p>
            <p className="detail-value">{weatherData.main.humidity}%</p>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-icon">💨</div>
          <div className="detail-info">
            <p className="detail-label">Wind Speed</p>
            <p className="detail-value">{weatherData.wind.speed.toFixed(1)} m/s</p>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-icon">🌡️</div>
          <div className="detail-info">
            <p className="detail-label">Temperature Range</p>
            <p className="detail-value">{tempMin}° - {tempMax}°</p>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-icon">🎯</div>
          <div className="detail-info">
            <p className="detail-label">Pressure</p>
            <p className="detail-value">{weatherData.main.pressure} hPa</p>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-icon">👁️</div>
          <div className="detail-info">
            <p className="detail-label">Visibility</p>
            <p className="detail-value">{(weatherData.visibility / 1000).toFixed(1)} km</p>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-icon">☁️</div>
          <div className="detail-info">
            <p className="detail-label">Cloud Coverage</p>
            <p className="detail-value">{weatherData.clouds.all}%</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CurrentWeather;
