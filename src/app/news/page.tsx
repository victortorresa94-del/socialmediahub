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
  { id: 1, headline: "Instagram Expands Reels to 3 Minutes — What It Means for Brands", source: "Social Media Today", publishDate: "Mar 19, 2026", summary: "Instagram ha ampliado la duración máxima de los Reels a 3 minutos, dando a marcas y creadores más espacio para contar historias.", topic: "Social Media", url: "#" },
  { id: 2, headline: "OpenAI Launches Marketing-Focused GPT for Campaign Generation", source: "TechCrunch", publishDate: "Mar 18, 2026", summary: "Un nuevo modelo GPT especializado en marketing promete reducir el tiempo de ideación de campañas hasta un 60%.", topic: "AI", url: "#" },
  { id: 3, headline: "Metricool 2026 Social Media Benchmarks Report Released", source: "Metricool Blog", publishDate: "Mar 17, 2026", summary: "El informe anual revela que las tasas medias de engagement en Instagram han subido al 4,5% para cuentas de empresa de menos de 100K.", topic: "Research", url: "#" },
  { id: 4, headline: "TikTok Introduces In-App Analytics Suite for Business Accounts", source: "The Verge", publishDate: "Mar 16, 2026", summary: "TikTok ha lanzado un panel de analítica ampliado con mapas de retención de audiencia y predicciones de rendimiento de contenido.", topic: "Tools", url: "#" },
  { id: 5, headline: "Why Short-Form Video Now Drives 68% of Brand Discovery Online", source: "HubSpot Research", publishDate: "Mar 15, 2026", summary: "Nueva investigación confirma que el vídeo corto ha superado a la búsqueda como canal principal de descubrimiento de marcas entre 18-35 años.", topic: "Research", url: "#" },
  { id: 6, headline: "LinkedIn B2B Marketing Report: Thought Leadership Posts Get 3x More Reach", source: "LinkedIn Marketing Blog", publishDate: "Mar 14, 2026", summary: "Los datos internos de LinkedIn revelan que los posts enmarcados como análisis del sector reciben un alcance orgánico significativamente mayor.", topic: "Social Media", url: "#" },
  { id: 7, headline: "Buffer Adds AI-Powered Caption Generator to Scheduling Tool", source: "Buffer Blog", publishDate: "Mar 13, 2026", summary: "La última actualización de Buffer integra un generador de captions con IA que analiza tus posts históricos para producir sugerencias on-brand.", topic: "Tools", url: "#" },
  { id: 8, headline: "How Agencies Are Pricing Social Media Management in 2026", source: "Agency Growth Weekly", publishDate: "Mar 12, 2026", summary: "Una encuesta a más de 400 agencias digitales revela que los retainers mensuales para gestión de redes sociales oscilan entre 2.800 y 6.500€.", topic: "Business", url: "#" },
  { id: 9, headline: "Google Announces AI Overviews Now Surface Social Media Content", source: "Search Engine Journal", publishDate: "Mar 11, 2026", summary: "Los AI Overviews de Google ahora incluyen posts de redes sociales como parte de los resultados de búsqueda.", topic: "AI", url: "#" },
  { id: 10, headline: "Content Creators Are Earning 40% More Through Brand Partnerships in 2026", source: "Creator Economy Report", publishDate: "Mar 10, 2026", summary: "La economía creator continúa creciendo ya que las marcas asignan más presupuesto a colaboraciones con micro-influencers.", topic: "Business", url: "#" },
];

const topics: Topic[] = ["All", "Tools", "Research", "Business", "AI", "Social Media"];

const filterActiveColors: Record<Topic, string> = {
  All: "bg-gray-900 text-white border-gray-900",
  Tools: "bg-purple-100 text-purple-700 border-purple-300",
  Research: "bg-blue-100 text-blue-800 border-blue-300",
  Business: "bg-green-100 text-green-700 border-green-300",
  AI: "bg-orange-100 text-orange-700 border-orange-300",
  "Social Media": "bg-pink-100 text-pink-700 border-pink-300",
};

const badgeColors: Record<Topic, string> = {
  All: "bg-gray-100 text-gray-700",
  Tools: "bg-purple-50 text-purple-700 border border-purple-200",
  Research: "bg-blue-50 text-blue-700 border border-blue-200",
  Business: "bg-green-50 text-green-700 border border-green-200",
  AI: "bg-orange-50 text-orange-700 border border-orange-200",
  "Social Media": "bg-pink-50 text-pink-700 border border-pink-200",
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
        <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Arial, sans-serif" }}>News Consolidator</h1>
        <p className="text-gray-500 mt-1 text-sm" style={{ fontFamily: "Arial, sans-serif" }}>Mantente al día con las últimas noticias de marketing digital, IA y redes sociales.</p>
      </div>

      {/* Filters & Search */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          {topics.map((topic) => (
            <button
              key={topic}
              onClick={() => setActiveTopic(topic)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium border transition-all ${
                activeTopic === topic
                  ? filterActiveColors[topic]
                  : "bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:text-gray-700"
              }`}
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              {topic}
            </button>
          ))}
        </div>
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Buscar noticias..."
            className="pl-9 bg-white border-gray-200 text-gray-800 placeholder:text-gray-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <p className="text-gray-400 text-sm" style={{ fontFamily: "Arial, sans-serif" }}>{filtered.length} artículo{filtered.length !== 1 ? "s" : ""} encontrado{filtered.length !== 1 ? "s" : ""}</p>

      {/* News Feed */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <Search className="w-10 h-10 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400 text-sm" style={{ fontFamily: "Arial, sans-serif" }}>No hay artículos que coincidan.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-sm transition-shadow group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${badgeColors[item.topic]}`} style={{ fontFamily: "Arial, sans-serif" }}>
                      {item.topic}
                    </span>
                    <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                      <Clock className="w-3 h-3" />
                      <span style={{ fontFamily: "Arial, sans-serif" }}>{item.publishDate}</span>
                    </div>
                    <span className="text-gray-300 text-xs">·</span>
                    <span className="text-gray-500 text-xs font-medium" style={{ fontFamily: "Arial, sans-serif" }}>{item.source}</span>
                  </div>
                  <h3 className="text-gray-900 font-semibold text-sm mb-1.5 leading-snug group-hover:text-blue-800 transition-colors" style={{ fontFamily: "Arial, sans-serif" }}>
                    {item.headline}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2" style={{ fontFamily: "Arial, sans-serif" }}>
                    {item.summary}
                  </p>
                </div>
              </div>
              <div className="mt-3">
                <a
                  href={item.url}
                  className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
                  style={{ color: "#1E3A8A", fontFamily: "Arial, sans-serif" }}
                >
                  Leer más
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
