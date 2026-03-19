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
  { day: "Mon", impressions: 4200 },
  { day: "Tue", impressions: 6800 },
  { day: "Wed", impressions: 5100 },
  { day: "Thu", impressions: 9200 },
  { day: "Fri", impressions: 7400 },
  { day: "Sat", impressions: 11800 },
  { day: "Sun", impressions: 8600 },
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
  {
    post: "How we grew 0 to 50K followers in 6 months",
    platform: "Instagram",
    impressions: "24,500",
    engagement: "6.2%",
    date: "Mar 15, 2026",
  },
  {
    post: "5 tools every social media manager needs",
    platform: "Instagram",
    impressions: "18,200",
    engagement: "5.8%",
    date: "Mar 12, 2026",
  },
  {
    post: "Marketing trends you can not ignore in 2026",
    platform: "LinkedIn",
    impressions: "15,700",
    engagement: "4.9%",
    date: "Mar 10, 2026",
  },
  {
    post: "Behind the scenes of our creative process",
    platform: "Instagram",
    impressions: "12,400",
    engagement: "4.3%",
    date: "Mar 8, 2026",
  },
  {
    post: "Client case study — 2x engagement in 90 days",
    platform: "Instagram",
    impressions: "10,100",
    engagement: "3.9%",
    date: "Mar 5, 2026",
  },
];

const stats = [
  { label: "Total Impressions", value: "284,100", change: "+18.4%", up: true },
  { label: "Engagement Rate", value: "4.7%", change: "+0.8%", up: true },
  { label: "Follower Growth", value: "+4,212", change: "+11.2%", up: true },
  { label: "Reach", value: "201,800", change: "-2.1%", up: false },
];

const platformColors: Record<string, string> = {
  Instagram: "bg-pink-500/20 text-pink-300",
  LinkedIn: "bg-blue-500/20 text-blue-300",
  TikTok: "bg-white/10 text-white",
  YouTube: "bg-red-500/20 text-red-300",
};

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 shadow-xl">
        <p className="text-gray-400 text-xs mb-1">{label}</p>
        <p className="text-white text-sm font-semibold">
          {payload[0].value.toLocaleString()}
        </p>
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
          <h1 className="text-3xl font-bold text-white">Analytics</h1>
          <p className="text-gray-400 mt-1 flex items-center gap-1.5">
            Data powered by Metricool
            <ExternalLink className="w-3.5 h-3.5" />
          </p>
        </div>
        <Select value={dateRange} onValueChange={(v) => v && setDateRange(v)}>
          <SelectTrigger className="w-44 bg-gray-900 border-gray-800 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-gray-800 border-gray-700">
            <SelectItem value="7" className="text-white hover:bg-gray-700">Last 7 days</SelectItem>
            <SelectItem value="30" className="text-white hover:bg-gray-700">Last 30 days</SelectItem>
            <SelectItem value="90" className="text-white hover:bg-gray-700">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <div className="flex items-start justify-between mb-3">
              <p className="text-gray-400 text-sm">{stat.label}</p>
              <span className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${stat.up ? "text-green-400 bg-green-400/10" : "text-red-400 bg-red-400/10"}`}>
                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-white font-semibold text-lg mb-1">Weekly Post Performance</h2>
          <p className="text-gray-500 text-sm mb-5">Impressions per day — last 7 days</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyPerformance} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
              <Bar dataKey="impressions" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-white font-semibold text-lg mb-1">Follower Growth</h2>
          <p className="text-gray-500 text-sm mb-5">Total followers — March 2026</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={followerGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
              <XAxis dataKey="date" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} interval={2} />
              <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} domain={["auto", "auto"]} />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="followers"
                stroke="#3b82f6"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, fill: "#3b82f6", stroke: "#1e3a5f", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Posts Table */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-800">
          <h2 className="text-white font-semibold text-lg">Top Performing Posts</h2>
          <p className="text-gray-500 text-sm mt-0.5">Based on impressions and engagement</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-gray-500 uppercase tracking-wide border-b border-gray-800">
                <th className="px-6 py-3 font-medium">Post</th>
                <th className="px-6 py-3 font-medium">Platform</th>
                <th className="px-6 py-3 font-medium text-right">Impressions</th>
                <th className="px-6 py-3 font-medium text-right">Engagement</th>
                <th className="px-6 py-3 font-medium text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {topPosts.map((post, i) => (
                <tr key={i} className="hover:bg-gray-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-gray-200 text-sm font-medium max-w-xs truncate">{post.post}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${platformColors[post.platform]}`}>
                      {post.platform}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-gray-200 text-sm font-medium">{post.impressions}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-green-400 text-sm font-medium">{post.engagement}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-gray-500 text-sm">{post.date}</span>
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
