import React, { useState } from "react";
import { CakeIcon, UserIcon, PhoneIcon, HeartIcon, ShieldCheckIcon } from "@heroicons/react/24/solid";

const PatientInfo = ({ patient }) => {
  const [showMore, setShowMore] = useState(false);

  if (!patient) return <p className="text-gray-500 text-center mt-4">Loading patient data...</p>;

  const {
    name,
    profile_picture,
    gender,
    date_of_birth,
    phone_number,
    insurance_type,
    emergency_contact,
    diagnosis_history,
    diagnostic_list,
    lab_results,
  } = patient;

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const InfoRow = ({ icon: Icon, label, value }) => (
    <div className="flex items-center gap-3">
      <Icon className="w-5 h-5 text-[#072635]" />
      <div className="flex flex-col">
        <span className="text-[14px] leading-[19px] font-medium font-manrope text-[#072635] capitalize opacity-100">
          {label}
        </span>
        <span className="text-[14px] leading-[19px] font-bold font-manrope text-[#072635] opacity-100">
          {value || "N/A"}
        </span>
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-[16px] opacity-100 p-6 shadow-md max-w-md mx-auto mt-6">
      {/* Photo et Nom */}
      <div className="flex flex-col items-center mb-6">
        {profile_picture ? (
          <div className="relative mb-4">
            <span className="absolute inset-0 rounded-full animate-glow bg-gradient-to-tr from-blue-400 via-cyan-300 to-purple-400 blur-lg opacity-70"></span>
            <img
              src={profile_picture}
              alt={`${name}'s profile`}
              className="w-24 h-24 rounded-full object-cover relative z-10 border-4 border-white shadow-lg"
            />
          </div>
        ) : (
          <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 mb-4">
            No Image
          </div>
        )}
        <h2 className="text-[16px] leading-[22px] font-bold font-manrope text-[#072635] capitalize">{name || "N/A"}</h2>
      </div>

      {/* Infos principales */}
      <div className="space-y-4">
        <InfoRow icon={CakeIcon} label="Date of Birth" value={formatDate(date_of_birth)} />
        <InfoRow icon={UserIcon} label="Gender" value={gender} />
        <InfoRow icon={PhoneIcon} label="Phone" value={phone_number} />
        <InfoRow icon={HeartIcon} label="Emergency Contact" value={emergency_contact} />
        <InfoRow icon={ShieldCheckIcon} label="Insurance" value={insurance_type} />

        {/* Bouton toggle */}
        <button
          className="py-2 px-4 text-black rounded-2xl my-4 block mx-auto font-semibold shadow-md hover:shadow-lg transition"
          style={{ backgroundColor: "rgb(0, 240, 208)" }}
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? "Hide Information" : "See More Information"}
        </button>

        {/* Infos supplémentaires */}
        {showMore && (
          <div className="mt-4 space-y-4 border-t pt-4">
            {diagnostic_list?.length > 0 && (
              <div>
                <h3 className="text-[14px] leading-[19px] font-medium font-manrope text-[#072635] mb-2 capitalize">
                  Diagnostics
                </h3>
                <ul className="list-disc list-inside">
                  {diagnostic_list.map((d, idx) => (
                    <li key={idx} className="text-[14px] leading-[19px] font-bold font-manrope text-[#072635] capitalize">
                      {d.name} - {d.status}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {lab_results?.length > 0 && (
              <div>
                <h3 className="text-[14px] leading-[19px] font-medium font-manrope text-[#072635] mb-2 capitalize">
                  Lab Results
                </h3>
                <ul className="list-disc list-inside">
                  {lab_results.map((r, idx) => (
                    <li key={idx} className="text-[14px] leading-[19px] font-bold font-manrope text-[#072635] capitalize">
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {diagnosis_history?.length > 0 && (
              <div>
                <h3 className="text-[14px] leading-[19px] font-medium font-manrope text-[#072635] mb-2 capitalize">
                  History
                </h3>
                <ul className="list-disc list-inside">
                  {diagnosis_history.map((h, idx) => (
                    <li key={idx} className="text-[14px] leading-[19px] font-bold font-manrope text-[#072635] capitalize">
                      {h.month} {h.year} - BP: {h.blood_pressure.systolic.value}/{h.blood_pressure.diastolic.value}, HR: {h.heart_rate.value}, Temp: {h.temperature.value}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientInfo;
