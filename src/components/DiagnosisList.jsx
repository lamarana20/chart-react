import React from "react";

const DiagnosisList = ({ diagnoses }) => {
  if (!diagnoses) return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="text-lg font-bold mb-4">Diagnostic List</h3>
      <table className="w-full border-collapse">
        <thead>
          <tr className="text-left bg-gray-100">
            <th className="p-3">Problem/Diagnosis</th>
            <th className="p-3">Description</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {diagnoses.map((d, idx) => (
            <tr key={idx} className="border-t">
              <td className="p-3 font-semibold">{d.name}</td>
              <td className="p-3 text-gray-600">{d.description}</td>
              <td className="p-3">
                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-sm">
                  {d.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DiagnosisList;
