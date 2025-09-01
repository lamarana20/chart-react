import React from "react";

const MetricCard = ({ icon, label, value, status, color }) => {
  return (
    <div className="flex flex-col items-center bg-white shadow-md rounded-xl p-6">
      <div className="mb-2">{icon}</div>
      <p className="text-gray-500">{label}</p>
      <h3 className="text-2xl font-bold">{value}</h3>
      <span className={`mt-1 text-sm font-medium ${color}`}>{status}</span>
    </div>
  );
};

export default MetricCard;
