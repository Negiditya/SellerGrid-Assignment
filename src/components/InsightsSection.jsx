import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

import {
  sentimentData,
  trendData
} from "../data/mockData";

const COLORS = ["#22c55e", "#facc15", "#ef4444"];

export default function InsightsSection() {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-2xl border p-5 shadow-sm">
        <h3 className="font-semibold mb-4">
          Sentiment Overview
        </h3>

        <div className="h-75">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={sentimentData}
                dataKey="value"
                outerRadius={100}
              >
                {sentimentData.map((_, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl border p-5 shadow-sm">
        <h3 className="font-semibold mb-4">
          Review Trends
        </h3>

        <div className="h-75">
          <ResponsiveContainer>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                dataKey="reviews"
                stroke="#4f46e5"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}