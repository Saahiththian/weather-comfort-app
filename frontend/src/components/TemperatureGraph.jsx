import React from "react";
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

const TemperatureGraph = ({ cityData }) => {
  // cityData example: [{ city: "Colombo", temp: 28 }, { city: "Kandy", temp: 24 }]
  const labels = cityData.map((c) => c.city);
  const data = {
    labels,
    datasets: [
      {
        label: "Temperature (°C)",
        data: cityData.map((c) => c.temp),
        borderColor: "rgba(75,192,192,1)",
        backgroundColor: "rgba(75,192,192,0.2)",
      },
    ],
  };

  return <Line data={data} />;
};

export default TemperatureGraph;