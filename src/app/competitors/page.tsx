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
  { id: 1, handle: "@socialstudio_mx", platform: "Instagram", followers: "128,400", followersRaw: 128400, avgEngagement: "3.8%", postsPerWeek: 5, lastPost: "hace 2 días", trend: "up", trendValue: "+1.200/sem" },
  { id: 2, handle: "@digitalwave_agency", platform: "Instagram", followers: "87,200", followersRaw: 87200, avgEngagement: "5.1%", postsPerWeek: 7, lastPost: "hace 1 día", trend: "up", trendValue: "+840/sem" },
  { id: 3, handle: "@brandcraft_co", platform: "LinkedIn", followers: "42,100", followersRaw: 42100, avgEngagement: "2.3%", postsPerWeek: 3, lastPost: "hace 3 días", trend: "flat", trendValue: "~0/sem" },
  { id: 4, handle: "@viralcontent_mx", platform: "TikTok", followers: "215,000", followersRaw: 215000, avgEngagement: "7.4%", postsPerWeek: 14, lastPost: "Hoy", trend: "down", trendValue: "-320/sem" },
];

const platformBadge: Record<Platform, string> = {
  Instagram: "bg-pink-50 text-pink-700 border border-pink-200",
  TikTok: "bg-gray-100 text-gray-700 border border-gray-200",
  LinkedIn: "bg-blue-50 text-blue-700 border border-blue-200",
  YouTube: "bg-red-50 text-red-700 border border-red-200",
};

function TrendIcon({ trend }: { trend: Trend }) {
  if (trend === "up") return <TrendingUp className="w-4 h-4 text-green-600" />;
  if (trend === "down") return <TrendingDown className="w-4 h-4 text-red-500" />;
  return <Minus className="w-4 h-4 text-gray-400" />;
}

function TrendBadge({ trend, value }: { trend: Trend; value: string }) {
  const colors = {
    up: "text-green-700 bg-green-50 border border-green-200",
    down: "text-red-600 bg-red-50 border border-red-200",
    flat: "text-gray-500 bg-gray-100 border border-gray-200",
  };
  return (
    <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${colors[trend]}`} style={{ fontFamily: "Arial, sans-serif" }}>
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
    if (sortBy === "avgEngagement") return parseFloat(b.avgEngagement) - parseFloat(a.avgEngagement);
    return 0;
  });

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Arial, sans-serif" }}>Competitor Tracker</h1>
          <p className="text-gray-500 mt-1 text-sm" style={{ fontFamily: "Arial, sans-serif" }}>Monitoriza la actividad de la competencia y compara resultados.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md text-white text-sm font-medium px-4 h-9 transition-colors" style={{ backgroundColor: "#1E3A8A", fontFamily: "Arial, sans-serif" }}>
            <Plus className="w-4 h-4" />
            Añadir competidor
          </DialogTrigger>
          <DialogContent className="bg-white border-gray-200 max-w-md">
            <DialogHeader>
              <DialogTitle className="text-gray-900 text-lg" style={{ fontFamily: "Arial, sans-serif" }}>Añadir competidor</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div>
                <label className="text-gray-600 text-sm mb-1.5 block" style={{ fontFamily: "Arial, sans-serif" }}>Handle / Canal</label>
                <Input
                  placeholder="@handle o nombre del canal"
                  className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400"
                  value={newComp.handle}
                  onChange={(e) => setNewComp({ ...newComp, handle: e.target.value })}
                />
              </div>
              <div>
                <label className="text-gray-600 text-sm mb-1.5 block" style={{ fontFamily: "Arial, sans-serif" }}>Plataforma</label>
                <Select defaultValue="" onValueChange={(v) => { if (v) setNewComp({ ...newComp, platform: v }); }}>
                  <SelectTrigger className="bg-gray-50 border-gray-200 text-gray-900">
                    <SelectValue placeholder="Seleccionar" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-gray-200">
                    {["Instagram", "TikTok", "LinkedIn", "YouTube"].map((p) => (
                      <SelectItem key={p} value={p} className="text-gray-800">{p}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" className="border-gray-200 text-gray-600" onClick={() => setOpen(false)}>Cancelar</Button>
              <Button className="text-white" style={{ backgroundColor: "#1E3A8A" }} onClick={() => setOpen(false)}>Añadir</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {competitors.map((comp) => (
          <div key={comp.id} className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-sm transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-gray-900 font-semibold text-sm" style={{ fontFamily: "Arial, sans-serif" }}>{comp.handle}</p>
                <span className={`inline-block text-xs px-2 py-0.5 rounded-full mt-1.5 font-medium ${platformBadge[comp.platform]}`} style={{ fontFamily: "Arial, sans-serif" }}>
                  {comp.platform}
                </span>
              </div>
              <TrendBadge trend={comp.trend} value={comp.trendValue} />
            </div>
            <div className="space-y-2 mt-4">
              {[
                { label: "Seguidores", value: comp.followers },
                { label: "Engagement medio", value: comp.avgEngagement },
                { label: "Posts/semana", value: String(comp.postsPerWeek) },
                { label: "Último post", value: comp.lastPost },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center">
                  <span className="text-gray-400 text-xs" style={{ fontFamily: "Arial, sans-serif" }}>{label}</span>
                  <span className="text-gray-700 text-sm font-medium" style={{ fontFamily: "Arial, sans-serif" }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-gray-900 font-semibold text-base" style={{ fontFamily: "Arial, sans-serif" }}>Comparativa completa</h2>
            <p className="text-gray-400 text-sm mt-0.5" style={{ fontFamily: "Arial, sans-serif" }}>Tabla ordenable</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-sm" style={{ fontFamily: "Arial, sans-serif" }}>Ordenar por:</span>
            <Select value={String(sortBy)} defaultValue="followersRaw" onValueChange={(v) => { if (v) setSortBy(v as keyof Competitor); }}>
              <SelectTrigger className="w-40 bg-white border-gray-200 text-gray-800 h-8 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-200">
                <SelectItem value="followersRaw" className="text-gray-800">Seguidores</SelectItem>
                <SelectItem value="avgEngagement" className="text-gray-800">Engagement</SelectItem>
                <SelectItem value="postsPerWeek" className="text-gray-800">Posts/Semana</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-gray-400 uppercase tracking-wide border-b border-gray-100 bg-gray-50">
                {["Handle", "Plataforma", "Seguidores", "Engagement", "Posts/Sem.", "Último post", "Tendencia"].map((h, i) => (
                  <th key={h} className={`px-6 py-3 font-medium ${i > 1 ? "text-right" : ""}`} style={{ fontFamily: "Arial, sans-serif" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sorted.map((comp) => (
                <tr key={comp.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-gray-800 text-sm font-medium" style={{ fontFamily: "Arial, sans-serif" }}>{comp.handle}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${platformBadge[comp.platform]}`}>{comp.platform}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-gray-800 text-sm font-medium" style={{ fontFamily: "Arial, sans-serif" }}>{comp.followers}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-green-700 text-sm font-medium" style={{ fontFamily: "Arial, sans-serif" }}>{comp.avgEngagement}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-gray-700 text-sm" style={{ fontFamily: "Arial, sans-serif" }}>{comp.postsPerWeek}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-gray-400 text-sm" style={{ fontFamily: "Arial, sans-serif" }}>{comp.lastPost}</span>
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
