# Weather Comfort Dashboard 🌤️

A React + Node.js dashboard that ranks cities by a **custom Comfort Index** and visualizes temperature & comfort trends. Includes filtering, sorting, charts, dark mode, and highlights top cities.

---

## 1. Setup Instructions

### Backend
1. Navigate to the backend folder:
   ```bash
   cd backend 
Install dependencies:

npm install

Start the backend server (default port 5000):

npm start
Frontend

Navigate to the frontend folder:

cd frontend

Install dependencies:

npm install

Start the React app:

npm start

Open http://localhost:3000
 in your browser.

2. Comfort Index Formula

The Comfort Index is computed on the backend using the following weather parameters:

Temperature (°C)

Humidity (%)

Wind Speed (m/s)

Cloudiness (%)

Formula:

Comfort Score = 100 
                - |22 - Temperature| * 2
                - (Humidity - 50) * 0.3
                - WindSpeed * 2
                - Cloudiness * 0.2

Score is clamped between 0 and 100.

22°C is considered the ideal temperature for comfort.

3. Reasoning Behind Variable Weights

Temperature: Most important for human comfort → highest weight.

Humidity: High humidity reduces comfort slightly → medium weight.

Wind Speed: Strong wind reduces comfort → medium weight.

Cloudiness: Mild impact → low weight.

Weights were chosen empirically to balance typical weather conditions for urban cities.

4. Trade-offs Considered

Including pressure, visibility, dew point could improve accuracy but would require more complex API calls.

Simpler formula ensures fast computation on backend.

Formula favors moderate climates, which may not reflect comfort perception in extreme-weather regions.

5. Cache Design Explanation

Backend uses in-memory caching to store recent API responses.

Cache avoids frequent calls to the weather API, improving performance.

Cache expiration is configurable (e.g., 10–15 minutes) to balance data freshness vs API limits.

6. Known Limitations

Only current weather data is used; no historical trends or forecasts.

Comfort Index is subjective; real-world comfort may vary.

Dew point not included due to API limitations.

Sorting/filtering is client-side; large datasets may affect performance.

7. Bonus Features

Dark Mode 🌙

Sorting by Comfort Score or Temperature

Filtering by Minimum Comfort Score

Graph of Temperature & Comfort Score per city

Top 3 cities highlighted with colors 🎖️ 