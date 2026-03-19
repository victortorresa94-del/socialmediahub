"use client";

import { useState } from "react";
import { Search, ExternalLink, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";

type Topic = "All" | "Tools" | "Research" | "Business" | "AI" | "Social Media";

interface NewsItem {
  id: number;
  headline: string;
  source: string;
  publishDate: string;
  summary: string;
  topic: Topic;
  url: string;
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    headline: "Instagram Expands Reels to 3 Minutes — What It Means for Brands",
    source: "Social Media Today",
    publishDate: "Mar 19, 2026",
    summary: "Instagram has officially extended the maximum Reels duration to 3 minutes, giving creators and brands more room to tell stories and showcase products. Engagement data shows longer Reels can retain viewers when value is front-loaded.",
    topic: "Social Media",
    url: "#",
  },
  {
    id: 2,
    headline: "OpenAI Launches Marketing-Focused GPT for Campaign Generation",
    source: "TechCrunch",
    publishDate: "Mar 18, 2026",
    summary: "A new specialized GPT model trained on marketing and advertising data promises to reduce campaign ideation time by up to 60%. Early beta users report significant improvements in copy quality for ad variations and content calendars.",
    topic: "AI",
    url: "#",
  },
  {
    id: 3,
    headline: "Metricool 2026 Social Media Benchmarks Report Released",
    source: "Metricool Blog",
    publishDate: "Mar 17, 2026",
    summary: "The annual benchmark report reveals that average Instagram engagement rates have risen to 4.5% for business accounts under 100K followers. Video content outperforms static posts by 3.2x across all monitored platforms.",
    topic: "Research",
    url: "#",
  },
  {
    id: 4,
    headline: "TikTok Introduces In-App Analytics Suite for Business Accounts",
    source: "The Verge",
    publishDate: "Mar 16, 2026",
    summary: "TikTok has rolled out an expanded analytics dashboard for business accounts, including audience retention heatmaps, competitor benchmarking, and content performance predictions powered by machine learning.",
    topic: "Tools",
    url: "#",
  },
  {
    id: 5,
    headline: "Why Short-Form Video Now Drives 68% of Brand Discovery Online",
    source: "HubSpot Research",
    publishDate: "Mar 15, 2026",
    summary: "New HubSpot research confirms that short-form video has overtaken search as the primary channel for brand discovery among 18–35 year olds. The data underscores the importance of a platform-native video strategy for modern brands.",
    topic: "Research",
    url: "#",
  },
  {
    id: 6,
    headline: "LinkedIn B2B Marketing Report: Thought Leadership Posts Get 3x More Reach",
    source: "LinkedIn Marketing Blog",
    publishDate: "Mar 14, 2026",
    summary: "LinkedIn's internal data reveals that posts framed as personal insights or industry analysis receive significantly higher organic reach than promotional content. The platform's algorithm now explicitly favors educational and perspective-sharing formats.",
    topic: "Social Media",
    url: "#",
  },
  {
    id: 7,
    headline: "Buffer Adds AI-Powered Caption Generator to Scheduling Tool",
    source: "Buffer Blog",
    publishDate: "Mar 13, 2026",
    summary: "Buffer's latest update integrates an AI caption generator that analyzes your brand's historical posts to produce on-brand copy suggestions. The tool supports Instagram, LinkedIn, X, and TikTok with platform-specific tone adjustments.",
    topic: "Tools",
    url: "#",
  },
  {
    id: 8,
    headline: "How Agencies Are Pricing Social Media Management in 2026",
    source: "Agency Growth Weekly",
    publishDate: "Mar 12, 2026",
    summary: "A survey of 400+ digital agencies reveals that monthly retainers for full-service social media management now average $2,800–$6,500 per client, with AI-assisted workflows enabling smaller teams to manage more accounts profitably.",
    topic: "Business",
    url: "#",
  },
  {
    id: 9,
    headline: "Google Announces AI Overviews Now Surface Social Media Content",
    source: "Search Engine Journal",
    publishDate: "Mar 11, 2026",
    summary: "Google's AI Overviews feature will now pull and summarize relevant social media posts as part of search results, creating a new distribution channel for brands that maintain active, authoritative social profiles.",
    topic: "AI",
    url: "#",
  },
  {
    id: 10,
    headline: "Content Creators Are Earning 40% More Through Brand Partnerships in 2026",
    source: "Creator Economy Report",
    publishDate: "Mar 10, 2026",
    summary: "The creator economy continues its upward trajectory as brands allocate more budget to micro-influencer partnerships. Creators with 10K–100K followers see the highest ROI for brands due to tighter community relationships and lower CPM rates.",
    topic: "Business",
    url: "#",
  },
];

