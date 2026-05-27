"use client";

import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", hours: 2 },
  { day: "Tue", hours: 4 },
  { day: "Wed", hours: 3 },
  { day: "Thu", hours: 6 },
  { day: "Fri", hours: 5 },
  { day: "Sat", hours: 8 },
];

export default function ProductivityChart() {
  return (
    <div className="mt-10 border border-zinc-800 bg-zinc-900/80 rounded-2xl p-6">

      <div className="mb-6">
        <h2 className="text-3xl font-bold mb-2">
          Productivity Analytics
        </h2>

        <p className="text-zinc-400">
          Weekly focus hour tracking.
        </p>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>

            <XAxis
              dataKey="day"
              stroke="#888"
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="hours"
              stroke="#3b82f6"
              strokeWidth={4}
            />

          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}