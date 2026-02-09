import React from 'react';
import '../style.css';

function WeatherForecast({ forecast, isCelsius }) {
  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const getFormattedDay = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  const convertTemp = (temp) => {
    if (isCelsius) {
      return Math.round(temp);
    }
    return Math.round((temp * 9) / 5 + 32);
  };

  return (
    <section className="forecast-section">
      <h3 className="forecast-title">📅 5-Day Forecast</h3>
      <div className="forecast-container">
        {forecast.map((day, index) => (
          <div key={index} className="forecast-card">
            <p className="forecast-day">
              {getFormattedDay(day.dt)}
            </p>
            <p className="forecast-date">
              {formatDate(day.dt)}
            </p>

            <img
              src={getWeatherIcon(day.weather[0].icon)}
              alt={day.weather[0].main}
              className="forecast-icon"
            />

            <p className="forecast-condition">
              {day.weather[0].main}
            </p>

            <div className="forecast-temp-range">
              <span className="forecast-temp-max">
                {convertTemp(day.main.temp_max)}°
              </span>
              <span className="forecast-temp-min">
                {convertTemp(day.main.temp_min)}°
              </span>
            </div>

            <div className="forecast-details">
              <span className="forecast-humidity">
                💧 {day.main.humidity}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WeatherForecast;
