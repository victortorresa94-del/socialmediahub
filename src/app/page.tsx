import {
  FileText,
  TrendingUp,
  Users,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

interface StatCard {
  title: string;
  value: string;
  change: string;
  changeType: "up" | "down";
  icon: React.ElementType;
  description: string;
}

const stats: StatCard[] = [
  {
    title: "Total Posts",
    value: "248",
    change: "+12%",
    changeType: "up",
    icon: FileText,
    description: "vs last month",
  },
  {
    title: "Engagement Rate",
    value: "4.7%",
    change: "+0.8%",
    changeType: "up",
    icon: TrendingUp,
    description: "vs last month",
  },
  {
    title: "Followers",
    value: "38,412",
    change: "+2,140",
    changeType: "up",
    icon: Users,
    description: "vs last month",
  },
  {
    title: "Scheduled Posts",
    value: "16",
    change: "-3",
    changeType: "down",
    icon: Clock,
    description: "vs last week",
  },
];

const recentActivity = [
  {
    action: "Post published",
    platform: "LinkedIn",
    time: "2 hours ago",
    detail: "Thought leadership article — 3.2K views",
  },
  {
    action: "Post scheduled",
    platform: "LinkedIn",
    time: "4 hours ago",
    detail: "Product carousel for tomorrow at 10:00 AM",
  },
  {
    action: "Competitor update",
    platform: "Analytics",
    time: "6 hours ago",
    detail: "Competitor gained 1,200 followers this week",
  },
  {
    action: "Draft saved",
    platform: "LinkedIn",
    time: "Yesterday",
    detail: "New campaign teaser — Article format",
  },
  {
    action: "Post published",
    platform: "LinkedIn",
    time: "Yesterday",
    detail: "Behind the scenes content — 847 impressions",
  },
];

const upcomingPosts = [
  { date: "Today, 6:00 PM", caption: "Weekend vibes content drop", platform: "LinkedIn", type: "Post" },
  { date: "Tomorrow, 10:00 AM", caption: "Product showcase carousel series", platform: "LinkedIn", type: "Carousel" },
  { date: "Mar 21, 9:00 AM", caption: "LinkedIn thought leadership piece", platform: "LinkedIn", type: "Article" },
  { date: "Mar 22, 4:00 PM", caption: "Behind-the-scenes content pack", platform: "LinkedIn", type: "Post" },
];

const platformBadge: Record<string, string> = {
  LinkedIn: "text-blue-700 bg-blue-50 border border-blue-200",
  Analytics: "text-purple-700 bg-purple-50 border border-purple-200",
};

const typeBadge: Record<string, string> = {
  Post: "bg-blue-50 text-blue-700 border border-blue-200",
  Carousel: "bg-orange-50 text-orange-700 border border-orange-200",
  Article: "bg-green-50 text-green-700 border border-green-200",
};

export default function DashboardPage() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Arial, sans-serif" }}>Dashboard</h1>
        <p className="text-gray-500 mt-1 text-sm" style={{ fontFamily: "Arial, sans-serif" }}>Bienvenido — aquí tienes tu resumen de marketing.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const isUp = stat.changeType === "up";
          return (
            <div
              key={stat.title}
              className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 rounded-md bg-blue-50">
                  <Icon className="w-4 h-4" style={{ color: "#1E3A8A" }} />
                </div>
                <span
                  className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${
                    isUp
                      ? "text-green-700 bg-green-50 border border-green-200"
                      : "text-red-600 bg-red-50 border border-red-200"
                  }`}
                >
                  {isUp ? (
                    <ArrowUpRight className="w-3 h-3" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3" />
                  )}
                  {stat.change}
                </span>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Arial, sans-serif" }}>{stat.value}</p>
                <p className="text-gray-500 text-sm mt-0.5" style={{ fontFamily: "Arial, sans-serif" }}>{stat.title}</p>
                <p className="text-gray-400 text-xs mt-1" style={{ fontFamily: "Arial, sans-serif" }}>{stat.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-gray-900 font-semibold text-base mb-4" style={{ fontFamily: "Arial, sans-serif" }}>Actividad Reciente</h2>
          <div className="space-y-4">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full shrink-0 mt-2" style={{ backgroundColor: "#1E3A8A" }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-gray-800 text-sm font-medium" style={{ fontFamily: "Arial, sans-serif" }}>{item.action}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${platformBadge[item.platform] || "text-gray-500 bg-gray-100"}`}>
                      {item.platform}
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs mt-0.5" style={{ fontFamily: "Arial, sans-serif" }}>{item.detail}</p>
                  <p className="text-gray-400 text-xs mt-0.5" style={{ fontFamily: "Arial, sans-serif" }}>{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Posts */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-gray-900 font-semibold text-base mb-4" style={{ fontFamily: "Arial, sans-serif" }}>Próximas Publicaciones</h2>
          <div className="space-y-2.5">
            {upcomingPosts.map((post, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-100"
              >
                <div className="w-9 h-9 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: "#EFF6FF" }}>
                  <span className="text-xs font-bold" style={{ color: "#1E3A8A", fontFamily: "Arial, sans-serif" }}>LI</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-800 text-sm font-medium truncate" style={{ fontFamily: "Arial, sans-serif" }}>{post.caption}</p>
                  <p className="text-gray-400 text-xs mt-0.5" style={{ fontFamily: "Arial, sans-serif" }}>{post.date}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${typeBadge[post.type] || "bg-gray-100 text-gray-600 border border-gray-200"}`}>
                  {post.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
