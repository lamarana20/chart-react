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
  Legend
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

const BloodPressureChart = ({ diagnosisHistory }) => {
  if (!diagnosisHistory || diagnosisHistory.length === 0)
    return <p>Loading chart...</p>;

  const labels = diagnosisHistory.map(d => `${d.month} ${d.year}`);
  const systolicData = diagnosisHistory.map(d => d.blood_pressure.systolic.value);
  const diastolicData = diagnosisHistory.map(d => d.blood_pressure.diastolic.value);

  const data = {
    labels,
    datasets: [
      {
        label: "Systolic",
        data: systolicData,
        borderColor: "rgba(54, 162, 235, 1)",
        backgroundColor: "rgba(54, 162, 235, 0.2)",
        fill: true,
        tension: 0.3
      },
      {
        label: "Diastolic",
        data: diastolicData,
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        fill: true,
        tension: 0.3
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Blood Pressure History" }
    },
    scales: { y: { beginAtZero: true } }
  };

  return <Line data={data} options={options} />;
};

export default BloodPressureChart;
