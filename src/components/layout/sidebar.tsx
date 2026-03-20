"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Linkedin,
  BarChart2,
  CalendarDays,
  Users,
  Newspaper,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "LinkedIn Manager", href: "/linkedin", icon: Linkedin },
  { label: "Analytics", href: "/analytics", icon: BarChart2 },
  { label: "Content Calendar", href: "/calendar", icon: CalendarDays },
  { label: "Competitor Tracker", href: "/competitors", icon: Users },
  { label: "News Consolidator", href: "/news", icon: Newspaper },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 min-h-screen bg-white border-r border-gray-200 flex flex-col shrink-0">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-gray-200">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-md flex items-center justify-center" style={{ backgroundColor: "#1E3A8A" }}>
            <span className="text-white font-bold text-sm" style={{ fontFamily: "Arial, sans-serif" }}>B</span>
          </div>
          <div>
            <span className="font-bold text-base leading-none" style={{ color: "#1E3A8A", fontFamily: "Arial, sans-serif" }}>Beservices</span>
            <p className="text-gray-400 text-xs mt-0.5" style={{ fontFamily: "Arial, sans-serif" }}>Marketing Hub</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-all duration-100",
                isActive
                  ? "text-white"
                  : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
              )}
              style={isActive ? { backgroundColor: "#1E3A8A", fontFamily: "Arial, sans-serif" } : { fontFamily: "Arial, sans-serif" }}
            >
              <Icon
                className="w-4 h-4 shrink-0"
                style={isActive ? { color: "#93C5FD" } : undefined}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-gray-200">
        <div className="flex items-center gap-2.5 px-2 py-1.5">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ backgroundColor: "#1E3A8A" }}>
            BS
          </div>
          <div className="min-w-0">
            <p className="text-gray-800 text-sm font-medium truncate" style={{ fontFamily: "Arial, sans-serif" }}>Beservices</p>
            <p className="text-gray-400 text-xs truncate" style={{ fontFamily: "Arial, sans-serif" }}>Marketing Team</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
