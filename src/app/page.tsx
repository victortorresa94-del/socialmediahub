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
    platform: "Instagram",
    time: "2 hours ago",
    detail: "Behind the scenes Reel — 847 impressions",
  },
  {
    action: "Post scheduled",
    platform: "Instagram",
    time: "4 hours ago",
    detail: "Product carousel for tomorrow at 10:00 AM",
  },
  {
    action: "Competitor update",
    platform: "Analytics",
    time: "6 hours ago",
    detail: "Brand X gained 1,200 followers this week",
  },
  {
    action: "Draft saved",
    platform: "Instagram",
    time: "Yesterday",
    detail: "New campaign teaser — Story format",
  },
  {
    action: "Post published",
    platform: "LinkedIn",
    time: "Yesterday",
    detail: "Thought leadership article — 3.2K views",
  },
];

const upcomingPosts = [
  { date: "Today, 6:00 PM", caption: "Weekend vibes content drop", platform: "Instagram", type: "Reel" },
  { date: "Tomorrow, 10:00 AM", caption: "Product showcase carousel series", platform: "Instagram", type: "Carousel" },
  { date: "Mar 21, 9:00 AM", caption: "LinkedIn thought leadership piece", platform: "LinkedIn", type: "Post" },
  { date: "Mar 22, 4:00 PM", caption: "Behind-the-scenes Story pack", platform: "Instagram", type: "Story" },
];

const platformColors: Record<string, string> = {
  Instagram: "text-pink-400 bg-pink-400/10",
  LinkedIn: "text-blue-400 bg-blue-400/10",
  Analytics: "text-purple-400 bg-purple-400/10",
};

const typeColors: Record<string, string> = {
  Reel: "bg-pink-500/20 text-pink-300 border-pink-500/30",
  Carousel: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  Story: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  Post: "bg-blue-500/20 text-blue-300 border-blue-500/30",
};

export default function DashboardPage() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 mt-1">Welcome back — here&apos;s your marketing overview.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const isUp = stat.changeType === "up";
          return (
            <div
              key={stat.title}
              className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 rounded-lg bg-gray-800">
                  <Icon className="w-5 h-5 text-blue-400" />
                </div>
                <span
                  className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                    isUp
                      ? "text-green-400 bg-green-400/10"
                      : "text-red-400 bg-red-400/10"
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
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-gray-400 text-sm mt-0.5">{stat.title}</p>
                <p className="text-gray-600 text-xs mt-1">{stat.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-white font-semibold text-lg mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-2" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-gray-200 text-sm font-medium">{item.action}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${platformColors[item.platform] || "text-gray-400 bg-gray-700"}`}>
                      {item.platform}
                    </span>
                  </div>
                  <p className="text-gray-400 text-xs mt-0.5">{item.detail}</p>
                  <p className="text-gray-600 text-xs mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Posts */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-white font-semibold text-lg mb-4">Upcoming Posts</h2>
          <div className="space-y-3">
            {upcomingPosts.map((post, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-lg bg-gray-800/60 hover:bg-gray-800 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-gray-700 flex items-center justify-center shrink-0">
                  <span className="text-blue-400 text-xs font-bold">{post.platform.slice(0, 2).toUpperCase()}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-200 text-sm font-medium truncate">{post.caption}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{post.date}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full border font-medium shrink-0 ${typeColors[post.type]}`}>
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