const topics: Topic[] = ["All", "Tools", "Research", "Business", "AI", "Social Media"];

const topicColors: Record<Topic, string> = {
  All: "bg-gray-700 text-white border-gray-600",
  Tools: "bg-purple-500/20 text-purple-300 border-purple-500/40",
  Research: "bg-blue-500/20 text-blue-300 border-blue-500/40",
  Business: "bg-green-500/20 text-green-300 border-green-500/40",
  AI: "bg-orange-500/20 text-orange-300 border-orange-500/40",
  "Social Media": "bg-pink-500/20 text-pink-300 border-pink-500/40",
};

const topicBadgeColors: Record<Topic, string> = {
  All: "bg-gray-700 text-gray-200",
  Tools: "bg-purple-500/20 text-purple-300",
  Research: "bg-blue-500/20 text-blue-300",
  Business: "bg-green-500/20 text-green-300",
  AI: "bg-orange-500/20 text-orange-300",
  "Social Media": "bg-pink-500/20 text-pink-300",
};

export default function NewsPage() {
  const [activeTopic, setActiveTopic] = useState<Topic>("All");
  const [search, setSearch] = useState("");

  const filtered = newsItems.filter((item) => {
    const matchesTopic = activeTopic === "All" || item.topic === activeTopic;
    const matchesSearch =
      search.trim() === "" ||
      item.headline.toLowerCase().includes(search.toLowerCase()) ||
      item.summary.toLowerCase().includes(search.toLowerCase()) ||
      item.source.toLowerCase().includes(search.toLowerCase());
    return matchesTopic && matchesSearch;
  });

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">News Consolidator</h1>
        <p className="text-gray-400 mt-1">Stay up to date with digital marketing, AI, and social media trends.</p>
      </div>

      {/* Filters & Search */}
      <div className="space-y-4">
        {/* Topic filters */}
        <div className="flex items-center gap-2 flex-wrap">
          {topics.map((topic) => (
            <button
              key={topic}
              onClick={() => setActiveTopic(topic)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                activeTopic === topic
                  ? topicColors[topic]
                  : "bg-transparent text-gray-500 border-gray-800 hover:border-gray-700 hover:text-gray-300"
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <Input
            placeholder="Search news..."
            className="pl-9 bg-gray-900 border-gray-800 text-white placeholder:text-gray-500 focus:border-gray-700"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Results count */}
      <p className="text-gray-500 text-sm">{filtered.length} article{filtered.length !== 1 ? "s" : ""} found</p>

      {/* News Feed */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <Search className="w-12 h-12 text-gray-700 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">No articles match your search.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${topicBadgeColors[item.topic]}`}>
                      {item.topic}
                    </span>
                    <div className="flex items-center gap-1.5 text-gray-500 text-xs">
                      <Clock className="w-3 h-3" />
                      <span>{item.publishDate}</span>
                    </div>
                    <span className="text-gray-600 text-xs">·</span>
                    <span className="text-gray-500 text-xs font-medium">{item.source}</span>
                  </div>

                  <h3 className="text-white font-semibold text-base mb-2 leading-snug group-hover:text-blue-400 transition-colors">
                    {item.headline}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <a
                  href={item.url}
                  className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
                >
                  Read More
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
