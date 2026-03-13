// api.js
import axios from "axios";

export const getWeather = async () => {
  try {
    const response = await axios.get("http://localhost:5000/api/weather"); 
    // return the array of cities
    return response.data?.data || [];
  } catch (error) {
    console.error("Error fetching weather data:", error);
    return [];
  }
};

