"use client";
import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";

import HealthScoreCard from "../../components/HealthScoreCard";
import AttendanceChart from "../../components/AttendanceChart";

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState<any>(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/dashboard")
      .then((res) => res.json())
      .then((data) => setDashboardData(data))
      .catch((err) => console.error(err));
  }, []);

  if (!dashboardData) {
    return (
      <div className="flex items-center justify-center h-screen text-xl">
        Loading Dashboard...
      </div>
    );
  }

  return (
  <>
    <Navbar />

    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Title */}
      <h1 className="text-4xl font-bold mb-8 text-center text-white">
        TwinMind AI Dashboard 🚀
      </h1>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* Attendance */}
        <div className="bg-white/10
backdrop-blur-xl
border border-cyan-400/20
text-white p-6 rounded-2xl shadow min-h-[120px]">
          <h2 className="text-lg font-semibold text-black-400">
            Attendance
          </h2>

          <p className="text-3xl font-bold text-cyan-400">
  {dashboardData.attendance}%
</p>
        </div>

        {/* Health Score */}
        <HealthScoreCard
          score={dashboardData.health_score}
        />

        {/* CGPA */}
        <div className="bg-white/10
backdrop-blur-xl
border border-cyan-400/20
text-white p-6 rounded-2xl shadow min-h-[120px]">
          <h2 className="text-lg font-semibold text-black-400">
            CGPA
          </h2>

          <p className="text-3xl font-bold text-purple-600">
            {dashboardData.cgpa}
          </p>
        </div>

        {/* Risk */}
        <div className="bg-white/10
backdrop-blur-xl
border border-cyan-400/20
text-white p-6 rounded-2xl shadow min-h-[120px]">
          <h2 className="text-lg font-semibold text-black-400">
            Risk Level
          </h2>

          <p className="text-3xl font-bold text-red-600">
            {dashboardData.risk_level}
          </p>
        </div>

      </div>

      {/* Attendance Chart */}
      <div className="mt-8">
        <AttendanceChart />
      </div>

      {/* Student Information */}
      <div className="mt-10 bg-cyan p-6 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-4 text-black-400">
          Student Information
        </h2>

        <p>
          <strong>Name:</strong>{" "}
          {dashboardData.student_name}
        </p>

        <p>
          <strong>Attendance:</strong>{" "}
          {dashboardData.attendance}%
        </p>

        <p>
          <strong>Marks:</strong>{" "}
          {dashboardData.marks}
        </p>

        <p>
          <strong>Assignments:</strong>{" "}
          {dashboardData.assignments}
        </p>

        <p>
          <strong>Academic Health Score:</strong>{" "}
          {dashboardData.health_score}
        </p>

        <p>
          <strong>CGPA:</strong>{" "}
          {dashboardData.cgpa}
        </p>

        <p>
          <strong>Risk Level:</strong>{" "}
          {dashboardData.risk_level}
        </p>
      </div>
        </div>
  </>
);
}