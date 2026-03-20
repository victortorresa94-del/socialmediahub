"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  isSameMonth,
  isSameDay,
} from "date-fns";

type Platform = "Instagram" | "YouTube" | "LinkedIn" | "TikTok";

interface CalendarEvent {
  day: number;
  month: number;
  year: number;
  platform: Platform;
  title: string;
}

const platformChipColors: Record<Platform, string> = {
  Instagram: "bg-pink-100 text-pink-700",
  YouTube: "bg-red-100 text-red-700",
  LinkedIn: "bg-blue-100 text-blue-800",
  TikTok: "bg-gray-100 text-gray-700",
};

const mockEvents: CalendarEvent[] = [
  { day: 1, month: 3, year: 2026, platform: "Instagram", title: "Brand awareness Reel" },
  { day: 3, month: 3, year: 2026, platform: "LinkedIn", title: "Industry insights post" },
  { day: 5, month: 3, year: 2026, platform: "Instagram", title: "Product carousel" },
  { day: 5, month: 3, year: 2026, platform: "TikTok", title: "Trending audio content" },
  { day: 7, month: 3, year: 2026, platform: "YouTube", title: "Tutorial video publish" },
  { day: 10, month: 3, year: 2026, platform: "Instagram", title: "BTS story series" },
  { day: 10, month: 3, year: 2026, platform: "LinkedIn", title: "Case study feature" },
  { day: 12, month: 3, year: 2026, platform: "TikTok", title: "Day-in-the-life clip" },
  { day: 14, month: 3, year: 2026, platform: "Instagram", title: "Weekend engagement post" },
  { day: 14, month: 3, year: 2026, platform: "YouTube", title: "Q&A video live" },
  { day: 17, month: 3, year: 2026, platform: "Instagram", title: "Testimonial carousel" },
  { day: 18, month: 3, year: 2026, platform: "LinkedIn", title: "Team spotlight" },
  { day: 19, month: 3, year: 2026, platform: "Instagram", title: "Reel: marketing tips" },
  { day: 19, month: 3, year: 2026, platform: "TikTok", title: "Quick tips video" },
  { day: 21, month: 3, year: 2026, platform: "Instagram", title: "Product launch teaser" },
  { day: 21, month: 3, year: 2026, platform: "YouTube", title: "Product launch video" },
  { day: 23, month: 3, year: 2026, platform: "LinkedIn", title: "Thought leadership" },
  { day: 24, month: 3, year: 2026, platform: "Instagram", title: "UGC repost story" },
  { day: 25, month: 3, year: 2026, platform: "TikTok", title: "Challenge participation" },
  { day: 26, month: 3, year: 2026, platform: "Instagram", title: "Campaign post #1" },
  { day: 28, month: 3, year: 2026, platform: "Instagram", title: "Campaign post #2" },
  { day: 28, month: 3, year: 2026, platform: "LinkedIn", title: "Monthly recap post" },
  { day: 30, month: 3, year: 2026, platform: "YouTube", title: "Monthly recap video" },
  { day: 31, month: 3, year: 2026, platform: "Instagram", title: "Month wrap-up Story" },
];

const platforms: Array<Platform | "All"> = ["All", "Instagram", "YouTube", "LinkedIn", "TikTok"];

const filterActiveColors: Record<string, string> = {
  All: "bg-gray-900 text-white border-gray-900",
  Instagram: "bg-pink-100 text-pink-700 border-pink-300",
  YouTube: "bg-red-100 text-red-700 border-red-300",
  LinkedIn: "bg-blue-100 text-blue-800 border-blue-300",
  TikTok: "bg-gray-100 text-gray-700 border-gray-300",
};

const dayNames = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 19));
  const [activeFilter, setActiveFilter] = useState<Platform | "All">("All");
  const today = new Date(2026, 2, 19);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calStart = startOfWeek(monthStart);
  const calEnd = endOfWeek(monthEnd);

  const days: Date[] = [];
  let d = calStart;
  while (d <= calEnd) {
    days.push(d);
    d = addDays(d, 1);
  }

  const getEventsForDay = (date: Date) =>
    mockEvents.filter((e) => {
      const matches = e.day === date.getDate() && e.month === date.getMonth() + 1 && e.year === date.getFullYear();
      if (!matches) return false;
      if (activeFilter === "All") return true;
      return e.platform === activeFilter;
    });

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Arial, sans-serif" }}>Content Calendar</h1>
        <p className="text-gray-500 mt-1 text-sm" style={{ fontFamily: "Arial, sans-serif" }}>Planifica y visualiza tu contenido en todas las plataformas.</p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="border-gray-200 text-gray-600 hover:bg-gray-100 h-8 w-8"
            onClick={() => setCurrentDate(subMonths(currentDate, 1))}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <h2 className="text-gray-900 font-semibold text-lg w-44 text-center" style={{ fontFamily: "Arial, sans-serif" }}>
            {format(currentDate, "MMMM yyyy")}
          </h2>
          <Button
            variant="outline"
            size="icon"
            className="border-gray-200 text-gray-600 hover:bg-gray-100 h-8 w-8"
            onClick={() => setCurrentDate(addMonths(currentDate, 1))}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {platforms.map((p) => (
            <button
              key={p}
              onClick={() => setActiveFilter(p)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium border transition-all ${
                activeFilter === p
                  ? filterActiveColors[p]
                  : "bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:text-gray-700"
              }`}
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        {/* Day headers */}
        <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
          {dayNames.map((name) => (
            <div key={name} className="py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wide" style={{ fontFamily: "Arial, sans-serif" }}>
              {name}
            </div>
          ))}
        </div>

        {/* Calendar cells */}
        <div className="grid grid-cols-7">
          {days.map((day, idx) => {
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isToday = isSameDay(day, today);
            const events = getEventsForDay(day);

            return (
              <div
                key={idx}
                className={`min-h-[110px] p-2 border-b border-r border-gray-100 ${
                  idx % 7 === 6 ? "border-r-0" : ""
                } ${!isCurrentMonth ? "bg-gray-50/60 opacity-50" : ""}`}
              >
                <div className="mb-1.5">
                  <span
                    className={`text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full ${
                      isToday
                        ? "text-white"
                        : isCurrentMonth
                        ? "text-gray-700"
                        : "text-gray-400"
                    }`}
                    style={isToday ? { backgroundColor: "#1E3A8A", fontFamily: "Arial, sans-serif" } : { fontFamily: "Arial, sans-serif" }}
                  >
                    {format(day, "d")}
                  </span>
                </div>
                <div className="space-y-0.5">
                  {events.slice(0, 3).map((event, ei) => (
                    <div
                      key={ei}
                      className={`text-xs px-1.5 py-0.5 rounded truncate font-medium ${platformChipColors[event.platform]}`}
                      title={event.title}
                      style={{ fontFamily: "Arial, sans-serif" }}
                    >
                      {event.title}
                    </div>
                  ))}
                  {events.length > 3 && (
                    <div className="text-xs text-gray-400 px-1" style={{ fontFamily: "Arial, sans-serif" }}>+{events.length - 3} más</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 flex-wrap">
        <span className="text-gray-400 text-sm" style={{ fontFamily: "Arial, sans-serif" }}>Plataformas:</span>
        {(["Instagram", "YouTube", "LinkedIn", "TikTok"] as Platform[]).map((p) => (
          <div key={p} className="flex items-center gap-1.5">
            <div className={`w-2.5 h-2.5 rounded-sm ${platformChipColors[p].split(" ")[0]}`} />
            <span className="text-gray-500 text-sm" style={{ fontFamily: "Arial, sans-serif" }}>{p}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
