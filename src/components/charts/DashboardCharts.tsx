"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";

const GOLD = "#c9a227";
const NAVY = "#152a4a";
const COLORS = ["#c9a227", "#1e3a5f", "#3b82f6", "#10b981", "#8b5cf6"];

export function AreaPriceChart({
  data,
}: {
  data: { name: string; price: number; growth?: number }[];
}) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#64748b" />
        <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
        <Tooltip
          formatter={(v) => [`EGP ${Number(v).toLocaleString()}`, "Avg / sqm"]}
          contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0" }}
        />
        <Bar dataKey="price" fill={GOLD} radius={[4, 4, 0, 0]} name="Price/sqm" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function DeveloperShareChart({
  data,
}: {
  data: { name: string; projects: number }[];
}) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={data}
          dataKey="projects"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={90}
          label={({ name, percent }) =>
            `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
          }
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function PriceTrendChart({
  data,
}: {
  data: { date: string; price: number }[];
}) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="date" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 11 }} />
        <Tooltip formatter={(v) => [`EGP ${Number(v).toLocaleString()}`, "Price"]} />
        <Line type="monotone" dataKey="price" stroke={NAVY} strokeWidth={2} dot={{ fill: GOLD }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
