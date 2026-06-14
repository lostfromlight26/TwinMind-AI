"use client";

import Navbar from "@/components/Navbar";
import { useState } from "react";

export default function SimulatorPage() {
  const [studyHours, setStudyHours] = useState(2);
  const [attendance, setAttendance] = useState(80);

  const predictedCGPA = (
    6 +
    studyHours * 0.5 +
    attendance * 0.02
  ).toFixed(2);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-8 relative overflow-hidden">

        {/* Background Glow */}
        <div
          className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.12),transparent_60%)]
          pointer-events-none
        "
        />

        <h1 className="text-5xl font-bold text-center text-white mb-3">
          Digital Twin Simulator 🧠
        </h1>

        <p className="text-center text-cyan-300 mb-10">
          Simulate future academic outcomes
        </p>

        <div
          className="
          bg-white/10
          backdrop-blur-xl
          border border-cyan-400/20
          rounded-3xl
          shadow-[0_0_30px_rgba(34,211,238,0.15)]
          p-8
          max-w-2xl
          mx-auto
          text-white
        "
        >
          {/* Study Hours */}
          <div className="mb-8">
            <label className="block font-semibold text-cyan-300 mb-3">
              Study Hours Per Day
            </label>

            <input
              type="range"
              min="0"
              max="10"
              value={studyHours}
              onChange={(e) =>
                setStudyHours(Number(e.target.value))
              }
              className="w-full accent-cyan-400"
            />

            <p className="mt-3 text-cyan-400 font-bold text-xl">
              {studyHours} Hours
            </p>
          </div>

          {/* Attendance */}
          <div className="mb-8">
            <label className="block font-semibold text-cyan-300 mb-3">
              Attendance Percentage
            </label>

            <input
              type="range"
              min="50"
              max="100"
              value={attendance}
              onChange={(e) =>
                setAttendance(Number(e.target.value))
              }
              className="w-full accent-cyan-400"
            />

            <p className="mt-3 text-cyan-400 font-bold text-xl">
              {attendance}%
            </p>
          </div>

          {/* Result Card */}
          <div
            className="
            bg-slate-900/60
            border border-cyan-400/20
            rounded-2xl
            p-8
            mt-8
            text-center
          "
          >
            <h2 className="text-cyan-300 text-xl font-semibold uppercase tracking-widest">
              Predicted CGPA
            </h2>

            <p className="text-7xl font-bold text-cyan-400 mt-4">
              {predictedCGPA}
            </p>

            <p className="mt-5 text-blue-100">
              Based on current attendance and study habits.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}