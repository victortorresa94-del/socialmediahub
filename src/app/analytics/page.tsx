"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ArrowUpRight, ArrowDownRight, ExternalLink } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const weeklyPerformance = [
  { day: "Lun", impressions: 4200 },
  { day: "Mar", impressions: 6800 },
  { day: "Mié", impressions: 5100 },
  { day: "Jue", impressions: 9200 },
  { day: "Vie", impressions: 7400 },
  { day: "Sáb", impressions: 11800 },
  { day: "Dom", impressions: 8600 },
];

const followerGrowth = [
  { date: "Mar 1", followers: 34200 },
  { date: "Mar 3", followers: 34850 },
  { date: "Mar 5", followers: 35100 },
  { date: "Mar 7", followers: 35600 },
  { date: "Mar 9", followers: 36200 },
  { date: "Mar 11", followers: 36900 },
  { date: "Mar 13", followers: 37100 },
  { date: "Mar 15", followers: 37400 },
  { date: "Mar 17", followers: 37800 },
  { date: "Mar 19", followers: 38412 },
];

const topPosts = [
  { post: "Cómo crecimos de 0 a 50K seguidores en 6 meses", platform: "LinkedIn", impressions: "24,500", engagement: "6.2%", date: "Mar 15, 2026" },
  { post: "5 herramientas que todo social media manager necesita", platform: "LinkedIn", impressions: "18,200", engagement: "5.8%", date: "Mar 12, 2026" },
  { post: "Tendencias de marketing que no puedes ignorar en 2026", platform: "LinkedIn", impressions: "15,700", engagement: "4.9%", date: "Mar 10, 2026" },
  { post: "Behind the scenes de nuestro proceso creativo", platform: "LinkedIn", impressions: "12,400", engagement: "4.3%", date: "Mar 8, 2026" },
  { post: "Caso de cliente — 2x engagement en 90 días", platform: "LinkedIn", impressions: "10,100", engagement: "3.9%", date: "Mar 5, 2026" },
];

const stats = [
  { label: "Total Impresiones", value: "284,100", change: "+18.4%", up: true },
  { label: "Tasa de Engagement", value: "4.7%", change: "+0.8%", up: true },
  { label: "Crecimiento Seguidores", value: "+4,212", change: "+11.2%", up: true },
  { label: "Alcance Total", value: "201,800", change: "-2.1%", up: false },
];

const platformBadge: Record<string, string> = {
  LinkedIn: "bg-blue-50 text-blue-700 border border-blue-200",
};

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-md">
        <p className="text-gray-500 text-xs mb-1">{label}</p>
        <p className="text-gray-900 text-sm font-semibold">{payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
}

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState("30");

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Arial, sans-serif" }}>Analytics</h1>
          <p className="text-gray-500 mt-1 text-sm flex items-center gap-1.5" style={{ fontFamily: "Arial, sans-serif" }}>
            Datos de Metricool
            <ExternalLink className="w-3.5 h-3.5" />
          </p>
        </div>
        <Select value={dateRange} onValueChange={(v) => v && setDateRange(v)}>
          <SelectTrigger className="w-44 bg-white border-gray-200 text-gray-800">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-white border-gray-200">
            <SelectItem value="7" className="text-gray-800">Últimos 7 días</SelectItem>
            <SelectItem value="30" className="text-gray-800">Últimos 30 días</SelectItem>
            <SelectItem value="90" className="text-gray-800">Últimos 90 días</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white border border-gray-200 rounded-lg p-5">
            <div className="flex items-start justify-between mb-3">
              <p className="text-gray-500 text-sm" style={{ fontFamily: "Arial, sans-serif" }}>{stat.label}</p>
              <span className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${stat.up ? "text-green-700 bg-green-50 border border-green-200" : "text-red-600 bg-red-50 border border-red-200"}`}>
                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Arial, sans-serif" }}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-gray-900 font-semibold text-base mb-1" style={{ fontFamily: "Arial, sans-serif" }}>Rendimiento semanal</h2>
          <p className="text-gray-400 text-sm mb-5" style={{ fontFamily: "Arial, sans-serif" }}>Impresiones por día — últimos 7 días</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyPerformance} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "#9CA3AF", fontSize: 12, fontFamily: "Arial" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#9CA3AF", fontSize: 12, fontFamily: "Arial" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(0,0,0,0.03)" }} />
              <Bar dataKey="impressions" fill="#1E3A8A" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-gray-900 font-semibold text-base mb-1" style={{ fontFamily: "Arial, sans-serif" }}>Crecimiento de seguidores</h2>
          <p className="text-gray-400 text-sm mb-5" style={{ fontFamily: "Arial, sans-serif" }}>Total seguidores — Marzo 2026</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={followerGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis dataKey="date" tick={{ fill: "#9CA3AF", fontSize: 11, fontFamily: "Arial" }} axisLine={false} tickLine={false} interval={2} />
              <YAxis tick={{ fill: "#9CA3AF", fontSize: 12, fontFamily: "Arial" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} domain={["auto", "auto"]} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="followers" stroke="#1E3A8A" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: "#1E3A8A", stroke: "#DBEAFE", strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Posts Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-gray-900 font-semibold text-base" style={{ fontFamily: "Arial, sans-serif" }}>Posts con mejor rendimiento</h2>
          <p className="text-gray-400 text-sm mt-0.5" style={{ fontFamily: "Arial, sans-serif" }}>Por impresiones y engagement</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-gray-400 uppercase tracking-wide border-b border-gray-100 bg-gray-50">
                <th className="px-6 py-3 font-medium" style={{ fontFamily: "Arial, sans-serif" }}>Post</th>
                <th className="px-6 py-3 font-medium" style={{ fontFamily: "Arial, sans-serif" }}>Plataforma</th>
                <th className="px-6 py-3 font-medium text-right" style={{ fontFamily: "Arial, sans-serif" }}>Impresiones</th>
                <th className="px-6 py-3 font-medium text-right" style={{ fontFamily: "Arial, sans-serif" }}>Engagement</th>
                <th className="px-6 py-3 font-medium text-right" style={{ fontFamily: "Arial, sans-serif" }}>Fecha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {topPosts.map((post, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-gray-800 text-sm font-medium max-w-xs truncate" style={{ fontFamily: "Arial, sans-serif" }}>{post.post}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${platformBadge[post.platform] || "bg-gray-100 text-gray-600"}`}>
                      {post.platform}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-gray-800 text-sm font-medium" style={{ fontFamily: "Arial, sans-serif" }}>{post.impressions}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-green-700 text-sm font-medium" style={{ fontFamily: "Arial, sans-serif" }}>{post.engagement}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-gray-400 text-sm" style={{ fontFamily: "Arial, sans-serif" }}>{post.date}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
