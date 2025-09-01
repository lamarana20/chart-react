import React from "react";

const LabResults = ({ results }) => {
  if (!results || results.length === 0) return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="text-lg font-bold mb-4">Lab Results</h3>
      <ul className="space-y-3">
        {results.map((r, idx) => (
          <li
            key={idx}
            className="flex justify-between items-center p-3 border rounded-lg hover:bg-gray-50"
          >
            <span>{r}</span> 
            <button className="text-blue-600 font-medium">View</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LabResults;
