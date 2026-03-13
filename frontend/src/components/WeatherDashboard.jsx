import React, { useEffect, useState, useMemo } from "react";
import { getWeather } from "./api";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function WeatherDashboard() {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [darkMode, setDarkMode] = useState(false);
  const [sortBy, setSortBy] = useState("comfortScore");
  const [minScore, setMinScore] = useState(0);

  // Load weather data
  useEffect(() => {
    async function load() {
      try {
        const citiesData = await getWeather();
        setCities(citiesData);
      } catch (err) {
        console.error(err);
        setError("Failed to load weather data");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Filter + sort
  const processedCities = useMemo(() => {
    const filtered = cities.filter((c) => c.comfortScore >= minScore);
    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === "temperature") return b.temperature - a.temperature;
      return b.comfortScore - a.comfortScore;
    });
    return sorted;
  }, [cities, sortBy, minScore]);

  // Chart data
  const chartData = useMemo(() => ({
    labels: processedCities.map(c => c.city),
    datasets: [
      {
        label: "Temperature (°C)",
        data: processedCities.map(c => c.temperature),
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59,130,246,0.2)",
        yAxisID: "y1",
      },
      {
        label: "Comfort Score",
        data: processedCities.map(c => c.comfortScore),
        borderColor: "#10b981",
        backgroundColor: "rgba(16,185,129,0.2)",
        yAxisID: "y2",
      }
    ]
  }), [processedCities]);

  // Chart options
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top", labels: { color: darkMode ? "white" : "black" } },
      title: { display: true, text: "Temperature & Comfort Score by City", color: darkMode ? "white" : "black" },
    },
    scales: {
      x: { ticks: { color: darkMode ? "white" : "black" } },
      y1: { type: "linear", position: "left", title: { display: true, text: "Temperature (°C)", color: darkMode ? "white" : "black" }, ticks: { color: darkMode ? "white" : "black" } },
      y2: { type: "linear", position: "right", title: { display: true, text: "Comfort Score", color: darkMode ? "white" : "black" }, ticks: { color: darkMode ? "white" : "black" }, grid: { drawOnChartArea: false }, min: 0, max: 100 },
    },
  };

  // Helpers
  const getScoreColor = (score) => {
    if (score >= 70) return "#16a34a";
    if (score >= 50) return "#f59e0b";
    return "#ef4444";
  };

  const getWeatherIcon = (weather) => {
    if (!weather) return "❓";
    const w = weather.toLowerCase();
    if (w.includes("cloud")) return "☁️";
    if (w.includes("rain") || w.includes("shower")) return "🌧️";
    if (w.includes("thunder")) return "⛈️";
    if (w.includes("sun") || w.includes("clear")) return "☀️";
    if (w.includes("snow")) return "❄️";
    return "🌤️";
  };

  const getRowHighlight = (index) => {
    if (index === 0) return darkMode ? "#064e3b" : "#d1fae5";
    if (index === 1) return darkMode ? "#14532d" : "#a7f3d0";
    if (index === 2) return darkMode ? "#166534" : "#6ee7b7";
    return darkMode ? "#1e293b" : "white";
  };

  if (loading) return <h2>Loading weather data...</h2>;
  if (error) return <h2>{error}</h2>;

  const bgColor = darkMode ? "#0f172a" : "#f8fafc";
  const cardColor = darkMode ? "#1e293b" : "white";
  const textColor = darkMode ? "white" : "black";

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", background: bgColor, minHeight: "100vh", color: textColor }}>

      {/* Dark Mode Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        style={{ marginBottom: "20px", padding: "8px 14px", cursor: "pointer", borderRadius: "6px", border: "none", background: darkMode ? "#334155" : "#1e293b", color: "white" }}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      {/* Sorting + Filtering Controls */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "20px" }}>
        <div>
          <label>Sort By: </label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="comfortScore">Comfort Score</option>
            <option value="temperature">Temperature</option>
          </select>
        </div>
        <div>
          <label>Minimum Comfort Score: </label>
          <input type="number" value={minScore} onChange={(e) => setMinScore(Number(e.target.value))} style={{ width: "60px" }} />
        </div>
      </div>

      <h2 style={{ marginBottom: "20px" }}>Top Comfortable Cities</h2>

      {/* Table */}
      <table style={{ width: "100%", borderCollapse: "collapse", background: cardColor, boxShadow: "0 2px 6px rgba(0,0,0,0.2)" }}>
        <thead style={{ background: "#1e293b", color: "white" }}>
          <tr>
            <th style={{ padding: "10px" }}>Rank</th>
            <th>City</th>
            <th>Weather</th>
            <th>Temperature</th>
            <th>Comfort Score</th>
          </tr>
        </thead>
        <tbody>
          {processedCities.map((city, index) => (
            <tr
              key={index}
              style={{
                textAlign: "center",
                borderBottom: darkMode ? "1px solid #334155" : "1px solid #eee",
                background: getRowHighlight(index),
                transition: "background 0.2s"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = darkMode ? "#334155" : "#f0f4f8"}
              onMouseLeave={(e) => e.currentTarget.style.background = getRowHighlight(index)}
            >
              <td style={{ padding: "10px" }}>{index + 1}</td>
              <td>{city.city}</td>
              <td>{getWeatherIcon(city.weather)} {city.weather}</td>
              <td>{city.temperature?.toFixed(1)}°C</td>
              <td>
                <span style={{ background: getScoreColor(city.comfortScore), color: "white", padding: "5px 10px", borderRadius: "6px", fontWeight: "bold" }}>
                  {city.comfortScore}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Chart */}
      <div style={{ marginTop: "40px", padding: "20px", background: cardColor, boxShadow: "0 2px 6px rgba(0,0,0,0.2)", borderRadius: "8px" }}>
        <Line data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}

export default WeatherDashboard;