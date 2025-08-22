import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function HabitChart({ habits }) {
  // Convert habits into data format for Recharts
  const data = habits.map((habit) => ({
    name: habit.name,
    days: habit.completedDays,
  }));

  return (
<div 
  className="mt-4 p-3 bg-light border rounded shadow-sm" 
  style={{ 
    maxWidth: "100%", 
    overflowX: "auto" 
  }}
>
  <h4 className="mb-3 text-primary">Progress Chart</h4>
  <div style={{ minWidth: "250px", height: "300px" }}>
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Bar dataKey="days" fill="#0d6efd" />
      </BarChart>
    </ResponsiveContainer>
  </div>
</div>

  );
}

