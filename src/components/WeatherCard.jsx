function WeatherCard({ weather }) {

  if (!weather) {
    return null;
  }

  function getWeatherEmoji(temperature) {

    if (temperature <= 0) return "🥶";
    if (temperature <= 15) return "❄️";
    if (temperature <= 25) return "🌤️";
    if (temperature <= 35) return "☀️";

    return "🔥";
  }

  return (

    <div className="weather-card">

      <h2>

        🌤 Weather Information

      </h2>

      <div className="weather-header">

        <div className="weather-icon">

          {getWeatherEmoji(weather.temperature_2m)}

        </div>

        <div>

          <h1>

            {weather.temperature_2m}°C

          </h1>

          <p>

            Current Temperature

          </p>

        </div>

      </div>

      <div className="weather-details">

        <div className="weather-item">

          <h3>🌡 Temperature</h3>

          <p>

            {weather.temperature_2m} °C

          </p>

        </div>

        <div className="weather-item">

          <h3>🤒 Feels Like</h3>

          <p>

            {weather.apparent_temperature} °C

          </p>

        </div>

        <div className="weather-item">

          <h3>💧 Humidity</h3>

          <p>

            {weather.relative_humidity_2m} %

          </p>

        </div>

        <div className="weather-item">

          <h3>💨 Wind Speed</h3>

          <p>

            {weather.wind_speed_10m} km/h

          </p>

        </div>

      </div>

    </div>

  );

}

export default WeatherCard;