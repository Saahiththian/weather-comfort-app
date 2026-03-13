const express = require("express");
const router = express.Router();
const cities = require("../cities.json");

const { fetchWeather } = require("../services/weatherService");
const { calculateComfort } = require("../utils/comfortIndex");
const cache = require("../cache/cache");

router.get("/", async (req, res) => {

  try {

    // Check cache first
    if (cache.has("weatherData")) {
      return res.json({
        cache: "HIT",
        data: cache.get("weatherData")
      });
    }

    // Fetch weather data in parallel
    const weatherPromises = cities.slice(0,10).map(city =>
      fetchWeather(city.CityCode)
    );

    const weatherResults = await Promise.all(weatherPromises);

    // Process results
    let results = weatherResults.map(data => {

      const tempKelvin = data.main.temp;
      const tempCelsius = tempKelvin - 273.15;
      const humidity = data.main.humidity;
      const wind = data.wind.speed;

      const score = calculateComfort(tempCelsius, humidity, wind);

      return {
        city: data.name,
        weather: data.weather[0].description,
        temperature: Number(tempCelsius.toFixed(2)),
        comfortScore: score
      };
    });

    // Sort by comfort score
    results.sort((a,b) => b.comfortScore - a.comfortScore);

    // Store in cache
    cache.set("weatherData", results);

    res.json({
      cache: "MISS",
      data: results
    });

  } catch (error) {

    console.error("Weather API Error:", error.message);

    res.status(500).json({
      error: "Failed to fetch weather data",
      message: "Please try again later"
    });

  }

});

router.get("/cache-status", (req, res) => {

  if (cache.has("weatherData")) {
    res.json({
      cache: "HIT",
      message: "Weather data is currently cached"
    });
  } else {
    res.json({
      cache: "MISS",
      message: "Cache empty, next request will fetch from API"
    });
  }

});

module.exports = router;