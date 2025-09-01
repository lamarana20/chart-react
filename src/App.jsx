import React, { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import PatientInfo from "./components/PatientInfo";
import BloodPressureChart from "./components/BloodPressureChart";
import Metrics from "./components/Metrics";
import DiagnosisList from "./components/DiagnosisList";
import LabResults from "./components/LabResults";
import { getPatientData } from "./api/patientApi";
import "./index.css";

const App = () => {
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const username = "coalition";
      const password = "skills-test";

      const data = await getPatientData(username, password, "Jessica Taylor");
      setPatient(data);
    };
    fetchData();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar Patients */}
      <aside className="w-1/4 bg-white shadow-md">
        <Sidebar />
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 space-y-6">
        {patient && (
          <>
            {/* Chart */}
            <section className="bg-white p-6 rounded-xl shadow-md">
              <BloodPressureChart diagnosisHistory={patient.diagnosis_history} />
            </section>

            {/* Metrics */}
            <Metrics patient={patient} />

            {/* Diagnosis List */}
            <DiagnosisList diagnoses={patient.diagnostic_list} />
          </>
        )}
      </main>

      {/* Right panel */}
      {patient && (
        <aside className="w-1/4 bg-white p-6 shadow-md space-y-6">
          <PatientInfo patient={patient} />
          <LabResults results={patient.lab_results} />
        </aside>
      )}
    </div>
  );
};

export default App;
