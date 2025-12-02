import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import {
  Search,
  MoreHorizontal,
  Home,
  Calendar,
  MessageSquare,
  CreditCard,
  Settings,
  Menu,
  ChevronDown,
  Download,
} from "lucide-react";

const PatientDashboard = () => {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPatientData();
  }, []);

  const fetchPatientData = async () => {
    try {
      setLoading(true);
      const username = "coalition";
      const password = "skills-test";
      const credentials = btoa(`${username}:${password}`);

      const response = await fetch(
        "https://fedskillstest.coalitiontechnologies.workers.dev",
        {
          method: "GET",
          headers: {
            Authorization: `Basic ${credentials}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setPatients(data);
      if (data.length > 0) {
        const jessica =
          data.find((p) => p.name === "Jessica Taylor") || data[0];
        setSelectedPatient(jessica);
      }
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
      console.error("Error fetching patient data:", err);
    }
  };

  const prepareBloodPressureData = (diagnosisHistory) => {
    if (!diagnosisHistory || !Array.isArray(diagnosisHistory)) return [];

    return diagnosisHistory
      .slice(-6)
      .reverse()
      .map((record) => ({
        month: `${record.month.substring(0, 3)}, ${record.year}`,
        systolic: record.blood_pressure?.systolic?.value || 0,
        diastolic: record.blood_pressure?.diastolic?.value || 0,
      }));
  };

  const getLatestVitals = (patient) => {
    if (!patient?.diagnosis_history?.[0]) return null;
    const latest = patient.diagnosis_history[0];
    return {
      respiratoryRate: latest.respiratory_rate?.value || "N/A",
      respiratoryLevel: latest.respiratory_rate?.levels || "Normal",
      temperature: latest.temperature?.value || "N/A",
      temperatureLevel: latest.temperature?.levels || "Normal",
      heartRate: latest.heart_rate?.value || "N/A",
      heartRateLevel: latest.heart_rate?.levels || "Normal",
      systolic: latest.blood_pressure?.systolic?.value || "N/A",
      diastolic: latest.blood_pressure?.diastolic?.value || "N/A",
      systolicLevel: latest.blood_pressure?.systolic?.levels || "Normal",
      diastolicLevel: latest.blood_pressure?.diastolic?.levels || "Normal",
    };
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-cyan-500 mx-auto"></div>
          <p className="mt-4 text-gray-600 text-lg">Loading patient data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <h3 className="text-red-800 font-semibold text-lg mb-2">
            Error Loading Data
          </h3>
          <p className="text-red-600">{error}</p>
          <button
            onClick={fetchPatientData}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const vitals = selectedPatient ? getLatestVitals(selectedPatient) : null;
  const chartData = selectedPatient
    ? prepareBloodPressureData(selectedPatient.diagnosis_history)
    : [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-linear-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Tech.Care</span>
          </div>

          <nav className="flex items-center space-x-8">
            <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <Home className="w-5 h-5" />
              <span className="font-medium">Overview</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-cyan-400 text-white rounded-full font-medium">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <span>Patients</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <Calendar className="w-5 h-5" />
              <span className="font-medium">Schedule</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <MessageSquare className="w-5 h-5" />
              <span className="font-medium">Message</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <CreditCard className="w-5 h-5" />
              <span className="font-medium">Transactions</span>
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            <img
              src="https://i.pravatar.cc/150?img=47"
              alt="Dr. Jose Simmons"
              className="w-10 h-10 rounded-full"
            />
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">
                Dr. Jose Simmons
              </p>
              <p className="text-xs text-gray-500">General Practitioner</p>
            </div>
            <Settings className="w-5 h-5 text-gray-600 cursor-pointer" />
            <Menu className="w-5 h-5 text-gray-600 cursor-pointer" />
          </div>
        </div>
      </header>

      <div className="flex p-6 gap-6 max-w-[1600px] mx-auto">
        {/* Left Sidebar - Patients List */}
        <div
          className="w-80 bg-white rounded-2xl p-5"
          style={{ height: "fit-content" }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Patients</h2>
            <Search className="w-5 h-5 text-gray-400 cursor-pointer" />
          </div>

          <div className="space-y-1 max-h-[calc(100vh-180px)] overflow-y-auto">
            {patients.map((patient) => (
              <div
                key={patient.name}
                onClick={() => setSelectedPatient(patient)}
                className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition ${
                  selectedPatient?.name === patient.name
                    ? "bg-cyan-50"
                    : "hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={patient.profile_picture}
                    alt={patient.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-sm text-gray-900">
                      {patient.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {patient.gender}, {patient.age}
                    </p>
                  </div>
                </div>
                <MoreHorizontal className="w-5 h-5 text-gray-400" />
              </div>
            ))}
          </div>
        </div>

        {/* Main Content - Diagnosis History */}
        <div className="flex-1 bg-white rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Diagnosis History
          </h2>

          {/* Blood Pressure Chart */}
          <div className="bg-purple-50 rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">
                Blood Pressure
              </h3>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Last 6 months</span>
                <ChevronDown className="w-4 h-4 text-gray-600" />
              </div>
            </div>

            <div className="flex gap-8">
              <div className="flex-1">
                <ResponsiveContainer width="100%" height={240}>
                  <LineChart data={chartData}>
                    <CartesianGrid
                      strokeDasharray="0"
                      stroke="#f0e6ff"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#6b7280", fontSize: 12 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#6b7280", fontSize: 12 }}
                      domain={[60, 180]}
                      ticks={[60, 80, 100, 120, 140, 160, 180]}
                    />
                    <Line
                      type="monotone"
                      dataKey="systolic"
                      stroke="#C26EB4"
                      strokeWidth={2}
                      dot={{ fill: "#C26EB4", r: 6, strokeWidth: 0 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="diastolic"
                      stroke="#7E6CAB"
                      strokeWidth={2}
                      dot={{ fill: "#7E6CAB", r: 6, strokeWidth: 0 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="w-48 space-y-4">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-3 h-3 rounded-full bg-pink-400"></div>
                    <span className="text-sm font-semibold text-gray-900">
                      Systolic
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">
                    {vitals?.systolic}
                  </p>
                  <div className="flex items-center space-x-1">
                    <span className="text-xs">▲</span>
                    <span className="text-xs text-gray-600">
                      Higher than Average
                    </span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-3 h-3 rounded-full bg-purple-400"></div>
                    <span className="text-sm font-semibold text-gray-900">
                      Diastolic
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">
                    {vitals?.diastolic}
                  </p>
                  <div className="flex items-center space-x-1">
                    <span className="text-xs">▼</span>
                    <span className="text-xs text-gray-600">
                      Lower than Average
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vital Signs Cards */}
          {vitals && (
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-cyan-50 rounded-2xl p-5">
                <div className="w-24 h-24 mx-auto mb-3">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path
                      d="M30 80 L30 50 Q30 35 50 35 Q70 35 70 50 L70 80"
                      fill="none"
                      stroke="#007EA7"
                      strokeWidth="3"
                    />
                    <ellipse
                      cx="50"
                      cy="32"
                      rx="20"
                      ry="18"
                      fill="#00B5E2"
                      opacity="0.6"
                    />
                    <ellipse cx="50" cy="30" rx="18" ry="15" fill="#00D4FF" />
                  </svg>
                </div>
                <p className="text-base font-medium text-gray-900 mb-1">
                  Respiratory Rate
                </p>
                <p className="text-3xl font-bold text-gray-900 mb-1">
                  {vitals.respiratoryRate} bpm
                </p>
                <p className="text-sm text-gray-600">
                  {vitals.respiratoryLevel}
                </p>
              </div>

              <div className="bg-pink-50 rounded-2xl p-5">
                <div className="w-24 h-24 mx-auto mb-3">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <rect
                      x="35"
                      y="20"
                      width="30"
                      height="60"
                      rx="15"
                      fill="#FF6B9D"
                      opacity="0.3"
                    />
                    <rect
                      x="38"
                      y="35"
                      width="24"
                      height="35"
                      rx="12"
                      fill="#FF6B9D"
                    />
                    <circle cx="50" cy="55" r="8" fill="#FF4081" />
                  </svg>
                </div>
                <p className="text-base font-medium text-gray-900 mb-1">
                  Temperature
                </p>
                <p className="text-3xl font-bold text-gray-900 mb-1">
                  {vitals.temperature}°F
                </p>
                <p className="text-sm text-gray-600">
                  {vitals.temperatureLevel}
                </p>
              </div>

              <div className="bg-red-50 rounded-2xl p-5">
                <div className="w-24 h-24 mx-auto mb-3">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path
                      d="M50 30 L60 45 L50 42 L50 70 L40 45 L50 48 Z"
                      fill="#FF6B9D"
                      opacity="0.3"
                    />
                    <path
                      d="M50 25 C30 45, 30 55, 50 75 C70 55, 70 45, 50 25 Z"
                      fill="#FF4466"
                    />
                  </svg>
                </div>
                <p className="text-base font-medium text-gray-900 mb-1">
                  Heart Rate
                </p>
                <p className="text-3xl font-bold text-gray-900 mb-1">
                  {vitals.heartRate} bpm
                </p>
                <p className="text-sm text-gray-600">{vitals.heartRateLevel}</p>
              </div>
            </div>
          )}

          {/* Diagnostic List */}
          <div className="mt-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Diagnostic List
            </h3>
            <div className="bg-white rounded-2xl overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left px-5 py-3 text-sm font-semibold text-gray-900">
                      Problem/Diagnosis
                    </th>
                    <th className="text-left px-5 py-3 text-sm font-semibold text-gray-900">
                      Description
                    </th>
                    <th className="text-left px-5 py-3 text-sm font-semibold text-gray-900">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {selectedPatient?.diagnostic_list?.map((diagnosis, idx) => (
                    <tr key={idx} className="border-t border-gray-100">
                      <td className="px-5 py-4 text-sm text-gray-900">
                        {diagnosis.name}
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-600">
                        {diagnosis.description}
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-900">
                        {diagnosis.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Patient Info */}
        {selectedPatient && (
          <div className="w-96 space-y-6">
            {/* Patient Card */}
            <div className="bg-white rounded-2xl p-6 text-center">
              <img
                src={selectedPatient.profile_picture}
                alt={selectedPatient.name}
                className="w-48 h-48 rounded-full mx-auto mb-6 object-cover"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                {selectedPatient.name}
              </h3>

              <div className="space-y-4 text-left">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Date Of Birth</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {selectedPatient.date_of_birth}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-gray-600"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M12 2a5 5 0 0 0-5 5v2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V11a2 2 0 0 0-2-2h-2V7a5 5 0 0 0-5-5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Gender</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {selectedPatient.gender}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-gray-600"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Contact Info.</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {selectedPatient.phone_number}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-gray-600"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Emergency Contacts</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {selectedPatient.emergency_contact}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-gray-600"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                      <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Insurance Provider</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {selectedPatient.insurance_type}
                    </p>
                  </div>
                </div>
              </div>

              <button className="w-full mt-8 bg-cyan-400 text-white py-3 rounded-full font-semibold hover:bg-cyan-500 transition">
                Show All Information
              </button>
            </div>

            {/* Lab Results */}
            <div className="bg-white rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Lab Results
              </h3>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {selectedPatient.lab_results?.map((result, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
                  >
                    <span className="text-sm text-gray-900">Blood Tests</span>
                    <Download className="w-5 h-5 text-gray-400" />
                  </div>
                ))}
                <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <span className="text-sm text-gray-900">CT Scans</span>
                  <Download className="w-5 h-5 text-gray-400" />
                </div>
                <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <span className="text-sm text-gray-900">
                    Radiology Reports
                  </span>
                  <Download className="w-5 h-5 text-gray-400" />
                </div>
                <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <span className="text-sm text-gray-900">X-Rays</span>
                  <Download className="w-5 h-5 text-gray-400" />
                </div>
                <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <span className="text-sm text-gray-900">Urine Test</span>
                  <Download className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientDashboard;
