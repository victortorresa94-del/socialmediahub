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

const platformColors: Record<Platform, string> = {
  Instagram: "bg-pink-500/80 text-white",
  YouTube: "bg-red-500/80 text-white",
  LinkedIn: "bg-blue-500/80 text-white",
  TikTok: "bg-gray-200/90 text-gray-900",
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

const filterButtonColors: Record<string, string> = {
  All: "bg-gray-700 text-white border-gray-600",
  Instagram: "bg-pink-500/20 text-pink-300 border-pink-500/40",
  YouTube: "bg-red-500/20 text-red-300 border-red-500/40",
  LinkedIn: "bg-blue-500/20 text-blue-300 border-blue-500/40",
  TikTok: "bg-gray-400/20 text-gray-200 border-gray-500/40",
};

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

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

  const getEventsForDay = (date: Date) => {
    return mockEvents.filter((e) => {
      const matches =
        e.day === date.getDate() &&
        e.month === date.getMonth() + 1 &&
        e.year === date.getFullYear();
      if (!matches) return false;
      if (activeFilter === "All") return true;
      return e.platform === activeFilter;
    });
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Content Calendar</h1>
        <p className="text-gray-400 mt-1">Plan and visualize your content across all platforms.</p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        {/* Month navigation */}
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            className="border-gray-700 text-gray-300 hover:bg-gray-800 h-9 w-9"
            onClick={() => setCurrentDate(subMonths(currentDate, 1))}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <h2 className="text-white font-semibold text-xl w-44 text-center">
            {format(currentDate, "MMMM yyyy")}
          </h2>
          <Button
            variant="outline"
            size="icon"
            className="border-gray-700 text-gray-300 hover:bg-gray-800 h-9 w-9"
            onClick={() => setCurrentDate(addMonths(currentDate, 1))}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Platform filters */}
        <div className="flex items-center gap-2 flex-wrap">
          {platforms.map((p) => (
            <button
              key={p}
              onClick={() => setActiveFilter(p)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                activeFilter === p
                  ? filterButtonColors[p]
                  : "bg-transparent text-gray-500 border-gray-800 hover:border-gray-700 hover:text-gray-300"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        {/* Day headers */}
        <div className="grid grid-cols-7 border-b border-gray-800">
          {dayNames.map((name) => (
            <div key={name} className="py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wide">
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
                className={`min-h-[120px] p-2 border-b border-r border-gray-800 last:border-r-0 ${
                  idx % 7 === 6 ? "border-r-0" : ""
                } ${!isCurrentMonth ? "opacity-30" : ""}`}
              >
                {/* Day number */}
                <div className="mb-1.5">
                  <span
                    className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full ${
                      isToday
                        ? "bg-blue-500 text-white"
                        : isCurrentMonth
                        ? "text-gray-300"
                        : "text-gray-600"
                    }`}
                  >
                    {format(day, "d")}
                  </span>
                </div>

                {/* Events */}
                <div className="space-y-1">
                  {events.slice(0, 3).map((event, ei) => (
                    <div
                      key={ei}
                      className={`text-xs px-1.5 py-0.5 rounded truncate font-medium ${platformColors[event.platform]}`}
                      title={event.title}
                    >
                      {event.title}
                    </div>
                  ))}
                  {events.length > 3 && (
                    <div className="text-xs text-gray-500 px-1">+{events.length - 3} more</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 flex-wrap">
        <span className="text-gray-500 text-sm">Platforms:</span>
        {(["Instagram", "YouTube", "LinkedIn", "TikTok"] as Platform[]).map((p) => (
          <div key={p} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-sm ${platformColors[p].split(" ")[0]}`} />
            <span className="text-gray-400 text-sm">{p}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
