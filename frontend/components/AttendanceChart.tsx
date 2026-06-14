"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const attendanceData = [
  { month: "Jan", attendance: 72 },
  { month: "Feb", attendance: 76 },
  { month: "Mar", attendance: 80 },
  { month: "Apr", attendance: 82 },
  { month: "May", attendance: 85 },
];

export default function AttendanceChart() {
  return (
    <div
      className="
      bg-white/10
      backdrop-blur-xl
      border border-cyan-400/20
      rounded-3xl
      p-6
      shadow-[0_0_25px_rgba(34,211,238,0.15)]
      text-white
    "
    >
      <h2 className="text-2xl font-bold text-white mb-2">
        Attendance Trend
      </h2>

      <p className="text-cyan-300 text-sm mb-6">
        Academic attendance analytics
      </p>

      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-cyan-400"></div>

        <span className="text-cyan-300 text-sm">
          Attendance Percentage
        </span>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={attendanceData}>
          <CartesianGrid
            stroke="#1e40af"
            strokeDasharray="3 3"
          />

          <XAxis
            dataKey="month"
            stroke="#93c5fd"
          />

          <YAxis
            domain={[60, 100]}
            stroke="#93c5fd"
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "#0f172a",
              border: "1px solid #22d3ee",
              borderRadius: "12px",
              color: "white",
            }}
          />

          <Line
            type="monotone"
            dataKey="attendance"
            stroke="#22d3ee"
            strokeWidth={4}
            dot={{
              fill: "#22d3ee",
              r: 6,
            }}
            activeDot={{
              r: 8,
              fill: "#67e8f9",
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}