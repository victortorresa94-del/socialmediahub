"use client";

import { useState } from "react";
import { Plus, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Trend = "up" | "down" | "flat";
type Platform = "Instagram" | "TikTok" | "LinkedIn" | "YouTube";

interface Competitor {
  id: number;
  handle: string;
  platform: Platform;
  followers: string;
  followersRaw: number;
  avgEngagement: string;
  postsPerWeek: number;
  lastPost: string;
  trend: Trend;
  trendValue: string;
}

const competitors: Competitor[] = [
  {
    id: 1,
    handle: "@socialstudio_mx",
    platform: "Instagram",
    followers: "128,400",
    followersRaw: 128400,
    avgEngagement: "3.8%",
    postsPerWeek: 5,
    lastPost: "2 days ago",
    trend: "up",
    trendValue: "+1,200/wk",
  },
  {
    id: 2,
    handle: "@digitalwave_agency",
    platform: "Instagram",
    followers: "87,200",
    followersRaw: 87200,
    avgEngagement: "5.1%",
    postsPerWeek: 7,
    lastPost: "1 day ago",
    trend: "up",
    trendValue: "+840/wk",
  },
  {
    id: 3,
    handle: "@brandcraft_co",
    platform: "LinkedIn",
    followers: "42,100",
    followersRaw: 42100,
    avgEngagement: "2.3%",
    postsPerWeek: 3,
    lastPost: "3 days ago",
    trend: "flat",
    trendValue: "~0/wk",
  },
  {
    id: 4,
    handle: "@viralcontent_mx",
    platform: "TikTok",
    followers: "215,000",
    followersRaw: 215000,
    avgEngagement: "7.4%",
    postsPerWeek: 14,
    lastPost: "Today",
    trend: "down",
    trendValue: "-320/wk",
  },
];

const platformColors: Record<Platform, string> = {
  Instagram: "bg-pink-500/20 text-pink-300",
  TikTok: "bg-gray-300/20 text-gray-200",
  LinkedIn: "bg-blue-500/20 text-blue-300",
  YouTube: "bg-red-500/20 text-red-300",
};

function TrendIcon({ trend }: { trend: Trend }) {
  if (trend === "up") return <TrendingUp className="w-4 h-4 text-green-400" />;
  if (trend === "down") return <TrendingDown className="w-4 h-4 text-red-400" />;
  return <Minus className="w-4 h-4 text-gray-400" />;
}

function TrendBadge({ trend, value }: { trend: Trend; value: string }) {
  const colors = {
    up: "text-green-400 bg-green-400/10",
    down: "text-red-400 bg-red-400/10",
    flat: "text-gray-400 bg-gray-400/10",
  };
  return (
    <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${colors[trend]}`}>
      <TrendIcon trend={trend} />
      {value}
    </span>
  );
}

export default function CompetitorsPage() {
  const [open, setOpen] = useState(false);
  const [sortBy, setSortBy] = useState<keyof Competitor>("followersRaw");
  const [newComp, setNewComp] = useState({ handle: "", platform: "" });

  const sorted = [...competitors].sort((a, b) => {
    if (sortBy === "followersRaw") return b.followersRaw - a.followersRaw;
    if (sortBy === "postsPerWeek") return b.postsPerWeek - a.postsPerWeek;
    if (sortBy === "avgEngagement") {
      return parseFloat(b.avgEngagement) - parseFloat(a.avgEngagement);
    }
    return 0;
  });

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Competitor Tracker</h1>
          <p className="text-gray-400 mt-1">Monitor competitor activity and benchmark performance.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium px-3 h-8 transition-colors">
            <Plus className="w-4 h-4" />
            Add Competitor
          </DialogTrigger>
          <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-md">
            <DialogHeader>
              <DialogTitle className="text-white text-lg">Add Competitor</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div>
                <label className="text-gray-400 text-sm mb-1.5 block">Handle / Channel</label>
                <Input
                  placeholder="@handle or channel name"
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                  value={newComp.handle}
                  onChange={(e) => setNewComp({ ...newComp, handle: e.target.value })}
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-1.5 block">Platform</label>
                <Select defaultValue="" onValueChange={(v) => { if (v) setNewComp({ ...newComp, platform: v as string }); }}>
                  <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Select platform" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="Instagram" className="text-white hover:bg-gray-700">Instagram</SelectItem>
                    <SelectItem value="TikTok" className="text-white hover:bg-gray-700">TikTok</SelectItem>
                    <SelectItem value="LinkedIn" className="text-white hover:bg-gray-700">LinkedIn</SelectItem>
                    <SelectItem value="YouTube" className="text-white hover:bg-gray-700">YouTube</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button className="bg-blue-500 hover:bg-blue-600 text-white" onClick={() => setOpen(false)}>
                Add Competitor
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Competitor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {competitors.map((comp) => (
          <div key={comp.id} className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-white font-semibold text-sm">{comp.handle}</p>
                <span className={`inline-block text-xs px-2 py-0.5 rounded-full mt-1.5 font-medium ${platformColors[comp.platform]}`}>
                  {comp.platform}
                </span>
              </div>
              <TrendBadge trend={comp.trend} value={comp.trendValue} />
            </div>
            <div className="space-y-2 mt-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-500 text-xs">Followers</span>
                <span className="text-gray-200 text-sm font-medium">{comp.followers}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 text-xs">Avg Engagement</span>
                <span className="text-gray-200 text-sm font-medium">{comp.avgEngagement}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 text-xs">Posts/week</span>
                <span className="text-gray-200 text-sm font-medium">{comp.postsPerWeek}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 text-xs">Last post</span>
                <span className="text-gray-500 text-xs">{comp.lastPost}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Sortable Table */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-800 flex items-center justify-between">
          <div>
            <h2 className="text-white font-semibold text-lg">Competitor Overview</h2>
            <p className="text-gray-500 text-sm mt-0.5">Full comparison table</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-500 text-sm">Sort by:</span>
            <Select value={String(sortBy)} defaultValue="followersRaw" onValueChange={(v) => { if (v) setSortBy(v as keyof Competitor); }}>
              <SelectTrigger className="w-40 bg-gray-800 border-gray-700 text-white h-8 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="followersRaw" className="text-white hover:bg-gray-700">Followers</SelectItem>
                <SelectItem value="avgEngagement" className="text-white hover:bg-gray-700">Engagement</SelectItem>
                <SelectItem value="postsPerWeek" className="text-white hover:bg-gray-700">Posts/Week</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-gray-500 uppercase tracking-wide border-b border-gray-800">
                <th className="px-6 py-3 font-medium">Handle</th>
                <th className="px-6 py-3 font-medium">Platform</th>
                <th className="px-6 py-3 font-medium text-right">Followers</th>
                <th className="px-6 py-3 font-medium text-right">Eng. Rate</th>
                <th className="px-6 py-3 font-medium text-right">Posts/Week</th>
                <th className="px-6 py-3 font-medium text-right">Last Post</th>
                <th className="px-6 py-3 font-medium text-right">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {sorted.map((comp) => (
                <tr key={comp.id} className="hover:bg-gray-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-gray-200 text-sm font-medium">{comp.handle}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${platformColors[comp.platform]}`}>
                      {comp.platform}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-gray-200 text-sm font-medium">{comp.followers}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-green-400 text-sm font-medium">{comp.avgEngagement}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-gray-200 text-sm">{comp.postsPerWeek}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-gray-500 text-sm">{comp.lastPost}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end">
                      <TrendBadge trend={comp.trend} value={comp.trendValue} />
                    </div>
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
