import React, { useState } from "react";
import axios from "axios";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY ="2e7ef64dac2ffeb26a1a8f9528fdfe66"

  const fetchWeather = async () => {
    try {
      setError("");
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      setWeather(response.data);
    } catch (err) {
      setWeather(null);
      setError("City not found. Please enter a valid city name.");
    }
  };

  return (
    <main className="weather-container">
      <h1>🌦️ Weather Report</h1>

      <section className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </section>

      {error && <p className="error">{error}</p>}

      {weather && (
        <section className="weather-card">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <p>🌡️ Temperature: {weather.main.temp}°C</p>
          <p>☁️ Weather: {weather.weather[0].description}</p>
          <p>💨 Wind Speed: {weather.wind.speed} m/s</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
        </section>
      )}
    </main>
  );
};

export default Weather;
