import React from "react";
import MetricCard from "./MetricCard";
import { Heart, Thermometer, Activity } from "lucide-react";

const Metrics = ({ patient }) => {
  if (!patient) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl">
      <MetricCard
        icon={<Activity className="text-blue-500" size={40} />}
        label="Respiratory Rate"
        value={`${patient.respiratory_rate?.value || 20} bpm`}
        status="Normal"
        color="text-green-500"
      />
      <MetricCard
        icon={<Thermometer className="text-orange-500" size={40} />}
        label="Temperature"
        value={`${patient.temperature?.value || 98.6}°F`}
        status="Normal"
        color="text-green-500"
      />
      <MetricCard
        icon={<Heart className="text-red-500" size={40} />}
        label="Heart Rate"
        value={`${patient.heart_rate?.value || 78} bpm`}
        status="Lower than Average"
        color="text-red-500"
      />
    </div>
  );
};

export default Metrics;
